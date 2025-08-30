import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  fullName: Yup.string()
    .required('Full Name is required')
    .min(2, 'Full Name must be at least 2 characters')
    .max(50, 'Full Name must not exceed 50 characters')
    .matches(/^[a-zA-Z\s]+$/, 'Full Name can only contain letters and spaces'),
  
  email: Yup.string()
    .required('Email Address is required')
    .email('Please enter a valid email address')
    .max(100, 'Email must not exceed 100 characters'),
  
  phone: Yup.string()
    .required('Phone Number is required')
    .matches(/^\d{10}$/, 'Phone number must be exactly 10 digits')
    .test('phone-format', 'Phone number must contain only digits', (value: string) => {
      return /^\d{10}$/.test(value || '');
    }),
  
  gender: Yup.string()
    .required('Gender selection is required')
    .oneOf(['male', 'female', 'other'], 'Please select a valid gender option'),
  
  dateOfBirth: Yup.string()
    .required('Date of Birth is required')
    .test('age-validation', 'You must be at least 18 years old', (value: string) => {
      if (!value) return false;
      const birthDate = new Date(value);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        return age - 1 >= 18;
      }
      return age >= 18;
    })
    .test('future-date', 'Date of Birth cannot be in the future', (value: string) => {
      if (!value) return false;
      return new Date(value) <= new Date();
    }),
  
  qualification: Yup.string()
    .required('Highest Qualification is required'),
  
  workExperience: Yup.mixed()
    .required('Work Experience is required')
    .test('is-number', 'Work Experience must be a number', (value) => {
      if (value === '' || value === null || value === undefined) return false;
      return !isNaN(Number(value));
    })
    .test('is-positive', 'Work Experience cannot be negative', (value) => {
      if (value === '' || value === null || value === undefined) return false;
      return Number(value) >= 0;
    })
    .test('is-reasonable', 'Work Experience cannot exceed 50 years', (value) => {
      if (value === '' || value === null || value === undefined) return false;
      return Number(value) <= 50;
    })
    .test('is-integer', 'Work Experience must be a whole number', (value) => {
      if (value === '' || value === null || value === undefined) return false;
      return Number.isInteger(Number(value));
    }),
  
  keySkills: Yup.string()
    .required('Key Skills are required')
    .min(10, 'Please provide at least 10 characters for key skills')
    .max(500, 'Key Skills must not exceed 500 characters'),
  
  resume: Yup.mixed()
    .required('Resume file is required')
    .test('file-type', 'Only PDF and DOCX files are allowed', (value: any) => {
      if (!value || !value[0]) return false;
      const allowedTypes = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword'
      ];
      return allowedTypes.includes(value[0].type);
    })
    .test('file-size', 'File size must be less than or equal to 2MB', (value: any) => {
      if (!value || !value[0]) return false;
      return value[0].size <= 2 * 1024 * 1024; // 2MB in bytes
    })
    .test('file-extension', 'File must have .pdf, .doc, or .docx extension', (value: any) => {
      if (!value || !value[0]) return false;
      const fileName = value[0].name.toLowerCase();
      const allowedExtensions = ['.pdf', '.doc', '.docx'];
      return allowedExtensions.some((ext: string) => fileName.endsWith(ext));
    })
});

export const initialFormData = {
  fullName: '',
  email: '',
  phone: '',
  gender: '' as const,
  dateOfBirth: '',
  qualification: '',
  workExperience: '' as const,
  keySkills: '',
  resume: null,
};
