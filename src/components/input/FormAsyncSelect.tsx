import React from 'react';
import clsx from 'clsx';
import AsyncSelect from 'react-select/async';

 export interface Option {
  label: string;
  value: string | number;
}

interface FormAsyncSelectFieldProps {
  field: {
    name: string;
    label: string;
    placeholder?: string;
  };
  formik: any;
  loadOptions: (inputValue: string) => Promise<Option[]>;
  classNames?: {
    wrapper?: string;
    label?: string;
    inputWrapper?: string;
    input?: string;
    error?: string;
  };
  selectProps?: any;
}

const FormAsyncSelectField: React.FC<FormAsyncSelectFieldProps> = ({
  field,
  formik,
  loadOptions,
  classNames = {},
  selectProps,
}) => {
  const isTouched = formik.touched[field.name];
  const hasError = Boolean(formik.errors[field.name]);
  const errorMessage = formik.errors[field.name];

  return (
    <div className={clsx('flex flex-col gap-1', classNames.wrapper)} key={field.name}>
      <label className={clsx('form-label text-gray-900', classNames.label)}>
        {field.label}
      </label>

      <div
        className={clsx(
          ' hover:border-success focus:border-success active:border-success',
          classNames.inputWrapper
        )}
      >
        <AsyncSelect
        
          cacheOptions
          defaultOptions
          loadOptions={loadOptions}
          value={
    formik.values[field.name]
      ? { label: formik.values[field.name], value: formik.values[field.name] }
      : null
  }
          onChange={(option: Option | null) =>
    formik.setFieldValue(field.name, option ? option.value : '')
  }
          placeholder={field.placeholder}
          className={clsx(
            {
              'is-invalid': isTouched && hasError,
              'is-valid': isTouched && !hasError,
            },
            classNames.input
          )}
          classNamePrefix="select"
          {...selectProps}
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

export default FormAsyncSelectField;
