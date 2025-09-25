import { useFormik, FieldArray, FormikProvider } from 'formik';
import * as Yup from 'yup';
import { toast } from 'sonner';
import { useEffect } from 'react';

import { IBillingPlan, useAuthContext } from '@/auth'; // Menggunakan useAuth yang sudah diperbarui
import FormInputField from '@/components/input/FormInputField';
import FormDatePickerField from '@/components/date/DatePicker';
import { FormSelectField } from '@/components/input/FormSelectField';
import FormAsyncSelectField, { Option } from '@/components/input/FormAsyncSelect';

const CreateFormBillingPlan = () => {
  // Mengambil semua fungsi dan state yang dibutuhkan dari context terpusat
  const { createBillingPlan, getCompany, billingComponent, getBillingComponent } = useAuthContext();

  // Mengambil daftar komponen yang bisa dipilih saat komponen pertama kali dimuat
  useEffect(() => {
    // Hanya fetch jika data belum ada untuk efisiensi
    if (!billingComponent) {
      getBillingComponent();
    }
  }, [billingComponent, getBillingComponent]);

  const formik = useFormik<Partial<IBillingPlan>>({
    initialValues: {
      customerId: '',
      name: '',
      startDate: new Date(),
      endDate: new Date(),
      billingFrequency: '',
      isActive: 1,
      components: [], // Inisialisasi 'components' sebagai array kosong agar bisa diisi
    },
    validationSchema: Yup.object({
      customerId: Yup.string().required('Customer ID wajib diisi'),
      name: Yup.string().required('Nama plan wajib diisi'),
      billingFrequency: Yup.string().required('Frekuensi tagihan wajib diisi'),
      // Validasi untuk array 'components'
      components: Yup.array()
        .of(
          Yup.object().shape({
            billingComponentId: Yup.string().required('Produk wajib dipilih'),
            customPrice: Yup.number().typeError('Harga harus angka').min(0, 'Harga tidak boleh negatif').required('Harga wajib diisi'),
            quota: Yup.number().typeError('Kuota harus angka').min(0, 'Kuota tidak boleh negatif').required('Kuota wajib diisi'),
            unit: Yup.string().required('Unit wajib diisi'),
            customCurrency: Yup.string().required('Mata uang wajib diisi'),
          })
        )
        .min(1, 'Minimal harus ada 1 komponen dalam package'), // Memastikan minimal ada 1 komponen
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        await createBillingPlan(values);
        toast.success('Billing plan berhasil dibuat!');
        resetForm();
      } catch (error) {
        console.error('Gagal membuat billing plan:', error);
        toast.error('Gagal membuat billing plan. Silakan coba lagi.');
      } finally {
        setSubmitting(false);
      }
    },
  });

  const loadCompanyOptions = async (inputValue: string): Promise<Option[]> => {
    try {
      const res = await getCompany(inputValue);
      return res?.data?.data.map((item: any) => ({
        label: `${item.companyCode} - (${item.name})`,
        value: item.companyCode,
      }));
    } catch (error) {
      console.error('Gagal mengambil data perusahaan:', error);
      return [];
    }
  };

  return (
    // FormikProvider diperlukan agar FieldArray bisa mengakses context formik
    <FormikProvider value={formik}>
      <form onSubmit={formik.handleSubmit} className="w-full px-4 py-3 space-y-6">
        <fieldset disabled={formik.isSubmitting} className="card p-4 rounded-lg shadow-sm space-y-4">
          <h3 className="text-lg font-semibold border-b pb-2">Informasi Dasar Plan</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <FormAsyncSelectField
              field={{ name: 'customerId', label: 'Customer ID', placeholder: 'Cari perusahaan...' }}
              formik={formik}
              loadOptions={loadCompanyOptions}
            />
            <FormInputField
              field={{ name: 'name', label: 'Nama Plan', placeholder: 'Contoh: Paket Enterprise' }}
              formik={formik}
            />
            <FormSelectField
              field={{
                name: 'billingFrequency',
                label: 'Frekuensi Tagihan',
                options: [ { value: '', label: 'Pilih Frekuensi'}, { value: 'MONTHLY', label: 'Bulanan' }, { value: 'YEARLY', label: 'Tahunan' }],
              }}
              formik={formik}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormDatePickerField field={{ name: 'startDate', label: 'Tanggal Mulai' }} formik={formik} />
            <FormDatePickerField field={{ name: 'endDate', label: 'Tanggal Berakhir' }} formik={formik} />
          </div>
        </fieldset>

        {/* --- UI DINAMIS UNTUK MENGELOLA KOMPONEN --- */}
        <div className="card p-4 rounded-lg shadow-sm space-y-4">
          <h3 className="text-lg font-semibold border-b pb-2">Komponen / Produk dalam Package</h3>
          <FieldArray
            name="components"
            render={(arrayHelpers) => (
              <div>
                {formik.values.components && formik.values.components.length > 0 ? (
                  formik.values.components.map((component, index) => (
                    <div key={index} className="grid grid-cols-12 gap-3 items-end border-b py-3 mb-3">
                      <div className="col-span-3">
                        <FormSelectField
                          field={{
                            name: `components[${index}].billingComponentId`,
                            label: 'Produk',
                            options: [
                              { value: '', label: 'Pilih Produk' },
                              ...(billingComponent || []).map(c => ({ value: c.id, label: c.name }))
                            ]
                          }}
                          formik={formik}
                        />
                      </div>
                      <div className="col-span-2">
                        <FormInputField field={{ name: `components[${index}].customPrice`, label: 'Harga', type: 'number' }} formik={formik}/>
                      </div>
                      <div className="col-span-2">
                        <FormInputField field={{ name: `components[${index}].customCurrency`, label: 'Mata Uang', placeholder: 'IDR' }} formik={formik}/>
                      </div>
                      <div className="col-span-2">
                        <FormInputField field={{ name: `components[${index}].quota`, label: 'Kuota', type: 'number' }} formik={formik}/>
                      </div>
                      <div className="col-span-2">
                        <FormInputField field={{ name: `components[${index}].unit`, label: 'Unit', placeholder: 'API Call' }} formik={formik}/>
                      </div>
                      <div className="col-span-1 flex items-center">
                        <button type="button" onClick={() => arrayHelpers.remove(index)} className="w-full bg-red-500 text-white p-2 rounded-md hover:bg-red-600 transition-colors">
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-gray-500 text-center py-4 border-2 border-dashed rounded-lg">Belum ada komponen ditambahkan.</div>
                )}
                <button
                  type="button"
                  onClick={() => arrayHelpers.push({ billingComponentId: '', customPrice: 0, customCurrency: 'IDR', quota: 0, unit: '' })}
                  className="mt-4 px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
                >
                  + Tambah Komponen
                </button>
              </div>
            )}
          />
          {/* Menampilkan pesan error jika array komponen kosong */}
          {formik.touched.components && typeof formik.errors.components === 'string' && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.components}</p>
          )}
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={formik.isSubmitting || !formik.isValid}
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {formik.isSubmitting ? 'Menyimpan...' : 'Buat Plan'}
          </button>
        </div>
      </form>
    </FormikProvider>
  );
};

export default CreateFormBillingPlan;

