import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Yup from 'yup';

import { Alert } from '@/components';
import { useLayout } from '@/providers';
import ModalTermDocument from '@/components/term-document/ModalTermDocument';
import { useApi } from '@/hooks/useApi';
import {
  COMMON_CHECK_MAIL,
  COMMON_CHECK_MAIL_NIB,
  COMMON_CHECK_MAIL_NPWP,
  COMMON_CHECK_MAIL_USER,
  COMMON_PRODUCTS_LIST,
  REGISTER_URL
} from '@/config/api';
import FormInputField from '@/components/input/FormInputField';
import { PasswordField } from '@/components/input/PasswordField';
import { FormSelectField } from '@/components/input/FormSelectField';

const initialValues = {
  nameCompany: '',
  emailCompany: '',
  country: 'Indonesia',
  address: '',
  type: [],
  products: [],
  tax: '',
  nib: '',
  name: '',
  passHash: '',
  changepassword: '',
  email: '',
  isTerm: 0
};

const validCompanyTypes = [
  'freight_forwarder',
  'trucking',
  'shipping_line',
  'customs_broker',
  'warehouse',
  'courier',
  'air_cargo',
  'port_operator',
  'logistics_platform',
  'third_party_logistics',
  'fourth_party_logistics',
  'emkl',
  'multimodal',
  'others'
];

const signupSchema = Yup.object().shape({
  nameCompany: Yup.string().min(3).max(50).required('Company name is required'),
  emailCompany: Yup.string()
    .email('Invalid email')
    .min(3)
    .max(50)
    .required('Company email is required')
    .test('check-company-email-exists', 'Email already registered', async function (value) {
      if (!value) return false;
      try {
        const res = await fetch(COMMON_CHECK_MAIL + `${encodeURIComponent(value)}`);
        const result = await res.json();
        return result.data === false; // ✅ valid hanya jika data === false
      } catch (error) {
        console.error('Email check error:', error);
        return true; // fallback jadi valid (bisa kamu ganti jadi false kalau ingin lebih strict)
      }
    }),
  country: Yup.string().min(3).max(50).required('Country is required'),
  address: Yup.string().min(3).max(200).required('Address is required'),
  type: Yup.array()
    .of(Yup.string().oneOf(validCompanyTypes, 'Tipe perusahaan tidak valid'))
    .required('Company type is required'),
  tax: Yup.string()
    .required('NPWP wajib diisi')
    .matches(/^\d{16}$/, 'NPWP harus terdiri dari 16 digit angka')
    .test('check-npwp-exists', 'NPWP already registered', async function (value) {
      if (!value) return false;
      try {
        const res = await fetch(COMMON_CHECK_MAIL_NPWP + `${encodeURIComponent(value)}`);
        const result = await res.json();
        return result.data === false; // ✅ valid hanya jika data === false
      } catch (error) {
        console.error('NPWP check error:', error);
        return true; // fallback jadi valid (bisa kamu ganti jadi false kalau ingin lebih strict)
      }
    }),
  nib: Yup.string().optional()
    .matches(/^\d{13}$/, 'NIB harus terdiri dari 13 digit angka')
    .test('check-nib-exists', 'NIB already registered', async function (value) {
      if (!value) return true; // Skip check if value is not provided
      try {
        const res = await fetch(COMMON_CHECK_MAIL_NIB + `${encodeURIComponent(value)}`);
        const result = await res.json();
        return result.data === false; // ✅ valid hanya jika data === false
      } catch (error) {
        console.error('NIB check error:', error);
        return true; // fallback jadi valid (bisa kamu ganti jadi false kalau ingin lebih strict)
      }
    }),
  products: Yup.array().min(1).required('Product is required'),
  name: Yup.string().min(3).max(50).required('Name is required'),
  passHash: Yup.string().min(8).max(50).required('Password is required'),
  changepassword: Yup.string()
    .oneOf([Yup.ref('passHash')], 'Passwords must match')
    .required('Confirm password is required'),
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
  isTerm: Yup.number().required('Terms and conditions must be accepted')
});

const Signup = () => {
  const [loading, setLoading] = useState(false);
  const { request } = useApi();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [productsList, setProducts] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);
  

  const formik = useFormik({
    initialValues,
    validationSchema: signupSchema,
    onSubmit: async (values, { setSubmitting, setStatus }) => {
     //  console.log(values);
      if (values?.isTerm === 0) {
        setStatus('Please accept terms and conditions');
        return;
      }
      setLoading(true);
      try {
       //  console.log('Submitted:', values);

        const payload = {
          ...values,
          type: values.type.join(','),
        };
        // Simulasi API call
        await request(REGISTER_URL, {
          method: 'POST',
          body: payload,
          withAuth: false
        });
        setStatus('Success');
        navigate('/auth/check-email', { replace: true });
      } catch (err) {
        console.error(err);
        setStatus('Something went wrong');
      } finally {
        setLoading(false);
        setSubmitting(false);
      }
    }
  });

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const fectProduct = async () => {
    try {
      const res = await fetch(COMMON_PRODUCTS_LIST);
      const result = await res.json();
     //  console.log(result);
      const mapper = result?.data?.map((item: any) => {
        return {
          value: item?.id,
          label: item?.productName
        };
      });
      setProducts(mapper);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fectProduct();
  }, []);

  const stepPercent = (currentStep / 3) * 100;
  const isStepCompleted = (step: number) => currentStep > step;
  const isStepActive = (step: number) => currentStep === step;

  return (
    <div className="card max-w-[600px] min-h-[600px] w-full">
      <form className="card-body flex flex-col gap-4 p-8 h-full" onSubmit={formik.handleSubmit}>
        <div className="text-center mb-2.5">
          <h3 className="text-lg font-semibold text-gray-900 mb-2.5">Sign up</h3>
          <div className="flex justify-center items-center font-medium">
            <span className="text-sm text-gray-600 me-1.5">Already have an account?</span>
            <Link to="/auth/login" className="text-sm text-success">
              Sign In
            </Link>
          </div>
        </div>

        {formik.status && <Alert variant="danger">{formik.status}</Alert>}

        {/* <ModalTermDocument showModal={showModal} setShowModal={setShowModal} /> */}

        <div className="flex-1 flex flex-col">
          <div className="relative">
            <div className="h-1.5 w-full bg-gray-200 rounded-full" />
            <div
              className="h-1.5 bg-success rounded-full absolute top-0 left-0 transition-all duration-300"
              style={{ width: `${stepPercent}%` }}
            />
          </div>
          <div className="mt-4 grid grid-cols-3">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => step < currentStep && setCurrentStep(step)}
                  disabled={step > currentStep}
                  className={`flex items-center justify-center w-6 h-6 rounded-full border text-sm transition-colors
                    ${isStepCompleted(step) ? 'bg-success text-white border-success' : ''}
                    ${isStepActive(step) ? 'border-success text-success bg-white' : ''}
                    ${!isStepActive(step) && !isStepCompleted(step) ? 'border-gray-300 text-gray-500 bg-white' : ''}
                  `}
                  aria-label={`Go to step ${step}`}
                >
                  {isStepCompleted(step) ? '✓' : step}
                </button>
                <span className={`mt-2 text-xs font-medium ${isStepActive(step) ? 'text-success' : 'text-gray-600'}`}>
                  {step === 1 ? 'Company' : step === 2 ? 'User' : 'Terms'}
                </span>

              </div>
            ))}
          </div>
        </div>



        {currentStep === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-md border border-gray-200 p-4 bg-white/50">
            {/* <div className="md:col-span-2">
              <h4 className="text-sm font-semibold text-gray-800">Company Information</h4>
              <p className="text-xs text-gray-500">Tell us about your company to get started.</p>
            </div> */}
          <FormInputField
            field={{
              name: 'nameCompany',
              label: 'Company Name',
              placeholder: 'e.g. Acme Corporation'
            }}
            classNames={{
              input: 'uppercase'
            }}
            formik={formik}
          />
          <FormInputField
            field={{
              name: 'emailCompany',
              label: 'Company Email',
              type: 'email',
              placeholder: 'e.g. contact@acme.com'
            }}
            props={{
              onBlur: async (e) => {
                await formik.handleBlur(e);
                await formik.validateField('emailCompany');
              }
            }}
            formik={formik}
          />

          <FormInputField
            field={{ name: 'country', label: 'Country', placeholder: 'e.g. United States' }}
            formik={formik}
          />

          <FormSelectField
            field={{
              name: 'type',
              label: 'Company Type',
              placeholder: 'e.g. Trucking Company',
              options: [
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
              ],
              isMulti: true
            }}
            formik={formik}
          />

          <FormInputField
            field={{
              name: 'tax',
              label: 'Tax Number',
              placeholder: 'e.g. 12.345.678.9-012.345',
              type: 'text'
            }}
            formik={formik}
            props={{
              maxLength: 16,
              minLength: 15,
              onBlur: async (e) => {
                await formik.handleBlur(e);
                await formik.validateField('tax');
              }
            }}
          />

          <FormInputField
            field={{
              name: 'nib',
              label: 'Business ID (NIB) (Optional)',
              placeholder: 'e.g. 1029384756'
            }}
            formik={formik}
            props={{
              maxLength: 13,
              onBlur: async (e) => {
                await formik.handleBlur(e);
                await formik.validateField('nib');
              }
            }}
          />

          <FormInputField
            field={{
              name: 'address',
              label: 'Company Address',
              placeholder: 'e.g. 1234 Business Ave, New York, NY',
              type: 'text'
            }}
            formik={formik}
          />
          <FormSelectField
            field={{
              name: 'products',
              label: 'Products',
              placeholder: 'e.g. Customs clearance',
              options: productsList,
              isMulti: true
            }}
            formik={formik}
          />
        </div>
        )}

        {currentStep === 2 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-4 rounded-md border border-gray-200 p-4 bg-white/50">
              {/* <div className="md:col-span-2">
                <h4 className="text-sm font-semibold text-gray-800">User Account</h4>
                <p className="text-xs text-gray-500">Create your personal login details.</p>
              </div> */}
          <FormInputField
            field={{ name: 'name', label: 'Full Name', placeholder: 'e.g. John Doe' }}
            formik={formik}
          />

          <FormInputField
            field={{
              name: 'email',
              label: 'Your Email',
              type: 'email',
              placeholder: 'e.g. john.doe@example.com'
            }}
            formik={formik}
            props={{
              onBlur: async (e) => {
                await formik.handleBlur(e);
                await formik.validateField('email');
              }
            }}
          />
          {/* Password */}
          <PasswordField
            label="Password"
            name="passHash"
            showPassword={showPassword}
            togglePassword={togglePassword}
            formik={formik}
          />

          {/* Confirm Password */}
          <PasswordField
            label="Confirm Password"
            name="changepassword"
            placeholder="Re-enter Password"
            formik={formik}
            showPassword={showConfirmPassword}
            togglePassword={toggleConfirmPassword}
          />
        </div>

          </>

        )}

        {currentStep === 3 && (
          <>
            <div className="rounded-md border border-gray-200 p-4 bg-white/50">
              <h4 className="text-sm font-semibold text-gray-800">Terms & Conditions</h4>
              <p className="text-xs text-gray-500 mb-3">Please review and accept our terms to continue.</p>

              <div className="mt-4 max-h-64 overflow-auto rounded border border-gray-200 p-3 bg-white">
                <h5 className="text-sm font-semibold text-gray-800 mb-2">Syarat & Ketentuan Penggunaan Platform Envilog</h5>
                <ol className="list-decimal ps-4 text-sm text-gray-700 space-y-3">
                  <li>
                    <span className="font-medium">Definisi</span>
                    <ul className="list-disc ps-5 mt-1 space-y-1">
                      <li><span className="font-medium">"Envilog"</span> adalah PT Indotech Solusi Nusantara, penyedia platform berbasis teknologi logistik yang menghubungkan pelabuhan, bea cukai, depot, dan vendor trucking.</li>
                      <li><span className="font-medium">"Pengguna"</span> adalah pihak (perusahaan atau individu) yang mengakses dan menggunakan layanan Envilog.</li>
                      <li><span className="font-medium">"Data Kepabeanan & Logistik"</span> mencakup dokumen PIB/PEB, data pengiriman, informasi trucking, dokumen pendukung, maupun data lainnya yang diunggah melalui platform.</li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-medium">Akses dan Pengelolaan Data</span>
                    <ul className="list-disc ps-5 mt-1 space-y-1">
                      <li>Dengan menggunakan layanan Envilog, Pengguna memberikan izin kepada Envilog untuk mengakses, menyimpan, dan memproses data kepabeanan, pelabuhan, dan logistik semata-mata untuk kepentingan penyediaan layanan.</li>
                      <li>Envilog wajib mematuhi UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP) dalam setiap aktivitas pengolahan data.</li>
                      <li>Data hanya akan digunakan untuk kepentingan operasional, pelaporan, dan integrasi dengan sistem mitra resmi (misalnya CEISA Bea Cukai, operator pelabuhan, atau vendor trucking yang terkait).</li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-medium">Kerahasiaan Data</span>
                    <ul className="list-disc ps-5 mt-1 space-y-1">
                      <li>Envilog menjaga kerahasiaan data pengguna dengan standar keamanan industri (enkripsi, kontrol akses, audit log).</li>
                      <li>Data tidak akan dibagikan kepada pihak ketiga tanpa persetujuan pengguna, kecuali:
                        <ul className="list-disc ps-5 mt-1 space-y-1">
                          <li>Diperlukan oleh hukum atau peraturan pemerintah.</li>
                          <li>Dibutuhkan untuk kepentingan operasional logistik (misalnya pengiriman data ke Bea Cukai atau pelabuhan).</li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-medium">Validasi & Tanggung Jawab Pengguna</span>
                    <ul className="list-disc ps-5 mt-1 space-y-1">
                      <li>Draft PIB, PEB, atau dokumen logistik yang dihasilkan sistem bersifat sementara dan wajib divalidasi oleh Pengguna sebelum dikirim ke CEISA atau instansi terkait.</li>
                      <li>Segala kesalahan data input, tarif, nilai transaksi, maupun dokumen yang dikirim menjadi tanggung jawab penuh Pengguna.</li>
                      <li>Envilog tidak bertanggung jawab atas sanksi, denda, atau penolakan dokumen akibat kesalahan input pengguna.</li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-medium">Batasan Tanggung Jawab Envilog</span>
                    <ul className="list-disc ps-5 mt-1 space-y-1">
                      <li>Envilog tidak bertanggung jawab atas keterlambatan, kegagalan, atau gangguan yang disebabkan oleh:</li>
                      <li className="ps-5">Sistem eksternal (termasuk CEISA Bea Cukai, INSW, pelabuhan, atau vendor trucking).</li>
                      <li className="ps-5">Gangguan jaringan internet atau infrastruktur pihak ketiga.</li>
                      <li className="ps-5">Force majeure (bencana alam, kebijakan pemerintah, atau keadaan darurat).</li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-medium">Penggunaan yang Dilarang</span>
                    <ul className="list-disc ps-5 mt-1 space-y-1">
                      <li>Pengguna dilarang menggunakan platform Envilog untuk aktivitas yang melanggar hukum, termasuk namun tidak terbatas pada:</li>
                      <li className="ps-5">Pemalsuan dokumen kepabeanan atau logistik.</li>
                      <li className="ps-5">Under-invoicing, misdeclaration, atau penyelundupan.</li>
                      <li className="ps-5">Aktivitas lain yang bertentangan dengan UU Kepabeanan (UU No. 17 Tahun 2006) maupun peraturan perundangan yang berlaku.</li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-medium">Perlindungan Data Pribadi</span>
                    <ul className="list-disc ps-5 mt-1 space-y-1">
                      <li>Envilog berkomitmen mematuhi UU PDP No. 27 Tahun 2022.</li>
                      <li>Pengguna memiliki hak atas:
                        <ul className="list-disc ps-5 mt-1 space-y-1">
                          <li>Akses dan salinan data yang diberikan.</li>
                          <li>Perbaikan, pembaruan, atau penghapusan data sesuai dengan ketentuan UU PDP.</li>
                        </ul>
                      </li>
                      <li>Envilog menerapkan prinsip privacy by design & privacy by default dalam pengelolaan platform.</li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-medium">Perubahan Ketentuan</span>
                    <ul className="list-disc ps-5 mt-1 space-y-1">
                      <li>Envilog berhak memperbarui Syarat & Ketentuan ini dari waktu ke waktu untuk menyesuaikan dengan perkembangan hukum atau kebijakan internal. Perubahan akan diinformasikan melalui platform atau email resmi.</li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-medium">Persetujuan Pengguna</span>
                    <ul className="list-disc ps-5 mt-1 space-y-1">
                      <li>Dengan menggunakan layanan Envilog, Pengguna dianggap telah membaca, memahami, dan menyetujui seluruh Syarat & Ketentuan ini.</li>
                    </ul>
                  </li>
                </ol>
              </div>
              <label className="checkbox-group mt-2">
          <input
            type="checkbox"
            className="checkbox checkbox-sm"
            required
            checked={formik.values.isTerm == 1 ? true : false}
            onChange={() => formik.setFieldValue('isTerm', !formik.values.isTerm ? 1 : 0)}
          />
          <span className="checkbox-label">
                  I accept Terms & Conditions
          </span>
        </label>
            </div>
          </>
        )}

        {formik.touched.isTerm && formik.errors.isTerm && (
          <span role="alert" className="text-danger text-xs mt-1">
            {formik.errors.isTerm}
          </span>
        )}

        <div className="mt-auto pt-2 flex items-center gap-2">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep - 1)}
              className="btn btn-light justify-center"
            >
              <span className="inline-flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <path d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
                Back
              </span>
            </button>
          )}
          <div className="ms-auto" />
          {currentStep < 3 && (
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep + 1)}
              className="btn btn-success justify-center"
              disabled={loading || formik.isSubmitting}
            >
              <span className="inline-flex items-center gap-1">
                Next 
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <path d="M8.25 4.5 15.75 12l-7.5 7.5" />
                </svg>
              </span>
            </button>
          )}
          {currentStep === 3 && (
        <button
          type="submit"
              className="btn btn-success justify-center"
          disabled={loading || formik.isSubmitting}
        >
              <span className="inline-flex items-center gap-1">
          {loading ? 'Please wait...' : 'Sign Up'}
                {!loading && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </span>
        </button>
          )}
        </div>

        
      </form>
    </div>
  );
};

export { Signup };
