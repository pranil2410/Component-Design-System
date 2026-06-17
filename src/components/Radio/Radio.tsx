import React, { useId } from 'react';
import styles from './Radio.module.scss';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  success?: boolean;
  labelPosition?: 'left' | 'right';
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      className = '',
      label,
      error,
      success,
      labelPosition = 'right',
      disabled = false,
      checked = false,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const radioId = id || generatedId;
    const errorId = `${radioId}-error`;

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
      <div className={styles.radioWrapper}>
        <label htmlFor={radioId} className={containerClasses}>
          <div className={styles.inputContainer}>
            <input
              ref={ref}
              id={radioId}
              type="radio"
              checked={checked}
              disabled={disabled}
              className={styles.hiddenRadio}
              aria-invalid={!!error}
              aria-describedby={error ? errorId : undefined}
              {...props}
            />
            <div className={styles.customRadio} aria-hidden="true">
              <span className={styles.radioDot} />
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

Radio.displayName = 'Radio';
export default Radio;
