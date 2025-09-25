import { Fragment } from 'react';
import { IOptionsItems, Options } from './blocks';
import { useAuthContext } from '@/auth';
import { capitalize } from '@mui/material';


const ProductContent = () => {

  const {currentUser} = useAuthContext();

  const listProduct: IOptionsItems = currentUser?.product?.map((product: any) => ({
  title: capitalize(product?.productCode),
  icon: product?.productLogo,
  desc: product?.productName,
  path: product?.productLink
})) || []; // provide a default empty array if listProduct is undefined


  return (
    <Fragment>
      <Options items={listProduct} dropdown={true} />

      {/* <div className="flex grow justify-center pt-5 lg:pt-7.5">
        <a href="#" className="btn btn-link">
          More Account Options
        </a>
      </div> */}
    </Fragment>
  );
};

export { ProductContent };
