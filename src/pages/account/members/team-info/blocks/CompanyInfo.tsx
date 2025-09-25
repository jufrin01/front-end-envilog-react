import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuthContext } from '@/auth';
import { KeenIcon } from '@/components';
import { FormSelectField } from '@/components/input/FormSelectField';
import { COMMON_CHECK_MAIL, COMMON_CHECK_MAIL_NIB, COMMON_CHECK_MAIL_NPWP } from '@/config/api';

const typeOptions = [
  { value: 'freight_forwarder', label: 'Freight Forwarder' },
  { value: 'trucking', label: 'Trucking / Transporter' },
  { value: 'shipping_line', label: 'Shipping Line / Carrier' },
  { value: 'customs_broker', label: 'Customs Broker (PPJK)' },
  { value: 'warehouse', label: 'Warehouse / Gudang' },
  { value: 'courier', label: 'Courier / Ekspedisi (Last Mile)' },
  { value: 'air_cargo', label: 'Air Cargo Operator' },
  { value: 'port_operator', label: 'Port / Terminal Operator' },
  { value: 'logistics_platform', label: 'Logistics Platform / Digital Service' },
  { value: 'third_party_logistics', label: '3PL (Third Party Logistics)' },
  { value: 'fourth_party_logistics', label: '4PL (Fourth Party Logistics)' },
  { value: 'emkl', label: 'EMKL (Ekspedisi Muatan Kapal Laut)' },
  { value: 'multimodal', label: 'Multimoda Operator' },
  { value: 'others', label: 'Others' }
];

const getTypeLabel = (val: string) => typeOptions.find((opt) => opt.value === val)?.label || val;

const CompanyInfo = () => {
  const { currentUser } = useAuthContext();
  const [mode, setMode] = useState<'view' | 'edit'>('view');

  const formik = useFormik({
    initialValues: {
      name: currentUser?.company?.name || '',
      type: currentUser?.company?.type ? currentUser.company.type.split(',') : [],
      address: currentUser?.company?.address || '',
      country: currentUser?.company?.country || '',
      email: currentUser?.company?.email || '',
      nib: currentUser?.company?.nib || '',
      tax: currentUser?.company?.tax || ''
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Required'),
      email: Yup.string()
        .email('Invalid email')
        .min(3, 'Email terlalu pendek')
        .max(50, 'Email terlalu panjang')
        .required('Company email is required')
        .test('check-company-email-exists', 'Email already registered', async function (value) {
          if (!value) return false;
          try {
            const res = await fetch(COMMON_CHECK_MAIL + encodeURIComponent(value));
            const result = await res.json();
            return result.data === false;
          } catch (error) {
            console.error('Email check error:', error);
            return true; // fallback valid
          }
        }),

      tax: Yup.string()
        .required('NPWP wajib diisi')
        .matches(/^\d{16}$/, 'NPWP harus terdiri dari 16 digit angka')
        .test('check-npwp-exists', 'NPWP already registered', async function (value) {
          if (!value) return false;
          try {
            const res = await fetch(COMMON_CHECK_MAIL_NPWP + encodeURIComponent(value));
            const result = await res.json();
            return result.data === false;
          } catch (error) {
            console.error('NPWP check error:', error);
            return true;
          }
        }),

      nib: Yup.string()
        .optional()
        .matches(/^\d{13}$/, 'NIB harus terdiri dari 13 digit angka')
        .test('check-nib-exists', 'NIB already registered', async function (value) {
          if (!value) return true; // optional
          try {
            const res = await fetch(COMMON_CHECK_MAIL_NIB + encodeURIComponent(value));
            const result = await res.json();
            return result.data === false;
          } catch (error) {
            console.error('NIB check error:', error);
            return true;
          }
        })
    }),
    onSubmit: (values) => {
      const payload = {
        ...values,
        type: Array.isArray(values.type) ? values.type.join(',') : values.type
      };

     //  console.log('✅ Saving payload:', payload);
      // TODO: Call API to update company
      setMode('view');
    },
    enableReinitialize: true
  });

  // ... imports tetap sama
  const FieldError = ({ name }: { name: keyof typeof formik.errors }) =>
    formik.touched[name] && formik.errors[name] ? (
      <div className="text-red-500 text-xs mt-1">{formik.errors[name]}</div>
    ) : null;

  const renderRow = (
    label: string,
    key: keyof typeof formik.values,
    customEdit?: React.ReactNode
  ) => (
    <tr key={key}>
      <td className="py-2 min-w-32 text-gray-600 font-normal">{label}</td>
      <td className="py-2 text-gray-700 font-normal">
        {mode === 'view' ? (
          key === 'type' ? (
            (currentUser?.company?.type || '').split(',').map((val, i) => (
              <span key={i} className="badge badge-sm badge-gray-200 mr-1">
                {getTypeLabel(val)}
              </span>
            ))
          ) : (
            currentUser?.company?.[key]
          )
        ) : customEdit ? (
          <>
            {customEdit}
            <FieldError name={key} />
          </>
        ) : (
          <>
            <input
              type="text"
              name={key}
              value={formik.values[key]}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="input input-sm input-bordered w-full"
            />
            <FieldError name={key} />
          </>
        )}
      </td>
      <td className="py-2 text-center">
        {/* <button
          type="button"
          className="btn btn-sm btn-icon btn-clear btn-success"
          onClick={() => setMode(mode === 'view' ? 'edit' : 'view')}
        >
          <KeenIcon icon={mode === 'edit' ? 'check' : 'notepad-edit'} />
        </button> */}
      </td>
    </tr>
  );

  // ...

  {
    renderRow(
      'Type',
      'type',
      <FormSelectField
        field={{
          name: 'type',
          label: 'Company Type',
          placeholder: 'e.g. Trucking Company',
          options: typeOptions,
          isMulti: true
        }}
        formik={formik}
      />
    );
  }

  {
    renderRow(
      'Email',
      'email',
      <input
        type="text"
        name="email"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="input input-sm input-bordered w-full"
      />
    );
  }

  return (
    <div className="card min-w-full">
      <div className="card-header flex items-center justify-between">
        <h3 className="card-title">Company Info</h3>
        {mode === 'edit' ? (
          <button className="btn btn-sm btn-success" onClick={formik.submitForm}>
            <KeenIcon icon="check" className="mr-1" />
            Save
          </button>
        ) : (
          <button className="btn btn-sm btn-primary" onClick={() => setMode('edit')}>
            <KeenIcon icon="notepad-edit" className="mr-1" />
            Edit
          </button>
        )}
      </div>
      <div className="card-table scrollable-x-auto pb-3">
        <form onSubmit={formik.handleSubmit}>
          <table className="table align-middle text-sm">
            <tbody>
              {renderRow('Company Name', 'name')}
              {renderRow(
                'Type',
                'type',
                <FormSelectField
                  field={{
                    name: 'type',
                    label: 'Company Type',
                    placeholder: 'e.g. Trucking Company',
                    options: typeOptions,
                    isMulti: true
                  }}
                  formik={formik}
                />
              )}
              {renderRow('Address', 'address')}
              {renderRow('Country', 'country')}
              {renderRow(
                'Email',
                'email',
                <div>
                  <input
                    type="text"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="input input-sm input-bordered w-full"
                  />
                  <FieldError name="email" />
                </div>
              )}
              {renderRow('NIB', 'nib')}
              {renderRow('Tax', 'tax')}
            </tbody>
          </table>
        </form>
      </div>
    </div>
  );
};

export { CompanyInfo };
