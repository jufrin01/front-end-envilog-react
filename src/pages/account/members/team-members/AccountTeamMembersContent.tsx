import { MiscFaq, MiscHelp2, MiscStarter } from '@/partials/misc';

import { InvitePeople, InviteWithLink, Members } from './blocks';
import { Fragment } from 'react/jsx-runtime';
import { toAbsoluteUrl } from '@/utils';
import { useAuthContext } from '@/auth';
import { ModalDialogCrud } from '@/components/modal/ModalDialodCrud';

const AccountTeamMembersContent = () => {
  const {open, setOpen, setMode} = useAuthContext();
  return (
    <div className="grid gap-5 lg:gap-7.5">
       <MiscStarter
        image={
          <Fragment>
            <img
              src={toAbsoluteUrl('/media/illustrations/22.svg')}
              className="dark:hidden max-h-[230px]"
              alt=""
            />
            <img
              src={toAbsoluteUrl('/media/illustrations/22-dark.svg')}
              className="light:hidden max-h-[230px]"
              alt=""
            />
          </Fragment>
        }
        title="New Member Onboarding and Registration"
        subTitle={
          <Fragment>
            A streamlined process to welcome and integrate new members into the team,
            <br />
            ensuring a smooth and efficient start.
          </Fragment>
        }
        engage={{
          path: '/account/home/user-profile',
          label: 'Add New Member',
          btnColor: 'btn-success',
          type: 'button',
          onclick: () => {
            setOpen(true);
            setMode('create');
          }
        }}
      />
      <ModalDialogCrud >
        <div>hello</div>
      </ModalDialogCrud>
      <Members />

      <div className="grid lg:grid-cols-2 gap-5 lg:gap-7.5">
        <InvitePeople />

        <InviteWithLink />
      </div>

      <MiscFaq />

      <MiscHelp2 />
    </div>
  );
};

export { AccountTeamMembersContent };
