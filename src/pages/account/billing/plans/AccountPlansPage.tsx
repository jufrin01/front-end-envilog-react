import { Fragment } from 'react';
import { Container } from '@/components/container';
import { Toolbar, ToolbarActions, ToolbarHeading } from '@/layouts/demo1/toolbar';
import { PageNavbar } from '@/pages/account';
import { AccountPlansContent } from '.';
import { useLayout } from '@/providers';
import { useAuthContext } from '@/auth';
import { ModalDialogCrud } from '@/components/modal/ModalDialodCrud';
import CreatePlan from './blocks/CreatePlan';

const AccountPlansPage = () => {
  const { currentLayout } = useLayout();
  const { setOpen, setMode, mode } = useAuthContext();

  return (
    <Fragment>
      <PageNavbar />

      {currentLayout?.name === 'demo1-layout' && (
        <Container>
          <Toolbar>
            <ToolbarHeading
              title="Plans"
              description="Configure the basic information for this billing plan"
            />
            {/* <ToolbarActions>
              <button
                className="btn btn-sm btn-success"
                onClick={() => {
                  setOpen(true);
                  setMode('create');
                }}
              >
                <i className="ki-filled ki-plus-squared"></i>
                Create Plan
              </button>
            </ToolbarActions> */}
          </Toolbar>
        </Container>
      )}

      <Container>
        <AccountPlansContent />
        {mode == 'create' ? (
          <ModalDialogCrud  maxWidth='800px'>
            <CreatePlan />
          </ModalDialogCrud>
        ) : null}
      </Container>
    </Fragment>
  );
};

export { AccountPlansPage };
