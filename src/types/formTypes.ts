export interface FormData {
  fullName: string;
  email: string;
  phone: string;
  gender: 'male' | 'female' | 'other' | '';
  dateOfBirth: string;
  qualification: string;
  workExperience: number | '';
  keySkills: string;
  resume: FileList | null;
}

export interface FormErrors {
  [key: string]: string | undefined;
}

export type QualificationOption = {
  value: string;
  label: string;
};

export type GenderOption = {
  value: 'male' | 'female' | 'other';
  label: string;
};
