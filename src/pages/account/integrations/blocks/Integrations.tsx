import { useAuthContext } from '@/auth';
import { KeenIcon } from '@/components';
import { COMMON_USER_INTEGRATION } from '@/config/api';
import { useApi } from '@/hooks';
import { CardIntegration } from '@/partials/cards';
import { ReactNode, useEffect } from 'react';

interface IIntegrationsItem {
  logo: string;
  path: string;
  name: string;
  description: string;
  actions: ReactNode;
  setActions?: ReactNode
}
interface IIntegrationsItems extends Array<IIntegrationsItem> {}

const Integrations = () => {
  const {getIntegrations, integrations, setOpen, setState} = useAuthContext();
  const { request} = useApi();
  useEffect(() => {
    getIntegrations();
  }, [])

  const connect = async (id: string) => {
    await request(`${COMMON_USER_INTEGRATION}/${id}`, {
      method: 'PUT',
      withAuth: true,
    })
    await getIntegrations();
  }
  const items: IIntegrationsItems = integrations
    ?.filter((integra) => integra.systemName?.toLowerCase() === 'ceisa')
    .map((integra) => {
      return {
        logo: 'CEISA.png',
        path: 'https://portal.beacukai.go.id/portal/login',
        name: 'CEISA 40',
        description: 'sistem informasi kepabeanan dan cukai terbaru yang dikembangkan oleh Direktorat Jenderal Bea dan Cukai (DJBC) untuk mengintegrasikan seluruh proses bisnis dalam satu platform digital',
        actions: (
          <div className="switch switch-sm">
            <input type="checkbox" onClick={() => connect(integra.id)} name="param" defaultChecked={integra.credentialStatus === 1} readOnly />
          </div>
        ),
        setActions: (
          <div className="btn btn-light btn-sm" onClick={() => {
            setState(integra);
            setOpen(true);
          }}>
          <KeenIcon icon="mouse-square" />
          Edit
        </div>
        ),
      };
    }) || [];

  const renderItem = (item: IIntegrationsItem, index: number) => {
    return (
      <CardIntegration
        logo={item.logo}
        path={item.path}
        name={item.name}
        description={item.description}
        actions={item.actions}
        key={index}
        setActition={item.setActions}
      />
    );
  };

  return (
    <div id="integrations_cards">
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-7.5">
        {items.map((item, index) => {
          return renderItem(item, index);
        })}
      </div>
    </div>
  );
};

export { Integrations, type IIntegrationsItem, type IIntegrationsItems };
