'use client'

import { useState } from 'react'
import { ProductGroup } from "../mocks/groups.mock"

interface Props {
    groups: ProductGroup[]
}

interface EditData {
    name: string
    description: string
    is_active: boolean
}

export default function GroupsTable({ groups }: Props) {
    const [editingId, setEditingId] = useState<string | null>(null)
    const [editData, setEditData] = useState<EditData | null>(null)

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

    const handleSave = () => {
        // Por enquanto apenas cancela - será implementado depois
        setEditingId(null)
        setEditData(null)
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

    return (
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
                                                disabled={!isValidForm}
                                                title="Salvar alterações"
                                            >
                                                <i className="bi bi-check" /> Salvar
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
                                                disabled={isAnyEditing}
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
    )
}
