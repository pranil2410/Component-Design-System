import React, { useId, useRef, useEffect } from 'react';
import styles from './Checkbox.module.scss';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  success?: boolean;
  indeterminate?: boolean;
  labelPosition?: 'left' | 'right';
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className = '',
      label,
      error,
      success,
      indeterminate = false,
      labelPosition = 'right',
      disabled = false,
      checked = false,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const checkboxId = id || generatedId;
    const errorId = `${checkboxId}-error`;
    
    // Internal ref to handle indeterminate DOM state
    const localRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
      const element = localRef.current;
      if (element) {
        element.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    // Merge forwarded ref and local ref
    const setRefs = (node: HTMLInputElement | null) => {
      (localRef as React.MutableRefObject<HTMLInputElement | null>).current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
      }
    };

    const containerClasses = [
      styles.container,
      styles[`label-${labelPosition}`],
      disabled ? styles.disabled : '',
      error ? styles.hasError : '',
      success ? styles.hasSuccess : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={styles.checkboxWrapper}>
        <label htmlFor={checkboxId} className={containerClasses}>
          <div className={styles.inputContainer}>
            <input
              ref={setRefs}
              id={checkboxId}
              type="checkbox"
              checked={checked}
              disabled={disabled}
              className={styles.hiddenCheckbox}
              aria-invalid={!!error}
              aria-describedby={error ? errorId : undefined}
              {...props}
            />
            <div className={styles.customCheckbox} aria-hidden="true">
              {indeterminate ? (
                <svg viewBox="0 0 24 24" className={styles.checkIcon}>
                  <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              ) : checked ? (
                <svg viewBox="0 0 24 24" className={styles.checkIcon}>
                  <polyline points="20 6 9 17 4 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              ) : null}
            </div>
          </div>
          {label && <span className={styles.labelText}>{label}</span>}
        </label>
        {error && (
          <p id={errorId} className={styles.errorMessage} role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
export default Checkbox;
