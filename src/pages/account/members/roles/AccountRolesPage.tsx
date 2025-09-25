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

import { AccountRolesContent } from '.';
import { useLayout } from '@/providers';
import { useAuthContext } from '@/auth';

const AccountRolesPage = () => {
  const { currentLayout } = useLayout();
  const { currentUser} = useAuthContext()

  return (
    <Fragment>
      <PageNavbar />

      {currentLayout?.name === 'demo1-layout' && (
        <Container>
          <Toolbar>
            <ToolbarHeading>
              <ToolbarPageTitle />
              <ToolbarDescription>Overview of all team members and roles.</ToolbarDescription>
            </ToolbarHeading>
            <ToolbarActions>
              {
                currentUser?.roles.roleCode === 'SUPER' && (
                  <div className="btn btn-sm btn-light">
                    New Role
                  </div>
                )
              }
            </ToolbarActions>
          </Toolbar>
        </Container>
      )}

      <Container>
        <AccountRolesContent />
      </Container>
    </Fragment>
  );
};

export { AccountRolesPage };
