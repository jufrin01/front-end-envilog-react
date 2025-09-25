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

import { AccountIntegrationsContent } from '.';
import { useLayout } from '@/providers';
import { ModalDialogCrud } from '@/components/modal/ModalDialodCrud';
import { useAuthContext } from '@/auth';
import UserCredentialForm from './blocks/UserCredentialForm';

const AccountIntegrationsPage = () => {
  const { currentLayout } = useLayout();
  const { setOpen } = useAuthContext();

  return (
    <Fragment>
      <PageNavbar />

      {currentLayout?.name === 'demo1-layout' && (
        <Container>
          <Toolbar>
            <ToolbarHeading>
              <ToolbarPageTitle />
              <ToolbarDescription>Enhance Workflows with Advanced Integrations.</ToolbarDescription>
            </ToolbarHeading>
            <ToolbarActions>
              <div className="btn btn-sm btn-secondary" onClick={() => setOpen(true)}>
                <i className="ki-filled ki-add-files"></i>
                Add New Integration
              </div>
            </ToolbarActions>
          </Toolbar>
        </Container>
      )}

      <Container>
        <AccountIntegrationsContent />
        <ModalDialogCrud title='User Integration'>
          <Container>
          <UserCredentialForm />

          </Container>
        </ModalDialogCrud>
      </Container>
    </Fragment>
  );
};

export { AccountIntegrationsPage };
