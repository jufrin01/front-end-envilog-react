import { useAuthContext } from '@/auth';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';

interface ModalDialogCrudProps {
  children?: React.ReactNode,
  title?: string
  maxWidth?: string
}

const ModalDialogCrud = ({children, title, maxWidth = '600px'}: ModalDialogCrudProps) => {
  const { open, setOpen, mode } = useAuthContext();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className={`max-w-[${maxWidth}]`}>
        <DialogHeader className="py-4 px-5">
          <DialogTitle>{mode == 'create' ? 'Create' : 'Edit'} {title}</DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>
        <div className="grid gap-5 px-0 py-5">
         {children}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { ModalDialogCrud };
