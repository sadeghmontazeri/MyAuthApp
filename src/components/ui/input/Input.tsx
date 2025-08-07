"use client";

import React, { forwardRef } from "react";
import styles from "./Input.module.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
  rtl?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, required, className = "", rtl = false, ...props }, ref) => {
    return (
      <div className={`${styles.inputWrapper} ${rtl ? styles.rtl : ""}`}>
        {label && (
          <label className={styles.label} htmlFor={props.id}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}

        <div className={styles.inputContainer}>
          <input
            ref={ref}
            className={`${styles.input} ${
              error ? styles.error : ""
            } ${className}`}
            {...props}
          />
        </div>

        {error && <span className={styles.errorMessage}>{error}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";
