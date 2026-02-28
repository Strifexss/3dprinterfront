export type Printer = {
  id: number;
  user_id: number;
  name: string;
  model: string | null;
  manufacturer: string | null;
  serial_number: string | null;
  technology: string | null;
  acquisition_date: string | null;
  warranty_until: string | null;
  status: string | null;
  location: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};
