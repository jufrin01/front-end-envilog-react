import React, { useEffect, useState } from 'react'
import clsx from 'clsx'
import { format } from 'date-fns'
import { Calendar } from '../ui/calendar'
import { KeenIcon } from '../keenicons'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { cn } from '@/lib/utils'

interface FormDatePickerFieldProps {
  field: {
    name: string
    label: string
    placeholder?: string
  }
  formik: any
  classNames?: {
    wrapper?: string
    label?: string
    inputWrapper?: string
    input?: string
    error?: string
  }
}

const FormDatePickerField: React.FC<FormDatePickerFieldProps> = ({
  field,
  formik,
  classNames = {}
}) => {
  const isTouched = formik.touched[field.name]
  const hasError = Boolean(formik.errors[field.name])
  const errorMessage = formik.errors[field.name]

  const selectedDate: Date | undefined = formik.values[field.name]
    ? new Date(formik.values[field.name])
    : undefined

  const handleChange = (date: Date | undefined) => {
    formik.setFieldValue(field.name, date)
  }

  useEffect(() => {
    // If needed, validate on change
    if (isTouched) {
      formik.validateField(field.name)
    }
  }, [formik.values[field.name]])

  return (
    <div className={clsx('flex flex-col gap-1', classNames.wrapper)}>
      <label htmlFor={field.name} className={clsx('form-label text-gray-900', classNames.label)}>
        {field.label}
      </label>

      <Popover>
        <PopoverTrigger asChild>
          <button
            id={field.name}
            type="button"
            className={cn(
              'input flex items-center gap-2 hover:border-success focus:border-success active:border-success',
              !selectedDate && 'text-muted-foreground',
              hasError && 'border-red',
              classNames.inputWrapper
            )}
          >
            <KeenIcon icon="calendar" className="-ms-0.5" />
            {selectedDate ? format(selectedDate, 'LLL dd, yyyy') : (
              <span className="text-sm text-muted-foreground">
                {field.placeholder || 'Pick a date'}
              </span>
            )}
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="single"
            selected={selectedDate}
            onSelect={handleChange}
            numberOfMonths={1}
            defaultMonth={selectedDate}
          />
        </PopoverContent>
      </Popover>

      {isTouched && hasError && (
        <span className={clsx('text-danger text-xs mt-1', classNames.error)}>
          {errorMessage}
        </span>
      )}
    </div>
  )
}

export default FormDatePickerField
