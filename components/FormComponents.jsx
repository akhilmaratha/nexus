"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/**
 * FormInput - Enhanced input with focus animations
 * Props:
 * - label: Input label text
 * - name: Input name/id
 * - type: Input type (text, email, password, etc.)
 * - placeholder: Placeholder text
 * - value: Input value
 * - onChange: Change handler
 * - required: Is field required
 * - error: Error message to display
 */
export function FormInput({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  error = null,
  minLength = null,
  ...inputProps
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full"
    >
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        {label}
        {required && <span className="ml-1 text-rose-600">*</span>}
      </label>

      <motion.div
        animate={{
          borderColor: isFocused ? "#4f46e5" : "#e2e8f0",
        }}
        transition={{ duration: 0.2 }}
        className="relative"
      >
        <input
          name={name}
          type={type}
          required={required}
          minLength={minLength}
          {...inputProps}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`w-full rounded-lg border-2 px-4 py-2.5 text-sm transition-all duration-200 outline-none ${
            error
              ? "border-rose-500 bg-rose-50 text-rose-900 placeholder:text-rose-400"
              : "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 hover:border-slate-400"
          }`}
        />

        {isFocused && (
          <motion.div
            layoutId={`focus-ring-${name}`}
            className="absolute inset-0 -z-10 rounded-lg bg-indigo-600/5 blur-sm"
            transition={{ duration: 0.2 }}
          />
        )}
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="mt-1 text-xs font-medium text-rose-600"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}

/**
 * FormTextarea - Enhanced textarea with focus animations
 */
export function FormTextarea({
  label,
  name,
  placeholder,
  value,
  onChange,
  required = false,
  error = null,
  rows = 4,
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full"
    >
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        {label}
        {required && <span className="ml-1 text-rose-600">*</span>}
      </label>

      <motion.div
        animate={{
          borderColor: isFocused ? "#4f46e5" : "#e2e8f0",
        }}
        transition={{ duration: 0.2 }}
        className="relative"
      >
        <textarea
          name={name}
          required={required}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          rows={rows}
          className={`w-full rounded-lg border-2 px-4 py-2.5 text-sm transition-all duration-200 outline-none resize-none ${
            error
              ? "border-rose-500 bg-rose-50 text-rose-900 placeholder:text-rose-400"
              : "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 hover:border-slate-400"
          }`}
        />

        {isFocused && (
          <motion.div
            layoutId={`focus-ring-textarea-${name}`}
            className="absolute inset-0 -z-10 rounded-lg bg-indigo-600/5 blur-sm"
            transition={{ duration: 0.2 }}
          />
        )}
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="mt-1 text-xs font-medium text-rose-600"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}

/**
 * FormFileInput - File input with accepted mime types and helper text
 */
export function FormFileInput({
  label,
  name,
  accept,
  onChange,
  required = false,
  error = null,
  helperText = "",
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full"
    >
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
        {required && <span className="ml-1 text-rose-600">*</span>}
      </label>

      <motion.div
        animate={{
          borderColor: isFocused ? "#4f46e5" : "#e2e8f0",
        }}
        transition={{ duration: 0.2 }}
        className="relative"
      >
        <input
          name={name}
          type="file"
          required={required}
          accept={accept}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full rounded-lg border-2 bg-white px-4 py-2.5 text-sm text-slate-900 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-indigo-700 ${
            error
              ? "border-rose-500 bg-rose-50 text-rose-900"
              : "border-slate-300 hover:border-slate-400"
          }`}
        />

        {isFocused && (
          <motion.div
            layoutId={`focus-ring-file-${name}`}
            className="absolute inset-0 -z-10 rounded-lg bg-indigo-600/5 blur-sm"
            transition={{ duration: 0.2 }}
          />
        )}
      </motion.div>

      {helperText && !error && <p className="mt-1 text-xs text-slate-500">{helperText}</p>}

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="mt-1 text-xs font-medium text-rose-600"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}

/**
 * FormSelect - Enhanced select dropdown with animations
 */
export function FormSelect({
  label,
  name,
  value,
  onChange,
  options,
  required = false,
  error = null,
  placeholder = "Choose an option",
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full"
    >
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        {label}
        {required && <span className="ml-1 text-rose-600">*</span>}
      </label>

      <motion.div
        animate={{
          borderColor: isFocused ? "#4f46e5" : "#e2e8f0",
        }}
        transition={{ duration: 0.2 }}
        className="relative"
      >
        <select
          name={name}
          required={required}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full rounded-lg border-2 px-4 py-2.5 text-sm transition-all duration-200 outline-none appearance-none ${
            error
              ? "border-rose-500 bg-rose-50 text-rose-900"
              : "border-slate-300 bg-white text-slate-900 hover:border-slate-400"
          }`}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Chevron Icon */}
        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
          <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>

        {isFocused && (
          <motion.div
            layoutId={`focus-ring-select-${name}`}
            className="absolute inset-0 -z-10 rounded-lg bg-indigo-600/5 blur-sm"
            transition={{ duration: 0.2 }}
          />
        )}
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="mt-1 text-xs font-medium text-rose-600"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}

/**
 * FormButton - Animated button with loading state
 */
export function FormButton({
  type = "submit",
  variant = "primary",
  isLoading = false,
  disabled = false,
  children,
}) {
  const variants = {
    primary: "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow-md",
    secondary: "border border-slate-300 bg-white hover:bg-slate-50 text-slate-700",
    danger: "bg-rose-600 hover:bg-rose-700 text-white shadow-sm hover:shadow-md",
  };

  return (
    <motion.button
      type={type}
      disabled={disabled || isLoading}
      whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
      className={`w-full rounded-lg px-4 py-2.5 font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
        variants[variant]
      } ${(disabled || isLoading) && "opacity-60 cursor-not-allowed"}`}
    >
      {isLoading && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="h-4 w-4 rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {isLoading ? "Loading..." : children}
    </motion.button>
  );
}
