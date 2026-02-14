import { Filter, Plus } from "lucide-react";
import { Button } from "react-bootstrap";

interface HeaderProps {
    onOpenFilters: () => void;
}

export default function Header({ onOpenFilters }: HeaderProps) {
    return (
        <header className="d-flex align-items-center justify-content-between" style={{paddingTop: "2rem"}}>
            <section>
                <h1 className="m-0 fs-2 fw-semibold">Clientes</h1>
                <p>Centralize, organize e gerencie seus clientes</p>
            </section>
            <section className='d-flex gap-2 '>
                <Button variant="primary">
                    <Plus size={18} /> Novo Cliente
                </Button>
                <Button variant='outline-primary' onClick={onOpenFilters}>
                    <Filter size={18} /> Filtros
                </Button>
            </section>
        </header>
    );
}