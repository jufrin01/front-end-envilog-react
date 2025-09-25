import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FormSelectField } from '@/components/input/FormSelectField';
import FormInputField from '@/components/input/FormInputField';
import { useApi } from '@/hooks';
import { COMMON_USER_INTEGRATION } from '@/config/api';
import { ApiResponse } from '@/types/api';
import { useAuthContext } from '@/auth';
import { toast } from 'sonner';

const UserCredentialForm: React.FC = () => {
  const {request} = useApi<ApiResponse<any>>();
  const {getIntegrations, integrations, state, setState} = useAuthContext();

  const formik = useFormik({
    initialValues: {
      systemName: state?.systemName || 'ceisa', // default CEISA
      username: state?.username || '',
      password: state?.password || '',
      credentialStatus: state?.credentialStatus || 0,
      typeConnect: 'credential'
    },
    validationSchema: Yup.object({
      systemName: Yup.string().required('System Name wajib diisi'),
      username: Yup.string().required('Username wajib diisi'),
      password: Yup.string().required('Password wajib diisi'),
      credentialStatus: Yup.string().optional(),
      typeConnect: Yup.string().optional()
    }),
    onSubmit:async (values) => {
     //  console.log('Submit data:', values);

     const payload = {
       ...values,
       id: state?.id
     }


      const res =  await request(COMMON_USER_INTEGRATION, {
        method: 'POST',
        body: payload,
        withAuth: true
      });

      if (res.status === 201) {
        toast.success('Credential saved successfully');
        getIntegrations();
        setState({});
      }

     
    }
  });

  return (
    <form onSubmit={formik.handleSubmit} className="max-w-lg space-y-4">

      {/* SYSTEM_NAME */}
      <FormSelectField
        field={{
          name: 'systemName',
          label: 'System Name',
          options: [{ label: 'CEISA', value: 'ceisa' }]
        }}
        formik={formik}
      />
      {/* Type_connect */}
      <FormSelectField
        field={{
          name: 'typeConnect',
          label: 'Type Connect',
          options: [{ label: 'CREDENTIAL', value: 'credential' }]
        }}
        formik={formik}
      />

      {/* USERNAME */}
      <FormInputField
        field={{
          name: 'username',
          label: 'Username',
          placeholder: 'Masukkan username'
        }}
        formik={formik}
      />

      {/* PASSWORD */}
      <FormInputField
        field={{
          name: 'password',
          label: 'Password',
          placeholder: 'Masukkan password',
          type: 'password'
        }}
        formik={formik}
      />

      {/* CREDENTIAL_STATUS */}
      {/* <FormSelectField
        field={{
          name: 'credentialStatus',
          label: 'Credential Status',
          options: [
            { label: 'Active', value: 'active' },
            { label: 'Inactive', value: 'inactive' }
          ]
        }}
        formik={formik}
      /> */}

      {/* BUTTON */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md"
        >
          {state?.id ? 'Update' : 'Save'}
        </button>
      </div>
    </form>
  );
};

export default UserCredentialForm;
