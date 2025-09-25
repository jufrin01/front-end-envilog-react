import { useLayout } from '@/providers';
import { Demo1LightSidebarPage } from '../';
import { useAuthContext } from '@/auth';
import { ModalAccountDeactivated } from '@/partials/modals/account-deactivated';
import { useState } from 'react';

const DefaultPage = () => {
  const { currentLayout } = useLayout();
  const { currentUser } = useAuthContext();
  const [open, setOpen] = useState(true);

  if(currentUser?.company?.isVerified === 0){
    return <ModalAccountDeactivated open={open} onOpenChange={() => {
      setOpen(!open);
    }} />
  }else{
    return <Demo1LightSidebarPage />;
  }
    
    
  
};

export { DefaultPage };
