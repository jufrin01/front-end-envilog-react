import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import FormInputField from '@/components/input/FormInputField';
import { FormSelectField } from '@/components/input/FormSelectField';
import { Role, useAuthContext } from '@/auth';
import { useApi } from '@/hooks';
import { toast } from 'sonner';
import { COMMON_ADD_USER, COMMON_CHECK_MAIL_USER, COMMON_UPDATE_USER } from '@/config/api';
import { PasswordField } from '@/components/input/PasswordField';

export interface IMembersData {
  id: string;
  name: string;
  email: string;
  passHash: string;
  companyId: string;
  rolesId: string;
  isVerified: number;
  isActive: number;
}

const FormFieldInputEditUser: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const { dataTemp, getAllUsers, roles, currentUser } = useAuthContext();
  const { request } = useApi();

  const initialValues = {
    id: dataTemp?.id || '',
    name: dataTemp?.name || '',
    email: dataTemp?.email || '',
    rolesId: dataTemp?.rolesId || '',
    isVerified: dataTemp?.isVerified || 0,
    isActive: `${dataTemp?.isActive}` || 1
  };


const validationCreate = Yup.object().shape({
    id: Yup.string().optional(),
    name: Yup.string().required('Nama wajib diisi'),
    email: Yup.string()
  .email('Format email tidak valid')
  .min(3)
  .max(50)
  .required('Email wajib diisi')
  .test('check-email-user-exists', 'Email already registered', async function (value) {
    const currentEmail = this.parent?.email;
    const previousEmail = dataTemp?.email;

    if (!value) return false;

    // ✅ Lewati validasi jika email belum diubah
    if (value === previousEmail) {
      return true;
    }

    try {
      const res = await fetch(COMMON_CHECK_MAIL_USER + `${encodeURIComponent(value)}`);
      const result = await res.json();
      return result.data === false;
    } catch (error) {
      console.error('Email check error:', error);
      return true;
    }
  }),
    rolesId: Yup.string().required('Role ID wajib diisi'),
    isActive: Yup.number().oneOf([0, 1], 'Harus 0 atau 1')
  });


  

  const handleSubmit = async (values: typeof initialValues) => {
      //  console.log(values);

    setLoading(true);

    try {
      const payload = {
          id: dataTemp?.id,
          name: values?.name,
          email: values?.email,
          companyId: currentUser?.company.id,
          rolesId: values?.rolesId,
          isActive: values?.isActive === '1' ? 1 : 0
        };
        await request(COMMON_UPDATE_USER, {
          method: 'POST',
          body: payload
        });
        toast.success('Update members successfully');

      await getAllUsers();
    } catch (error) {
      toast.error(`Failed to update members: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="max-w-2xl mx-auto bg-white p-6">
        <Formik
          initialValues={initialValues}
          enableReinitialize
          validationSchema={validationCreate}
          onSubmit={handleSubmit}
        >
          {(formik) => (
            <Form className="flex flex-col gap-4">
              <FormInputField
                field={{ name: 'name', label: 'Name', placeholder: 'Masukkan Nama' }}
                formik={formik}
              />

              <FormInputField
                field={{
                  name: 'email',
                  label: 'Email',
                  placeholder: 'Masukkan Email'
                }}
                formik={formik}
              />

              

              <FormSelectField
                field={{
                  name: 'rolesId',
                  label: 'Role',
                  className: 'text-xs',
                  options:
                    roles?.map((role: Role) => ({
                      value: role.id,
                      label: role.roleName
                    })) ?? []
                }}
                formik={formik}
              />

              <FormSelectField
                field={{
                  name: 'isActive',
                  label: 'Status',
                  className: `text-xs`,
                  placeholder: 'Status',
                  options: [
                    { value: '1', label: 'Active' },
                    { value: '0', label: 'Inactive' }
                  ]
                }}
                formik={formik}
              />

              <div className="col-span-1 md:col-span-2 flex justify-end mt-4">
                <button
                  type="submit"
                  className="btn btn-success text-white px-4 py-2 rounded hover:bg-success transition"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <svg className="mr-2 size-5 animate-spin" viewBox="0 0 24 24" />
                      Processing…
                    </>
                  ) : 
                    'Update'
                  }
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default FormFieldInputEditUser;
