import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import FormInputField from '@/components/input/FormInputField';
import { FormSelectField } from '@/components/input/FormSelectField';
import { useAuthContext } from '@/auth';
import { useApi } from '@/hooks';
import { toast } from 'sonner';
import { COMMON_DEPARTMEN } from '@/config/api';

const validationSchema = Yup.object({
  companyId: Yup.string().optional(),
  name: Yup.string().required('Name wajib diisi'),
  description: Yup.string().required('Description wajib diisi'),
  users: Yup.array().optional(),
  isActive: Yup.number().oneOf([0, 1], 'Harus 0 atau 1')
});

const FormFieldInputDepartment: React.FC = () => {
  const { currentUser, getDepartments, allUsers, dataTemp, mode } = useAuthContext();
  const { request } = useApi();
  const [loading, setLoading] = useState(false);

  const initialValues = {
    companyId: dataTemp?.companyId || currentUser?.company?.id || '',
    name: dataTemp?.name || '',
    description: dataTemp?.description || '',
    isActive: `${dataTemp?.isActive || 1}`,
    users: dataTemp?.users || []
  };

  const handleSubmit = async (values: typeof initialValues) => {
      //  console.log(values);
    const payload = {
      ...values,
      companyId: currentUser?.company?.id,
      createdBy: currentUser?.personalInfo?.id
    };

    setLoading(true);

    try {
      if (mode === 'edit' && dataTemp?.id) {
        // Edit mode (update)
        await request(`${COMMON_DEPARTMEN}/${dataTemp.id}`, {
          method: 'PUT',
          body: payload
        });
        toast.success('Department berhasil diperbarui');
      } else {
        // Create mode
        await request(COMMON_DEPARTMEN, {
          method: 'POST',
          body: payload
        });
        toast.success('Department berhasil dibuat');
      }

      await getDepartments();
    } catch (error) {
      toast.error(`Terjadi kesalahan: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  console.log(dataTemp);

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="max-w-2xl mx-auto bg-white p-6">
        <Formik
          initialValues={initialValues}
          enableReinitialize
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {(formik) => (
            <Form className="flex flex-col gap-4">
              {mode === 'edit' && (
                <FormInputField
                  field={{
                    name: 'companyId',
                    label: 'Company',
                    placeholder: 'Masukkan Company ID'
                  }}
                  formik={formik}
                  props={{
                    value: currentUser?.company?.name,
                    disabled: true
                  }}
                />
              )}

              <FormInputField
                field={{ name: 'name', label: 'Name', placeholder: 'Masukkan Nama' }}
                formik={formik}
              />

              <FormInputField
                field={{
                  name: 'description',
                  label: 'Description',
                  placeholder: 'Masukkan Description'
                }}
                formik={formik}
              />

              {mode === 'edit' && (
                <FormSelectField
                  field={{
                    name: 'isActive',
                    label: 'Status',
                    className: 'text-xs',
                    options: [
                      { value: '1', label: 'Aktif' },
                      { value: '0', label: 'Tidak Aktif' }
                    ]
                  }}
                  formik={formik}
                />
              )}

              <FormSelectField
                field={{
                  isMulti: true,
                  name: 'users',
                  label: 'Members',
                  className: 'text-xs',
                  options:
                    allUsers?.map((user) => ({
                      value: user.id,
                      label: `${user.name}`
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
                  ) : mode === 'edit' ? (
                    'Update'
                  ) : (
                    'Submit'
                  )}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default FormFieldInputDepartment;
