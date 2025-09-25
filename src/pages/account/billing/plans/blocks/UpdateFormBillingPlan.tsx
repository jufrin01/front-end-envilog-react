import { useFormik } from 'formik';
import * as Yup from 'yup';
import { IBillingPlan, useAuthContext } from '@/auth';
import FormInputField from '@/components/input/FormInputField';
import FormDatePickerField from '@/components/date/DatePicker';
import { FormSelectField } from '@/components/input/FormSelectField';
import { useApi } from '@/hooks';
import { COMMON_BILL_PLAN } from '@/config/api';
import { toast } from 'sonner';
import FormAsyncSelectField, { Option } from '@/components/input/FormAsyncSelect';
import { ToolbarHeading } from '@/layouts/demo1/toolbar';
import { BillingPlanDetail } from './BillingPlanDetail';

const UpdateFormBillingPlan = () => {
  const { request } = useApi();
  const { getCompany, dataTemp } = useAuthContext();

  const formik = useFormik<Partial<IBillingPlan>>({
    initialValues: {
      customerId: dataTemp?.customerId || '',
      name: dataTemp?.name || '',
      startDate: dataTemp?.startDate || new Date(),
      endDate: dataTemp?.endDate || new Date(),
      billingFrequency: dataTemp?.billingFrequency || '',
      isActive: dataTemp?.isActive || 1
    },
    validationSchema: Yup.object({
      customerId: Yup.string().required('Customer ID is required'),
      name: Yup.string().required('Plan name is required'),
      startDate: Yup.date().required('Start date is required'),
      endDate: Yup.date()
        .required('End date is required')
        .min(Yup.ref('startDate'), 'End date must be after start date'),
      billingFrequency: Yup.string().required('Billing frequency is required')
    }),
    onSubmit: async (values) => {
      try {
        await request(COMMON_BILL_PLAN, {
          method: 'POST',
          body: values
        });
        toast.success('Billing plan saved successfully');
      } catch (error) {
        toast.error('Failed to save billing plan');
      }
    }
  });

  const loadCompanyOptions = async (inputValue: string): Promise<Option[]> => {
    try {
      const res = await getCompany(inputValue);
      return res?.data?.data.map((item: any) => ({
        label: `${item.companyCode} - ${item.name}`,
        value: item.companyCode,
      }));
    } catch (error) {
      console.error('Gagal mengambil data perusahaan:', error);
      return [];
    }
  };

  return (
    <div className="w-full p-4 space-y-4">
      <ToolbarHeading title="Billing Plan"  description={dataTemp?.customerId}  />
      
      <div className="card  p-4 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {/* <FormAsyncSelectField
          selectProps={{
            isDisable: true
          }}
            field={{
              name: 'customerId',
              label: 'Customer ID',
              placeholder: 'e.g., CUST-YYYY-0000',
            }}
            classNames={{
              input: 'text-xs cursor-pointer',
              wrapper: 'w-full'
            }}
            formik={formik}
            loadOptions={loadCompanyOptions}
          /> */}

          <FormInputField
            field={{
              name: 'name',
              label: 'Plan Name',
              placeholder: 'e.g., Monthly Package'
            }}
            props={{ className: 'capitalize' }}
            classNames={{ wrapper: 'w-full' }}
            formik={formik}
          />

          <FormSelectField
            field={{
              name: 'billingFrequency',
              label: 'Billing Frequency',
              options: [
                { value: 'MONTHLY', label: 'Monthly' },
                { value: 'YEARLY', label: 'Yearly' }
              ],
              props: { className: 'w-full' }
            }}
            formik={formik}
          />

          <FormDatePickerField
            field={{ name: 'startDate', label: 'Start Date' }}
            formik={formik}
            classNames={{ wrapper: 'w-full' }}
          />

          <FormDatePickerField
            field={{ name: 'endDate', label: 'End Date' }}
            formik={formik}
            classNames={{ wrapper: 'w-full' }}
          />

        </div>
      </div>

    </div>
  );
};

export default UpdateFormBillingPlan;
