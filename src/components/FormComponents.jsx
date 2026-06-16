import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

// Wrapper for inputs to enforce uniform vertical spacing, labels, and helper descriptions
function InputWrapper({ label, description, error, touched, children, className = '', id }) {
  return (
    <div className={`space-y-1.5 text-left w-full ${className}`} id={id}>
      {label && (
        <label className="block text-sm font-semibold text-gray-200 font-outfit">
          {label}
        </label>
      )}
      {children}
      {description && <p className="text-[11px] text-gray-500">{description}</p>}
      {touched && error && (
        <p className="text-xs text-rose-500 animate-slide-down flex items-center gap-1.5 mt-1 font-medium">
          <AlertCircle className="w-3.5 h-3.5 inline text-rose-400" />
          {error}
        </p>
      )}
    </div>
  );
}

// 1. Text/Email/Tel/URL Inputs
export function FormInput({
  label,
  description,
  error,
  touched,
  icon: Icon,
  type = 'text',
  className = '',
  id,
  name,
  ...props
}) {
  const hasValue = props.value !== undefined && props.value !== null && props.value.toString().trim() !== '';
  const showError = touched && error;
  const showSuccess = touched && !error && hasValue;
  const fieldId = id || (name ? `field-${name}` : undefined);

  return (
    <InputWrapper 
      label={label} 
      description={description} 
      error={error} 
      touched={touched} 
      className={className}
      id={fieldId}
    >
      <div className="relative rounded-xl shadow-inner" data-fieldname={name}>
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
            <Icon className="h-4 w-4" />
          </div>
        )}
        <input
          type={type}
          name={name}
          className={`
            w-full 
            bg-white/3 
            border 
            rounded-xl 
            py-3 
            text-sm 
            text-white 
            placeholder-gray-500 
            focus:outline-none 
            transition-all 
            ${Icon ? 'pl-10.5' : 'pl-4'}
            ${showError ? 'border-rose-500/50 bg-rose-950/5 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 pr-10' : 
              showSuccess ? 'border-emerald-500/50 bg-emerald-950/5 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 pr-10' : 
              'border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 pr-4'}
          `}
          {...props}
        />
        {/* Status Indicator Icon */}
        {showError && (
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-rose-500">
            <AlertCircle className="h-4 w-4" />
          </div>
        )}
        {showSuccess && (
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-emerald-500">
            <CheckCircle className="h-4 w-4" />
          </div>
        )}
      </div>
    </InputWrapper>
  );
}

// 2. Select Option Dropdown
export function FormSelect({
  label,
  description,
  error,
  touched,
  options = [],
  className = '',
  id,
  name,
  ...props
}) {
  const hasValue = props.value !== undefined && props.value !== null && props.value.toString().trim() !== '';
  const showError = touched && error;
  const showSuccess = touched && !error && hasValue;
  const fieldId = id || (name ? `field-${name}` : undefined);

  return (
    <InputWrapper 
      label={label} 
      description={description} 
      error={error} 
      touched={touched} 
      className={className}
      id={fieldId}
    >
      <div className="relative rounded-xl shadow-inner" data-fieldname={name}>
        <select
          name={name}
          className={`
            w-full 
            bg-[#0b0f19] 
            border 
            rounded-xl 
            py-3 
            px-4 
            text-sm 
            text-white 
            focus:outline-none 
            transition-all 
            appearance-none
            cursor-pointer
            ${showError ? 'border-rose-500/50 bg-rose-950/5 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 pr-10' : 
              showSuccess ? 'border-emerald-500/50 bg-emerald-950/5 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 pr-10' : 
              'border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 pr-10'}
          `}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value || opt} value={opt.value !== undefined ? opt.value : opt} className="bg-gray-950 text-white">
              {opt.label || opt}
            </option>
          ))}
        </select>
        {/* Custom Chevron & Indicator Icons */}
        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none gap-2">
          {showError && <AlertCircle className="h-4 w-4 text-rose-500" />}
          {showSuccess && <CheckCircle className="h-4 w-4 text-emerald-500" />}
          {!showError && !showSuccess && (
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </div>
      </div>
    </InputWrapper>
  );
}

// 3. Text Area
export function FormTextArea({
  label,
  description,
  error,
  touched,
  rows = 3,
  className = '',
  id,
  name,
  ...props
}) {
  const hasValue = props.value !== undefined && props.value !== null && props.value.toString().trim() !== '';
  const showError = touched && error;
  const showSuccess = touched && !error && hasValue;
  const fieldId = id || (name ? `field-${name}` : undefined);

  return (
    <InputWrapper 
      label={label} 
      description={description} 
      error={error} 
      touched={touched} 
      className={className}
      id={fieldId}
    >
      <div className="relative" data-fieldname={name}>
        <textarea
          name={name}
          rows={rows}
          className={`
            w-full 
            bg-white/3 
            border 
            rounded-xl 
            py-3 
            px-4 
            text-sm 
            text-white 
            placeholder-gray-500 
            focus:outline-none 
            transition-all
            ${showError ? 'border-rose-500/50 bg-rose-950/5 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 pr-10' : 
              showSuccess ? 'border-emerald-500/50 bg-emerald-950/5 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 pr-10' : 
              'border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 pr-4'}
          `}
          {...props}
        />
        {showError && (
          <div className="absolute top-3.5 right-3.5 text-rose-500 pointer-events-none">
            <AlertCircle className="h-4 w-4" />
          </div>
        )}
        {showSuccess && (
          <div className="absolute top-3.5 right-3.5 text-emerald-500 pointer-events-none">
            <CheckCircle className="h-4 w-4" />
          </div>
        )}
      </div>
    </InputWrapper>
  );
}

// 4. Custom Radio button list/grid
export function FormRadioGroup({
  label,
  description,
  error,
  touched,
  name,
  options = [],
  value,
  onChange,
  columns = 2,
  className = '',
  id,
}) {
  const showError = touched && error;
  const showSuccess = touched && !error && value;
  const fieldId = id || (name ? `field-${name}` : undefined);

  return (
    <InputWrapper 
      label={label} 
      description={description} 
      error={error} 
      touched={touched} 
      className={className}
      id={fieldId}
    >
      <div 
        className={`grid gap-3`} 
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        data-fieldname={name}
      >
        {options.map((opt) => {
          const optValue = opt.value !== undefined ? opt.value : opt;
          const optLabel = opt.label || opt;
          const isSelected = value === optValue;

          return (
            <label
              key={optValue}
              className={`
                flex 
                items-center 
                justify-center 
                text-center 
                px-4 
                py-3 
                rounded-xl 
                border 
                text-xs 
                font-semibold 
                cursor-pointer 
                transition-all 
                duration-200 
                select-none
                ${
                  isSelected
                    ? showError
                      ? 'bg-rose-950/20 border-rose-500/50 text-rose-200 shadow-lg'
                      : showSuccess
                      ? 'bg-emerald-950/20 border-emerald-500/50 text-emerald-200 shadow-lg'
                      : 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10'
                    : showError
                    ? 'bg-white/3 border-rose-950/30 text-gray-500 hover:border-rose-950/50 hover:text-white'
                    : 'bg-white/3 border-white/10 text-gray-400 hover:border-white/20 hover:bg-white/5 hover:text-white'
                }
              `}
            >
              <input
                type="radio"
                name={name}
                value={optValue}
                checked={isSelected}
                onChange={() => onChange(optValue)}
                className="sr-only"
              />
              <span>{optLabel}</span>
            </label>
          );
        })}
      </div>
    </InputWrapper>
  );
}

// 5. Stylized Sliders
export function FormSlider({
  label,
  description,
  error,
  touched,
  min = 1,
  max = 10,
  value,
  onChange,
  className = '',
  id,
  name,
  ...props
}) {
  const showError = touched && error;
  const showSuccess = touched && !error && (value !== undefined && value !== null);
  const fieldId = id || (name ? `field-${name}` : undefined);

  return (
    <InputWrapper 
      label={label} 
      description={description} 
      error={error} 
      touched={touched} 
      className={className}
      id={fieldId}
    >
      <div className="space-y-2 py-2" data-fieldname={name}>
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-gray-400">
            Value:{' '}
            <strong className={`font-extrabold ${showError ? 'text-rose-400' : showSuccess ? 'text-emerald-400' : 'text-indigo-400'}`}>
              {value}
            </strong>
          </span>
          <span className="text-gray-500">Range: {min}–{max}</span>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          name={name}
          onChange={(e) => onChange(parseInt(e.target.value, 10))}
          className={`
            w-full 
            h-1.5 
            rounded-lg 
            appearance-none 
            cursor-pointer 
            ${showError ? 'bg-rose-950/40 accent-rose-500' : 
              showSuccess ? 'bg-emerald-950/40 accent-emerald-500' : 
              'bg-gray-800 accent-indigo-500'}
          `}
          {...props}
        />
        <div className="flex justify-between text-[9px] text-gray-600 px-1">
          <span>Min (Low)</span>
          <span>Max (High)</span>
        </div>
      </div>
    </InputWrapper>
  );
}

// 6. Styled Checkboxes
export function FormCheckbox({
  label,
  error,
  touched,
  checked,
  onChange,
  className = '',
  id,
  name,
  ...props
}) {
  const showError = touched && error;
  const showSuccess = touched && !error && checked;
  const fieldId = id || (name ? `field-${name}` : undefined);

  return (
    <div className={`space-y-1 ${className}`} id={fieldId} data-fieldname={name}>
      <label className="flex items-start gap-3 cursor-pointer select-none group text-left">
        <div className="relative flex items-center pt-0.5">
          <input
            type="checkbox"
            name={name}
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="sr-only"
            {...props}
          />
          <div
            className={`
              w-5 h-5 
              rounded-md 
              border 
              flex 
              items-center 
              justify-center 
              transition-all
              ${
                checked
                  ? showError
                    ? 'bg-rose-600 border-rose-500 text-white shadow shadow-rose-500/20'
                    : showSuccess
                    ? 'bg-emerald-600 border-emerald-500 text-white shadow shadow-emerald-500/20'
                    : 'bg-indigo-600 border-indigo-500 text-white shadow shadow-indigo-500/20'
                  : showError
                  ? 'bg-rose-950/10 border-rose-500/30 group-hover:border-rose-500/50'
                  : 'bg-white/3 border-white/10 group-hover:border-white/20'
              }
            `}
          >
            {checked && (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </div>
        <span className="text-xs text-gray-300 leading-tight group-hover:text-white transition-colors">
          {label}
        </span>
      </label>
      {touched && error && (
        <p className="text-xs text-rose-500 pl-8 animate-slide-down flex items-center gap-1.5 mt-1 font-medium">
          <AlertCircle className="w-3.5 h-3.5 inline text-rose-400" />
          {error}
        </p>
      )}
    </div>
  );
}
