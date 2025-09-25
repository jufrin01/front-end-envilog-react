import { Fragment } from 'react';

import { toAbsoluteUrl } from '@/utils';

import { MiscEngage, MiscFaq, MiscHighlightedPosts, IHighlightedPostsItems } from '@/partials/misc';

import { CompanyInfo, ConnectedProfiles, Seats } from './blocks';
import { Members } from '../members-starter/members';

const AccountTeamInfoContent = () => {
  const posts: IHighlightedPostsItems = [
    {
      icon: 'address-book',
      title: 'Centralizing Team Profiles: Management and Directory Tools',
      summary:
        'Centralize your team information with our management tools. Access detailed instructions, expert advice, and technical documentation to maintain an up-to-date team directory.',
      path: '#'
    },
    {
      icon: 'profile-circle',
      title: 'Building a Cohesive Team: Resources for Profile Compilation',
      summary:
        'Craft a unified team environment by compiling profiles in one place. Utilize our resources for easy information gathering and profile management.',
      path: '#'
    },
    {
      icon: 'questionnaire-tablet',
      title: 'Organizing Team Data: Efficient Roster Solutions',
      summary:
        'Organize your team details with our efficient roster solutions. From quick imports to detailed management, our resources guide you through every step.',
      path: '#'
    }
  ];

  return (

    <div className="w-full flex justify-center">
  <div className="w-full max-w-screen-xl space-y-10">
     <CompanyInfo />

          <Members />

          <MiscFaq />

          <MiscEngage
            title="Questions ?"
            description="Visit our Help Center for detailed assistance on billing, payments, and subscriptions."
            image={
              <Fragment>
                <img
                  src={toAbsoluteUrl('/media/illustrations/29.svg')}
                  className="dark:hidden max-h-44"
                  alt=""
                />
                <img
                  src={toAbsoluteUrl('/media/illustrations/29-dark.svg')}
                  className="light:hidden max-h-44"
                  alt=""
                />
              </Fragment>
            }
            more={{
              title: 'Go to Help Center',
              url: ''
            }}
          />
  </div>
</div>

  
  );
};

export { AccountTeamInfoContent };
