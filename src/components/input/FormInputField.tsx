import React from 'react';
import clsx from 'clsx';

interface FormInputFieldProps {
  field: {
    name: string;
    label: string;
    placeholder?: string;
    type?: string;
  };
  formik: any;
  classNames?: {
    wrapper?: string;
    label?: string;
    inputWrapper?: string;
    input?: string;
    error?: string;
  };
  props?: React.InputHTMLAttributes<HTMLInputElement>;
}

const FormInputField: React.FC<FormInputFieldProps> = ({ field, formik, classNames = {}, props }) => {
  const isTouched = formik.touched[field.name];
  const hasError = Boolean(formik.errors[field.name]);
  const errorMessage = formik.errors[field.name];

  return (
    <div
      className={clsx('flex flex-col gap-1', classNames.wrapper)}
      key={field.name}
    >
      <label className={clsx('form-label text-gray-900', classNames.label)}>
        {field.label}
      </label>

      <div className={clsx('input  hover:border-success focus:border-success active:border-success', classNames.inputWrapper)}>
        <input
          {...formik.getFieldProps(field.name)}
          type={field.type || 'text'}
          placeholder={field.placeholder}
          className={clsx(
            'form-control bg-transparent',
            {
              'is-invalid': isTouched && hasError,
              'is-valid': isTouched && !hasError,
            },
            classNames.input
          )}
          {...props}
        />
      </div>

      {isTouched && hasError && (
        <span className={clsx('text-danger text-xs mt-1', classNames.error)}>
          {errorMessage}
        </span>
      )}
    </div>
  );
};

export default FormInputField;
