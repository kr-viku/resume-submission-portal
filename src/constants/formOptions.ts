import { QualificationOption, GenderOption } from '../types/formTypes';

export const qualificationOptions: QualificationOption[] = [
  { value: '', label: 'Select Highest Qualification' },
  { value: 'high-school', label: 'High School' },
  { value: 'diploma', label: 'Diploma' },
  { value: 'bachelor', label: 'Bachelor\'s Degree' },
  { value: 'btech', label: 'B.Tech' },
  { value: 'bca', label: 'BCA' },
  { value: 'bcom', label: 'B.Com' },
  { value: 'bba', label: 'BBA' },
  { value: 'masters', label: 'Master\'s Degree' },
  { value: 'mtech', label: 'M.Tech' },
  { value: 'mca', label: 'MCA' },
  { value: 'mba', label: 'MBA' },
  { value: 'mcom', label: 'M.Com' },
  { value: 'phd', label: 'Ph.D' },
  { value: 'other', label: 'Other' }
];

export const genderOptions: GenderOption[] = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' }
];

export const fileUploadConfig = {
  maxSize: 2 * 1024 * 1024, // 2MB in bytes
  allowedTypes: [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword'
  ],
  allowedExtensions: ['.pdf', '.doc', '.docx']
};
