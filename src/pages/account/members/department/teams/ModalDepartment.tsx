import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import FormFielInputDepartment from './FormFielInputDepartment';
import { useAuthContext } from '@/auth';



const ModalDepartment = () => {
const { open, setOpen, mode } = useAuthContext();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-[600px]">
        <DialogHeader className="py-4 px-5">
          <DialogTitle>{mode == 'create' ? 'Create' : 'Edit'} Department</DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>
        <div className="grid gap-5 px-0 py-5">
          <FormFielInputDepartment/>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { ModalDepartment };
