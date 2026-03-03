export default function GroupsForm() { 
    return (
        <form className="mb-4 flex flex-row md:flex-row gap-2 items-end">
            <div className="flex-1">
            <label className="form-label mb-1">Nome</label>
            <input type="text" className="form-control" placeholder="Nome do grupo" />
            </div>
            <div className="flex-1">
            <label className="form-label mb-1">Descrição</label>
            <input type="text" className="form-control" placeholder="Descrição" />
            </div>
            <div className="flex items-center gap-2 mb-2 md:mb-0">
            <input type="checkbox" id="ativo" className="form-check-input" defaultChecked />
            <label htmlFor="ativo" className="form-check-label">Ativo</label>
            </div>
            <button type="button" className="btn btn-primary">Salvar</button>
        </form>
    )
}
