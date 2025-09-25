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
}

const validationCreate = Yup.object().shape({
    id: Yup.string().optional(),
    name: Yup.string().required('Nama wajib diisi'),
    email: Yup.string()
      .email()
      .min(3)
      .max(50)
      .required('Email is required')
      .test('check-email-user-exists', 'Email already registered', async function (value) {
        if (!value) return false;
        try {
          const res = await fetch(COMMON_CHECK_MAIL_USER + `${encodeURIComponent(value)}`);
          const result = await res.json();
          return result.data === false; // ✅ valid hanya jika data === false
        } catch (error) {
          console.error('Email check error:', error);
          return true; // fallback jadi valid (bisa kamu ganti jadi false kalau ingin lebih strict)
        }
      }),
    passHash: Yup.string().min(6).required('Password wajib diisi'),
    rolesId: Yup.string().required('Role ID wajib diisi'),
  });

const FormFieldInputAddUser: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const {  dataTemp, getAllUsers, roles, currentUser } = useAuthContext();
  const { request } = useApi();
  const [showPassword, setShowPassword] = useState(false);

  const initialValues = {
    id: dataTemp?.id || '',
    name: dataTemp?.name || '',
    email: dataTemp?.email || '',
    passHash: dataTemp?.passHash || '',
    rolesId: dataTemp?.rolesId || '',
  };

  

  const handleSubmit = async (values: typeof initialValues) => {
      //  console.log(values);

    setLoading(true);

    try {
      const payload = {
          name: values?.name,
          email: values?.email,
          passHash: values?.passHash,
          companyId: currentUser?.company.id,
          rolesId: values?.rolesId
        };
        await request(COMMON_ADD_USER, {
          method: 'POST',
          body: payload
        });
        toast.success('Add members successfully');

      await getAllUsers();
    } catch (error) {
      toast.error(`Failed to add members: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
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

              <PasswordField
                label="Password"
                name="passHash"
                className={'text-xs'}
                showPassword={showPassword}
                togglePassword={togglePassword}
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
                    'Submit'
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

export default FormFieldInputAddUser;
