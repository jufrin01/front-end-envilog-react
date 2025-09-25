import { ModalDialogCrud } from '@/components/modal/ModalDialodCrud';
import FormFieldInputAddUser from './FormFiedInputAddUser';
import { useAuthContext } from '@/auth';
import FormFieldInputEditUser from './FormFieldInputEditUser';



const ModalAddMember = () => {
  const { mode } = useAuthContext();
  return (
    <ModalDialogCrud  title='Member'>
      {mode === 'create' ? <FormFieldInputAddUser /> :<FormFieldInputEditUser />}
      
    </ModalDialogCrud>
  );
};

export { ModalAddMember };
