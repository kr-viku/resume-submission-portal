import React, { useState, useCallback, useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { validationSchema, initialFormData } from '../utils/validation';
import { qualificationOptions, genderOptions, fileUploadConfig } from '../constants/formOptions';
import { FormData } from '../types/formTypes';
import FormField from './FormField';
import RadioGroup from './RadioGroup';
import FileUpload from './FileUpload';
import SuccessMessage from './SuccessMessage';
import './ResumeSubmissionForm.css';

const ResumeSubmissionForm: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch,
    setValue,
    trigger
  } = useForm<FormData>({
    resolver: yupResolver(validationSchema) as any,
    mode: 'onChange',
    defaultValues: initialFormData
  });

  const watchedValues = watch();

  // Memoized form validation state
  const formValidationState = useMemo(() => ({
    hasErrors: Object.keys(errors).length > 0,
    isFormValid: isValid && Object.keys(errors).length === 0,
    errorCount: Object.keys(errors).length
  }), [errors, isValid]);

  // Debounced validation for better performance
  const debouncedValidation = useMemo(
    () => debounce((fieldName: keyof FormData) => {
      trigger(fieldName);
    }, 300),
    [trigger]
  );

  const handleFieldChange = useCallback((fieldName: keyof FormData, value: any) => {
    setValue(fieldName, value, { shouldValidate: true });
    debouncedValidation(fieldName);
  }, [setValue, debouncedValidation]);

  const onSubmit = useCallback(async (data: any) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Form submitted successfully:', data);
      
      // Show success message
      setIsSubmitted(true);
      
      // Reset form after successful submission
      setTimeout(() => {
        reset();
        setIsSubmitted(false);
      }, 3000);
      
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [reset]);

  const handleReset = useCallback(() => {
    reset();
    setIsSubmitted(false);
  }, [reset]);

  if (isSubmitted) {
    return <SuccessMessage onReset={handleReset} />;
  }

  return (
    <div className="resume-form-container">
      <div className="form-header">
        <h2>Resume Submission</h2>
        <p>Please fill in all the required information below</p>
        {formValidationState.hasErrors && (
          <div className="form-errors-summary">
            <span className="error-count">
              {formValidationState.errorCount} error{formValidationState.errorCount !== 1 ? 's' : ''} found
            </span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="resume-form" noValidate>
        <div className="form-grid">
          {/* Full Name */}
          <FormField
            label="Full Name"
            required
            error={errors.fullName?.message}
            className="full-width"
          >
            <Controller
              name="fullName"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="text"
                  placeholder="Enter your full name"
                  className={`form-input ${errors.fullName ? 'error' : ''}`}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFieldChange('fullName', e.target.value)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                />
              )}
            />
            {errors.fullName && (
              <span id="fullName-error" className="error-message" role="alert">
                {errors.fullName.message}
              </span>
            )}
          </FormField>

          {/* Email Address */}
          <FormField
            label="Email Address"
            required
            error={errors.email?.message}
            className="full-width"
          >
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="email"
                  placeholder="Enter your email address"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFieldChange('email', e.target.value)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
              )}
            />
            {errors.email && (
              <span id="email-error" className="error-message" role="alert">
                {errors.email.message}
              </span>
            )}
          </FormField>

          {/* Phone Number */}
          <FormField
            label="Phone Number"
            required
            error={errors.phone?.message}
            className="full-width"
          >
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="tel"
                  placeholder="Enter 10-digit phone number"
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFieldChange('phone', e.target.value)}
                  maxLength={10}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
              )}
            />
            {errors.phone && (
              <span id="phone-error" className="error-message" role="alert">
                {errors.phone.message}
              </span>
            )}
          </FormField>

          {/* Gender */}
          <FormField
            label="Gender"
            required
            error={errors.gender?.message}
            className="full-width"
          >
            <RadioGroup
              name="gender"
              options={genderOptions}
              value={watchedValues.gender}
              onChange={(value: string) => handleFieldChange('gender', value)}
              error={errors.gender?.message}
            />
          </FormField>

          {/* Date of Birth */}
          <FormField
            label="Date of Birth"
            required
            error={errors.dateOfBirth?.message}
            className="full-width"
          >
            <Controller
              name="dateOfBirth"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="date"
                  className={`form-input ${errors.dateOfBirth ? 'error' : ''}`}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFieldChange('dateOfBirth', e.target.value)}
                  aria-describedby={errors.dateOfBirth ? 'dateOfBirth-error' : undefined}
                />
              )}
            />
            {errors.dateOfBirth && (
              <span id="dateOfBirth-error" className="error-message" role="alert">
                {errors.dateOfBirth.message}
              </span>
            )}
          </FormField>

          {/* Highest Qualification */}
          <FormField
            label="Highest Qualification"
            required
            error={errors.qualification?.message}
            className="full-width"
          >
            <Controller
              name="qualification"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  className={`form-select ${errors.qualification ? 'error' : ''}`}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleFieldChange('qualification', e.target.value)}
                  aria-describedby={errors.qualification ? 'qualification-error' : undefined}
                >
                  {qualificationOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              )}
            />
            {errors.qualification && (
              <span id="qualification-error" className="error-message" role="alert">
                {errors.qualification.message}
              </span>
            )}
          </FormField>

          {/* Work Experience */}
          <FormField
            label="Work Experience (Years)"
            required
            error={errors.workExperience?.message}
            className="full-width"
          >
            <Controller
              name="workExperience"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="number"
                  min="0"
                  max="50"
                  placeholder="Enter years of experience"
                  className={`form-input ${errors.workExperience ? 'error' : ''}`}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const value = e.target.value;
                    if (value === '') {
                      handleFieldChange('workExperience', '');
                    } else {
                      const numValue = parseInt(value);
                      if (!isNaN(numValue)) {
                        handleFieldChange('workExperience', numValue);
                      }
                    }
                  }}
                  aria-describedby={errors.workExperience ? 'workExperience-error' : undefined}
                />
              )}
            />
            {errors.workExperience && (
              <span id="workExperience-error" className="error-message" role="alert">
                {errors.workExperience.message}
              </span>
            )}
          </FormField>

          {/* Key Skills */}
          <FormField
            label="Key Skills"
            required
            error={errors.keySkills?.message}
            className="full-width"
          >
            <Controller
              name="keySkills"
              control={control}
              render={({ field }) => (
                <textarea
                  {...field}
                  placeholder="Enter your key skills (e.g., JavaScript, React, Node.js, Python, etc.)"
                  className={`form-textarea ${errors.keySkills ? 'error' : ''}`}
                  rows={4}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleFieldChange('keySkills', e.target.value)}
                  aria-describedby={errors.keySkills ? 'keySkills-error' : undefined}
                />
              )}
            />
            {errors.keySkills && (
              <span id="keySkills-error" className="error-message" role="alert">
                {errors.keySkills.message}
              </span>
            )}
          </FormField>

          {/* Resume Upload */}
          <FormField
            label="Resume Upload"
            required
            error={errors.resume?.message}
            className="full-width"
          >
            <FileUpload
              name="resume"
              control={control as any}
              onChange={(value: FileList | null) => handleFieldChange('resume', value)}
              error={errors.resume?.message}
              config={fileUploadConfig}
            />
          </FormField>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={handleReset}
            className="btn btn-secondary"
            disabled={isSubmitting}
          >
            Reset Form
          </button>
          <button
            type="submit"
            className={`btn btn-primary ${isSubmitting ? 'loading' : ''}`}
            disabled={!formValidationState.isFormValid || isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                Submitting...
              </>
            ) : (
              'Submit Resume'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

// Simple debounce utility function
function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export default ResumeSubmissionForm;
