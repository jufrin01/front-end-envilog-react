import React from 'react';
import Select from 'react-select';
import { FormikProps } from 'formik';

type Option = {
  label: string;
  value: string;
};

type Props = {
  field: {
    name: string;
    label?: string;
    placeholder?: string;
    className?: string;
    options: Option[];
    isMulti?: boolean;
    props?: React.InputHTMLAttributes<HTMLInputElement>;
  };
  formik: FormikProps<any>;
};

export const FormSelectField: React.FC<Props> = ({ field, formik }) => {
  const { name, label, placeholder, className = '', options, isMulti } = field;

  const selectedValue = isMulti
    ? options?.filter((opt) => formik.values[name]?.includes(opt.value))
    : options?.find((opt) => opt.value === formik.values[name]);

  const handleChange = (selected: any) => {
    if (isMulti) {
      formik.setFieldValue(name, selected ? selected.map((opt: Option) => opt.value) : []);
    } else {
      formik.setFieldValue(name, selected?.value || '');
    }
  };

  return (
    <div className={`mb-4 ${className}`}>
      {label && <label className="form-label text-gray-900">{label}</label>}
      <Select
        isMulti={isMulti}
        options={options}
        placeholder={placeholder || 'Select...'}
        value={selectedValue}
        onChange={handleChange}
        className="text-xs font-medium cursor-pointer mt-1"
        classNamePrefix="react-select"
        styles={{
          control: (provided, state) => ({
            ...provided,
            minHeight: '40px',
            backgroundColor: '#fcfcfc',
            borderRadius: '0.375rem', // rounded-md
            borderColor: state.isFocused ? '#17C653' : '#d1d5db', // hijau atau abu
            boxShadow: state.isFocused ? '0 0 0 1px #17C653' : 'none',
            '&:hover': {
              borderColor: '#17C653'
            }
          }),
          placeholder: (provided) => ({
            ...provided,
            color: '#9ca3af', // text-gray-400
            fontSize: '0.875rem' // text-sm
          }),
          multiValue: (provided) => ({
            ...provided,
            backgroundColor: '#e6f9ed', // hijau muda untuk badge background (opsional)
            border: '1px solid #17C653',
            borderRadius: '0.375rem'
          }),
          multiValueLabel: (provided) => ({
            ...provided,
            color: '#17C653', // teks badge hijau
            fontWeight: 500
          }),
          multiValueRemove: (provided) => ({
            ...provided,
            color: '#17C653',
            ':hover': {
              backgroundColor: '#c6f2d7', // hover badge bg
              color: '#0f8f3d' // lebih gelap saat hover
            }
          })
        }}
      />

      {formik.touched[name] && formik.errors[name] && (
        <div className="text-sm text-red-500 mt-1">{formik.errors[name] as string}</div>
      )}
    </div>
  );
};
