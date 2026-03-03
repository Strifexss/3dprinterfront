import { Modal } from 'react-bootstrap';
import GroupsForm from './GroupsForm';
import GroupsTable from './GroupTable';
import GroupTableSkeleton from './GroupTableSkeleton';
import type { ProductGroup } from '@/types/product-group';

interface ManageGroupsModalProps {
  show: boolean;
  onHide: () => void;
  groups: ProductGroup[];
  loading: boolean;
}

export default function ManageGroupsModal({ show, onHide, groups, loading }: ManageGroupsModalProps) {
  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Gerenciar grupos</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <GroupsForm/>
        {loading ? <GroupTableSkeleton /> : <GroupsTable groups={groups} />}
      </Modal.Body>
    </Modal>
  );
}
