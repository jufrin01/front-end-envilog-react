import { Fragment, useState } from 'react';

import { MiscFaq, MiscHelp2, MiscStarter } from '@/partials/misc';
import { toAbsoluteUrl } from '@/utils';
import { ModalAddMember } from './members/ModalAddMember';
import { Members } from './members';
import { useAuthContext } from '@/auth';

const AccountMembersStarterContent = () => {
  const {allUsers, open, setOpen, setMode} = useAuthContext();
console.log('allUsers => ', allUsers);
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
      <ModalAddMember/>
      <Members />

      <MiscFaq />

      <MiscHelp2 />
    </div>
  );
};

export { AccountMembersStarterContent };
