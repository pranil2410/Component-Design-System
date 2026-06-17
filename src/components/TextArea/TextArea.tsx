import React, { useId } from 'react';
import styles from './TextArea.module.scss';

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  success?: boolean;
  helperText?: string;
  resize?: 'none' | 'vertical' | 'both';
  fullWidth?: boolean;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      className = '',
      label,
      error,
      success,
      helperText,
      resize = 'vertical',
      fullWidth = false,
      disabled = false,
      id,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const textareaId = id || generatedId;
    const errorId = `${textareaId}-error`;
    const helperId = `${textareaId}-helper`;

    const wrapperClasses = [
      styles.textareaWrapper,
      fullWidth ? styles.fullWidth : '',
      disabled ? styles.disabled : '',
      error ? styles.hasError : '',
      success ? styles.hasSuccess : '',
    ]
      .filter(Boolean)
      .join(' ');

    const textareaClasses = [
      styles.textareaField,
      styles[`resize-${resize}`],
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={`${styles.container} ${fullWidth ? styles.fullWidth : ''} ${className}`}>
        {label && (
          <label htmlFor={textareaId} className={styles.label}>
            {label}
          </label>
        )}
        <div className={wrapperClasses}>
          <textarea
            ref={ref}
            id={textareaId}
            rows={rows}
            className={textareaClasses}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={
              [
                error ? errorId : null,
                helperText ? helperId : null
              ].filter(Boolean).join(' ') || undefined
            }
            {...props}
          />
        </div>
        {error && (
          <p id={errorId} className={styles.errorMessage} role="alert">
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={helperId} className={styles.helperText}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';
export default TextArea;
