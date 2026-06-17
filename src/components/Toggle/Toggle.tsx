import React, { useId } from 'react';
import styles from './Toggle.module.scss';

export interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  labelPosition?: 'left' | 'right';
  error?: string;
}

export const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(
  (
    {
      className = '',
      label,
      size = 'md',
      labelPosition = 'right',
      disabled = false,
      checked = false,
      error,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const toggleId = id || generatedId;
    const errorId = `${toggleId}-error`;

    const containerClasses = [
      styles.container,
      styles[`size-${size}`],
      styles[`label-${labelPosition}`],
      disabled ? styles.disabled : '',
      error ? styles.hasError : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={styles.toggleWrapper}>
        <label htmlFor={toggleId} className={containerClasses}>
          <div className={styles.inputContainer}>
            <input
              ref={ref}
              id={toggleId}
              type="checkbox"
              role="switch"
              checked={checked}
              disabled={disabled}
              className={styles.hiddenInput}
              aria-invalid={!!error}
              aria-describedby={error ? errorId : undefined}
              {...props}
            />
            <div className={styles.customSwitch} aria-hidden="true">
              <span className={styles.switchHandle} />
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

Toggle.displayName = 'Toggle';
export default Toggle;
