import { Link, Outlet } from 'react-router-dom';
import { Fragment } from 'react';
import { toAbsoluteUrl } from '@/utils';
import useBodyClasses from '@/hooks/useBodyClasses';
import { AuthBrandedLayoutProvider } from './AuthBrandedLayoutProvider';

const Layout = () => {
  // Applying body classes to manage the background color in dark mode
  useBodyClasses('dark:bg-coal-500');

  return (
    <Fragment>
      <style>
        {`
          .branded-bg {
            background-image: url('${toAbsoluteUrl('/media/images/2600x1600/BG-3.jpg')}');
          }
          .dark .branded-bg {
            background-image: url('${toAbsoluteUrl('/media/images/2600x1600/BG-3.jpg')}');
          }
        `}
      </style>

      <div className="grid lg:grid-cols-2 grow branded-bg bg-cover bg-no-repeat h-screen">
        <div className="flex flex-col justify-center items-center p-8 lg:p-10 lg:pl-20 order-2 lg:order-1">
          <h1 className="text-5xl lg:text-1xl font-bold leading-tight text-white text-center">
            AI-Optimized Logistics, Redefining Efficiency
          </h1>
          <p className="text-center text-white text-lg">
            One-Stop Environmental Logistics Platform, The EnviLog stands as
            Indonesia's pioneering Environmental Logistics platform, connecting
            the logistics network encompassing port terminals, container depots,
            customs authorities, and trucking companies in a single platform.
          </p>
        </div>
        <div className="flex justify-center items-center p-8 lg:p-10 order-2 lg:order-1">
          <Outlet />
        </div>

      
      </div>
    </Fragment>
  );
};

// AuthBrandedLayout component that wraps the Layout component with AuthBrandedLayoutProvider
const AuthBrandedLayout = () => (
  <AuthBrandedLayoutProvider>
    <Layout />
  </AuthBrandedLayoutProvider>
);

export { AuthBrandedLayout };
