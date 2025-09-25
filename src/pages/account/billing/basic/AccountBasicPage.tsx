import { Fragment } from 'react';

import { Container } from '@/components/container';
import {
  Toolbar,
  ToolbarActions,
  ToolbarDescription,
  ToolbarHeading,
  ToolbarPageTitle
} from '@/partials/toolbar';
import { PageNavbar } from '@/pages/account';

import { AccountBasicContent } from '.';
import { useLayout } from '@/providers';
import { useAuthContext } from '@/auth';
import { ModalDialogCrud } from '@/components/modal/ModalDialodCrud';
import CreateBillingForm from './blocks/CreateBillingForm';
import UpdateBillingForm from './blocks/UpdateBillingForm';

const AccountBasicPage = () => {
  const { currentLayout, } = useLayout();
  const { setOpen, open, mode} = useAuthContext();

  return (
    <Fragment>
      <PageNavbar />

      {currentLayout?.name === 'demo1-layout' && (
        <Container>
          <Toolbar>
            <ToolbarHeading>
              <ToolbarPageTitle />
              <ToolbarDescription>Central Hub for Personal Customization</ToolbarDescription>
            </ToolbarHeading>
            <ToolbarActions>
              <div className="btn btn-sm btn-success" onClick={() => setOpen(true)}>
                Create Component
              </div>
            </ToolbarActions>
          </Toolbar>
        </Container>
      )}

      <Container>
        <AccountBasicContent />
        <ModalDialogCrud>
          {mode == 'create' ? <CreateBillingForm /> : <UpdateBillingForm />}
        </ModalDialogCrud>
      </Container>
    </Fragment>
  );
};

export { AccountBasicPage };
