import { MenuSub } from '@/components';
import { useResponsive } from '@/hooks';
import { Product, useAuthContext } from '@/auth';

interface IDropdownAppsItem {
  logo: string;
  title: string;
  description: string;
  checkbox: boolean;
}

const DropdownApps = () => {
  const {auth} = useAuthContext()
  const desktopMode = useResponsive('up', 'lg');

  const {currentUser} = useAuthContext();



  const buildHeader = () => {
    return (
      <div className="flex items-center justify-between gap-2.5 text-2xs text-gray-600 font-medium px-5 py-3 border-b border-b-gray-200">
        <span>Apps</span>
      </div>
    );
  };

 

  const buildList = (items: Product[] | undefined) => {

    const link = (base: string | undefined) => {
       const domain = window.location.hostname === 'localhost' ? 'http://localhost:5174/' : base
    return domain+"auth?token="+auth?.access_token
      
    }
    return (
      <div className="flex flex-col scrollable-y-auto max-h-[400px] divide-y divide-gray-200">
        {currentUser?.product?.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between flex-wrap gap-2 px-5 py-3.5"
          >
            <div className="flex items-center flex-wrap gap-2">
              <div className="flex items-center justify-center shrink-0 rounded-full bg-gray-100 text-success border border-gray-200 size-10">
                <i className={`ki-filled ki-${item?.productLogo} text-lg`}></i>
              </div>

              <div className="flex flex-col">
                <a
                  href={link(item?.productLink as string) || undefined}
                  target="_blank"
                  className="text-2sm font-semibold text-gray-900 hover:text-success-active"
                >
                  {item.productCode}
                </a>
                <span className="text-2xs font-medium text-gray-600">{item?.productName}</span>
              </div>
            </div>

           
          </div>
        ))}
      </div>
    );
  };

  return (
    <MenuSub rootClassName="w-full max-w-[320px]" className="light:border-gray-300">
      {buildHeader()}

      <div className="scrollable-y-auto" style={{ maxHeight: desktopMode ? '400px' : '75vh' }}>
        {buildList(currentUser?.product)}
      </div>

    </MenuSub>
  );
};

export { DropdownApps };
