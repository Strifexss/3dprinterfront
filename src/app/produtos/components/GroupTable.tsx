'use client'

import { useState } from 'react'
import { Modal, Button } from 'react-bootstrap'
import { toast } from 'react-toastify'
import { ProductGroup } from "@/types/product-group"
import { useFetchWithAuth } from '@/lib/fetchWithAuth'
import { ThemeSettings, useThemeContext } from '@/common/context/useThemeContext'

interface Props {
    groups: ProductGroup[]
    onRefresh?: () => void
}

interface EditData {
    name: string
    description: string
    is_active: boolean
}

export default function GroupsTable({ groups, onRefresh }: Props) {
    const [editingId, setEditingId] = useState<string | null>(null)
    const [editData, setEditData] = useState<EditData | null>(null)
    const [saving, setSaving] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [groupToDelete, setGroupToDelete] = useState<ProductGroup | null>(null)
    const [isDeleting, setIsDeleting] = useState(false)
    const [deleteError, setDeleteError] = useState<string | null>(null)
    const fetchWithAuth = useFetchWithAuth()
    const { settings } = useThemeContext()

    const handleEdit = (group: ProductGroup) => {
        setEditingId(group.id)
        setEditData({
            name: group.name,
            description: group.description,
            is_active: group.is_active
        })
    }

    const handleCancel = () => {
        setEditingId(null)
        setEditData(null)
    }

    const closeDeleteModal = (force = false) => {
        if (isDeleting && !force) {
            return
        }

        setShowDeleteModal(false)
        setGroupToDelete(null)
        setDeleteError(null)
    }

    const handleDeleteClick = (group: ProductGroup) => {
        setGroupToDelete(group)
        setDeleteError(null)
        setShowDeleteModal(true)
    }

    const handleConfirmDelete = async () => {
        if (!groupToDelete) {
            return
        }

        setIsDeleting(true)
        setDeleteError(null)

        try {
            const response = await fetchWithAuth(`/api/product-groups/${groupToDelete.id}`, {
                method: 'DELETE',
            })

            if (!response.ok) {
                let errorMessage = 'Erro ao excluir grupo.'
                const text = await response.text()

                if (text) {
                    try {
                        const parsed = JSON.parse(text)
                        errorMessage = parsed.error || parsed.message || errorMessage
                    } catch {
                        errorMessage = text
                    }
                }

                throw new Error(errorMessage)
            }

            closeDeleteModal(true)
            if (onRefresh) {
                onRefresh()
            }
            toast.success('Grupo excluído com sucesso!', {
                theme: settings.theme === ThemeSettings.theme.dark ? 'dark' : 'light',
                position: 'top-center',
                autoClose: 3000,
            })
        } catch (deleteErr) {
            setDeleteError(deleteErr instanceof Error ? deleteErr.message : 'Erro ao excluir grupo.')
        } finally {
            setIsDeleting(false)
        }
    }

    const handleSave = async () => {
        if (!editingId || !editData) return
        
        setSaving(true)
        try {
            const response = await fetchWithAuth(`/api/product-groups/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editData),
            })

            if (!response.ok) {
                let errorMessage = 'Erro ao salvar grupo.'
                const text = await response.text()
                if (text) {
                    try {
                        const parsed = JSON.parse(text)
                        errorMessage = parsed.error || parsed.message || errorMessage
                    } catch {
                        errorMessage = text
                    }
                }
                throw new Error(errorMessage)
            }

            toast.success('Grupo editado com sucesso!', {
                theme: settings.theme === ThemeSettings.theme.dark ? 'dark' : 'light',
                position: 'top-center',
                autoClose: 3000,
            })
            
            setEditingId(null)
            setEditData(null)
            
            if (onRefresh) {
                onRefresh()
            }
        } catch (err: any) {
            toast.error(err.message || 'Erro ao salvar grupo.', {
                theme: settings.theme === ThemeSettings.theme.dark ? 'dark' : 'light',
                position: 'top-center',
                autoClose: 3000,
            })
        } finally {
            setSaving(false)
        }
    }

    const handleInputChange = (field: keyof EditData, value: any) => {
        if (editData) {
            setEditData({
                ...editData,
                [field]: value
            })
        }
    }

    const isValidForm = editData && editData.name.trim() !== ''
    const isAnyEditing = editingId !== null
    const isAnyDeleting = showDeleteModal

    return (
        <>
            <div className="table-responsive h-[500px] overflow-y-scroll scrollbar-none">
                <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                        <tr>
                            <th>Nome</th>
                            <th>Descrição</th>
                            <th>Status</th>
                            <th>Ação</th>
                        </tr>
                    </thead>
                    <tbody>
                        {groups.map((group) => (
                            <tr 
                                key={group.id}
                                className={isAnyEditing && editingId !== group.id ? 'opacity-50 pointer-events-none' : ''}
                            >
                            {editingId === group.id && editData ? (
                                // Modo Edição
                                <>
                                    <td>
                                        <input
                                            type="text"
                                            className={`form-control form-control-sm ${
                                                editData.name.trim() === '' ? 'is-invalid' : ''
                                            }`}
                                            value={editData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            placeholder="Nome do grupo"
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            value={editData.description}
                                            onChange={(e) => handleInputChange('description', e.target.value)}
                                            placeholder="Descrição"
                                        />
                                    </td>
                                    <td>
                                        <div className="d-flex align-items-center gap-2">
                                            <label className="form-check form-switch mb-0">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    checked={editData.is_active}
                                                    onChange={(e) => handleInputChange('is_active', e.target.checked)}
                                                    role="switch"
                                                />
                                            </label>
                                            <span style={{ minWidth: '55px' }} className="text-sm">
                                                {editData.is_active ? 'Ativo' : 'Inativo'}
                                            </span>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-success"
                                                onClick={handleSave}
                                                disabled={!isValidForm || saving}
                                                title="Salvar alterações"
                                            >
                                                {saving ? <span className="spinner-border spinner-border-sm me-2" /> : <i className="bi bi-check me-1" />}
                                                {saving ? 'Salvando...' : 'Salvar'}
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-secondary"
                                                onClick={handleCancel}
                                                title="Cancelar edição"
                                            >
                                                <i className="bi bi-x" /> Cancelar
                                            </button>
                                        </div>
                                    </td>
                                </>
                            ) : (
                                // Modo Visualização
                                <>
                                    <td>{group.name}</td>
                                    <td>{group.description}</td>
                                    <td>
                                        <span className={group.is_active ? 'badge bg-success' : 'badge bg-danger'}>
                                            {group.is_active ? 'Ativo' : 'Inativo'}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-light"
                                                onClick={() => handleEdit(group)}
                                                disabled={isAnyEditing}
                                                title="Editar"
                                            >
                                                <i className="bi bi-pencil" /> Editar
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-danger"
                                                onClick={() => handleDeleteClick(group)}
                                                disabled={isAnyEditing || showDeleteModal}
                                                title="Excluir"
                                            >
                                                <i className="bi bi-trash" /> Excluir
                                            </button>
                                        </div>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        <Modal show={showDeleteModal} onHide={() => closeDeleteModal()} centered>
            <Modal.Header closeButton={!isDeleting}>
                <Modal.Title>Confirmar exclusão</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p className="mb-2">
                    Deseja realmente excluir o grupo <strong>{groupToDelete?.name ?? '-'}</strong>?
                </p>
                <p className="mb-0 text-muted">Esta ação não pode ser desfeita.</p>
                {deleteError && <div className="alert alert-danger mt-3 mb-0 py-2">{deleteError}</div>}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={() => closeDeleteModal()} disabled={isDeleting}>
                    Cancelar
                </Button>
                <Button variant="danger" onClick={handleConfirmDelete} disabled={isDeleting || !groupToDelete}>
                    {isDeleting ? 'Excluindo...' : 'Excluir'}
                </Button>
            </Modal.Footer>
        </Modal>
        </>
    )
}
