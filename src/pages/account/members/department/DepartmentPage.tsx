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

import { useLayout } from '@/providers';
import { DepartmentPageContent } from './DepartmentPageContent';

const DepartmentPage = () => {
  const { currentLayout } = useLayout();

  return (
    <Fragment>
      <PageNavbar />

      <Container>
          <Toolbar>
            <ToolbarHeading>
              <ToolbarPageTitle />
              <ToolbarDescription>Overview of all department members and roles.</ToolbarDescription>
            </ToolbarHeading>
            {/* <ToolbarActions>
              <span>information</span>
            </ToolbarActions> */}
          </Toolbar>
        </Container>

      <Container>
        <DepartmentPageContent />
      </Container>
    </Fragment>
  );
};

export { DepartmentPage };
