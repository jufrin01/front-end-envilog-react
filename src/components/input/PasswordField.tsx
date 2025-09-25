import React from 'react';
import clsx from 'clsx';
import { KeenIcon } from '@/components'; // Ganti dengan path sesuai struktur project kamu

type PasswordInputProps = {
  label?: string;
  name: string;
  placeholder?: string;
  showPassword: boolean;
  togglePassword: () => void;
  formik: any;
  className?: string; // optional tambahan class di root div
};

export const PasswordField: React.FC<PasswordInputProps> = ({
  label = 'Password',
  name,
  placeholder = 'Enter Password',
  showPassword,
  togglePassword,
  formik,
  className
}) => {
  const error = formik.touched[name] && formik.errors[name];
  const valid = formik.touched[name] && !formik.errors[name];

  return (
    <div className={clsx('flex flex-col gap-1', className)}>
      <label className="form-label text-gray-900">{label}</label>
      <label className="input">
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder={placeholder}
          autoComplete="off"
          {...formik.getFieldProps(name)}
          className={clsx(
            'form-control bg-transparent',
            {
              'is-invalid': error,
              'is-valid': valid
            }
          )}
        />
        <button type="button" className="btn btn-icon" onClick={togglePassword}>
          <KeenIcon icon={showPassword ? 'eye-slash' : 'eye'} className="text-gray-500" />
        </button>
      </label>
      {error && (
        <span className="text-danger text-xs mt-1">{formik.errors[name]}</span>
      )}
    </div>
  );
};
