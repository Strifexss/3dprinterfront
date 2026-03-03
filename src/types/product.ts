export type Product = {
    id: string;
    group_id: string;
    tenant_id: string;
    sku: string;
    name: string;
    description: string;
    unit: string;
    color: string | null;
    material: string;
    min_stock: string;
    stock: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};
