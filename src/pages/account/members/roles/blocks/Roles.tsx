import { useAuthContext } from '@/auth';
import { KeenIcon } from '@/components';

import { CardAddNew, CardRole } from '@/partials/cards';
import { ReactNode, useEffect } from 'react';

interface Badge {
  size: string;
  badge: ReactNode;
  fill: string;
  stroke: string;
}

interface IRolesItem {
  badge: Badge;
  title: string;
  subTitle: string;
  description: string;
  team: string;
}
interface IRolesItems extends Array<IRolesItem> {}

const Roles = () => {
  const {roles, currentUser, getRoles} =useAuthContext();

  useEffect(() => {
    getRoles();
  },[]);

  const items: IRolesItems = roles?.map((role) => {
    let iconCase: string = '';
    switch (role?.roleCode) {
      case 'SUPER':
        iconCase = 'face-id';
        break;
      case 'ADMIN':
        iconCase = 'setting';
        break;
      case 'USER':
        iconCase = 'eye';
        break;
      case 'VIEWER':
        iconCase = 'eye';
        break;
      default:
        iconCase = 'face-id';
        break;
    }
    let colorCase: string = '';
    switch (role?.roleCode) {
      case 'SUPER':
        colorCase = 'text-primary';
        break;
      case 'ADMIN':
        colorCase = 'text-primary';
        break;
      case 'USER':
        colorCase = 'text-brand';
        break;
      case 'VIEWER':
        colorCase = 'text-brand';
        break;
      default:
        colorCase = 'text-primary';
        break;
    }
    let fillStrokeCase: string = '';
    switch (role?.roleCode) {
      case 'SUPER':
        fillStrokeCase = 'primary';
        break;
      case 'ADMIN':
        fillStrokeCase = 'primary';
        break;
      case 'USER':
        fillStrokeCase = 'brand';
        break;
      case 'VIEWER':
        fillStrokeCase = 'brand';
        break;
      default:
        fillStrokeCase = 'primary';
        break;
    }
   
    return {
      badge: {
        size: 'size-[44px]',
        badge: <KeenIcon icon={iconCase} className={`text-1.5xl ${colorCase}`}/>,
        fill: `fill-${fillStrokeCase}-light`,
        stroke: `stroke-${fillStrokeCase}-clarity`
      },
      title: role?.roleName,
      subTitle: 'Default role',
      description: role?.description,
      team: '32 people',
    }
  }) ?? [];
  // const items: IRolesItems = [
  //   {
  //     badge: {
  //       size: 'size-[44px]',
  //       badge: <KeenIcon icon="setting" className="text-1.5xl text-primary" />,
  //       fill: 'fill-primary-light',
  //       stroke: 'stroke-primary-clarity'
  //     },
  //     title: 'Administrator',
  //     subTitle: 'Default role',
  //     description: 'Manages system settings and user access, ensures system stability.',
  //     team: '1 person',
  //   },
  //   {
  //     badge: {
  //       size: 'size-[44px]',
  //       badge: <KeenIcon icon="eye" className="text-1.5xl text-brand" />,
  //       fill: 'fill-brand-light',
  //       stroke: 'stroke-brand-clarity'
  //     },
  //     title: 'Viewer',
  //     subTitle: 'Default role',
  //     description: "Can view data but doesn't have editing privileges.",
  //     team: '32 people',
  //   },
  //   {
  //     badge: {
  //       size: 'size-[44px]',
  //       badge: <KeenIcon icon="face-id" className="text-1.5xl text-success" />,
  //       fill: 'fill-success-light',
  //       stroke: 'stroke-success-clarity'
  //     },
  //     title: 'Remote Developer',
  //     subTitle: 'Remote role',
  //     description: 'Provides assistance and resolves customer inquiries and issues.',
  //     team: '6 people',
  //   },
  //   {
  //     badge: {
  //       size: 'size-[44px]',
  //       badge: <KeenIcon icon="delivery-24" className="text-1.5xl text-danger" />,
  //       fill: 'fill-danger-light',
  //       stroke: 'stroke-danger-clarity'
  //     },
  //     title: 'Customer Support',
  //     subTitle: 'Default role',
  //     description: 'Provides assistance and resolves customer inquiries and issues.',
  //     team: '32 people',
  //   },
  //   {
  //     badge: {
  //       size: 'size-[44px]',
  //       badge: <KeenIcon icon="chart-line-up-2" className="text-1.5xl text-info" />,
  //       fill: 'fill-info-light',
  //       stroke: 'stroke-info-clarity'
  //     },
  //     title: 'Project Manager',
  //     subTitle: 'Default role',
  //     description: "Oversees projects, ensures they're on time and within budget.",
  //     team: '6 people',
  //   },
  //   {
  //     badge: {
  //       size: 'size-[44px]',
  //       badge: <KeenIcon icon="design-1" className="text-1.5xl text-gray-500" />,
  //       fill: 'fill-gray-100',
  //       stroke: 'stroke-gray-300'
  //     },
  //     title: 'Remote Designer',
  //     subTitle: 'Remote role',
  //     description: 'Creates visual designs remotely for various projects.',
  //     team: '6 people',
  //   },
  //   {
  //     badge: {
  //       size: 'size-[44px]',
  //       badge: <KeenIcon icon="people" className="text-1.5xl text-success" />,
  //       fill: 'fill-success-light',
  //       stroke: 'stroke-success-clarity'
  //     },
  //     title: 'HR Manager',
  //     subTitle: 'Default role',
  //     description: 'Manages human resources, recruitment, and employee relations.',
  //     team: '1 person',
  //   }
  // ];

  const renderItem = (item: IRolesItem, index: number) => {
    return (
      <CardRole
        key={index}
        title={item.title}
        subTitle={item.subTitle}
        description={item.description}
        // team={item.team}
        badge={item.badge}
      />
    );
  };

  console.log(currentUser);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-7.5">
      {items.map((item, index) => {
        return renderItem(item, index);
      })}
      {currentUser?.roles?.roleCode === 'SUPER' && (
        <CardAddNew
          path="#"
          size="size-[60px]"
          iconSize="text-2xl"
          title="Add New Role"
          subTitle="Ignite Professional Adventures"
        />
      )}
      
      
    </div>
  );
};

export { Roles, type IRolesItem, type IRolesItems };
