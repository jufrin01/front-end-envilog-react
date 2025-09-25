import { useFormik } from 'formik';
import * as Yup from 'yup';
import { IBillingComponent, useAuthContext } from '@/auth';
import FormInputField from '@/components/input/FormInputField';
import { FormSelectField } from '@/components/input/FormSelectField';
import { useEffect, useState } from 'react';
import { useApi } from '@/hooks';
import { COMMON_BILL_COMPONENT_SAVE } from '@/config/api';
import { Product, ISubProduct } from '@/auth';
import { toast } from 'sonner';

const CreateBillingForm = () => {
    const {products, getProducts, subProducts,setSubProducts, getSubProducts, getBillingComponent} = useAuthContext();
    const {request} = useApi();

    useEffect(() => {
      getProducts();
     
    },[]);

      //  console.log(subProducts);

    

    
  const formik = useFormik<IBillingComponent>({
    initialValues: {
      id: '',
      code: '',
      name: '',
      description: '',
      productId: '',
      subProductId: '',
      pricingType: '',
      unit: '',
      defaultPrice: 0,
      currency: '',
      isActive: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      product: {
        id: '',
        productCode: '',
        productName: '',
        productLogo: null,
        productLink: null,
        isActive: 1,
        createdDate: new Date(),
        createdBy: '',
      },
      subProduct: {
        id: '',
        parentProductCode: '',
        productCode: '',
        productName: '',
        isActive: 1,
        createdDate: new Date(),
        createdBy: '',
      },
    },
    validationSchema: Yup.object({
      code: Yup.string().required('Code is required'),
      name: Yup.string().required('Name is required'),
      productId: Yup.string().required('Product ID is required'),
      subProductId: Yup.string().optional(),
      pricingType: Yup.string().required('Pricing type is required'),
      unit: Yup.string().required('Unit is required'),
      defaultPrice: Yup.number().typeError('Price must be a number').min(0, 'Minimum is 0').required('Price is required'),
      currency: Yup.string().matches(/^[a-zA-Z]+$/, 'Currency must be string and not a number').min(2, 'Minimum is 2 characters').required('Currency is required')
    }),
    onSubmit: async (values) => {
        // cut product and subProduct from values
        const payload = {
            ...values,
            product: null,
            subProduct: null
        }

        

        try {
            await request(COMMON_BILL_COMPONENT_SAVE, {
                method: 'POST',
                body: payload,
            });
            await getBillingComponent();
            toast.success('Billing component saved successfully');
        } catch (error) {
            toast.error('Failed to save billing component:');
        }
    }
  });

  const productOptions = products?.map((product) => ({ value: product.id, label: `${product.productName} (${product.productCode})` })) || [];

  const subProductOptions = Array.isArray(subProducts) ? subProducts?.map((subProduct) => ({ value: subProduct.id, label: `${subProduct.productCode} (${subProduct.productName})` })) : [];

  
  useEffect(() => {
    if (formik.values.productId) {
        let code = products?.find((option) => option.id === formik.values.productId)?.productCode;
      getSubProducts(code);
    }else{
        setSubProducts(subProducts ?? []);
        
    }
  }, [formik.values.productId]);

console.log("Selected Product ID:", formik.values.productId);


  return (
    <div className="max-w-3xl mx-1 px-6 bg-white">
      <form
        onSubmit={formik.handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5"
      >
        <FormInputField
        classNames={{
            input: 'uppercase'
        }}
          field={{
            name: 'code',
            label: 'Code',
            placeholder: 'e.g. SUBMIT_CEISA_MANUAL'
            
          }}
          formik={formik}
        />

        <FormInputField
        classNames={{
            input: 'capitalize'
        }}
          field={{
            name: 'name',
            label: 'Component Name',
            placeholder: 'e.g. Manual Submission to CEISA'
          }}
          formik={formik}
        />

        <FormInputField
          field={{
            name: 'description',
            label: 'Description',
            placeholder: 'e.g. This fee is charged per document submitted manually to CEISA'
          }}
          formik={formik}
        />

        <FormSelectField
    
          field={{
            name: 'productId',
            label: 'Product',
            options: productOptions,
            placeholder: 'e.g. Customs Clearance',
          }}
          
          formik={formik}
        />

        <FormSelectField
          field={{
            name: 'subProductId',
            label: 'Sub Product',
            options: subProductOptions,
            placeholder: 'e.g. Import / Export'
          }}
          formik={formik}
        />

        <FormSelectField
          field={{
            name: 'pricingType',
            label: 'Pricing Type',
            options: [
              { value: 'PER_EVENT', label: 'PER_EVENT' },
              { value: 'FIXED_MONTHLY', label: 'FIXED_MONTHLY' },
              { value: 'BALANCE_DEDUCTION', label: 'BALANCE_DEDUCTION' },
              { value: 'USAGE_BASED', label: 'USAGE_BASED' }
            ]
          }}
          formik={formik}
        />

        <FormInputField
        classNames={{
            input: 'uppercase'
        }}
          field={{
            name: 'unit',
            label: 'Unit',
            placeholder: 'e.g. document, container, GB'
          }}
          formik={formik}
        />

        <FormInputField
          field={{
            name: 'defaultPrice',
            label: 'Default Price',
            type: 'decimal',
            placeholder: 'e.g. 25000'
          }}
          formik={formik}
        />

        <FormInputField
        classNames={{
            input: 'uppercase'
        }}
          field={{
            name: 'currency',
            label: 'Currency',
            placeholder: 'e.g. IDR'
          }}
          formik={formik}
        />

        <div className="col-span-2 flex justify-end">
          <button
            type="submit"
            className="btn btn-success text-white font-semibold px-6 py-2 rounded-lg shadow-md transition"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateBillingForm;
