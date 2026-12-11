export interface PersonalDetailItem {
  label: string;
  value: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution?: string;
  period?: string;
  status?: string;
  fullText: string;
}

export interface FamilyMemberItem {
  relation: string;
  name: string;
  occupation?: string;
}

export interface BiodataProfile {
  intro: {
    heading: string;
    name: string;
    emblemInitials: string;
    ctaLabel: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    subtitle: string;
    description: string;
    defaultPhotoPath: string;
    photoAlt: string;
  };
  personalDetails: PersonalDetailItem[];
  education: EducationItem[];
  familyBackground: FamilyMemberItem[];
  contact: {
    phone: string;
    maskedPhone: string;
    address: string;
    maskedAddress: string;
  };
}

export const BIODATA: BiodataProfile = {
  intro: {
    heading: 'MATRIMONIAL BIODATA',
    name: 'Shruti Kumari Verma',
    emblemInitials: 'SKV',
    ctaLabel: 'Explore Profile',
  },
  hero: {
    eyebrow: 'MATRIMONIAL PROFILE',
    name: 'SHRUTI KUMARI VERMA',
    subtitle: 'Personal & Family Biodata',
    description:
      'A complete introduction to her personal, educational and family background.',
    defaultPhotoPath: '/images/shruti-profile.jpeg',
    photoAlt: 'Portrait photograph of Shruti Kumari Verma',
  },
  personalDetails: [
    { label: 'Name', value: 'Shruti Kumari Verma' },
    { label: 'Date of Birth', value: '02/06/2003' },
    { label: 'Gender', value: 'Female' },
    { label: 'Caste', value: 'Kayastha' },
    { label: 'Mul', value: 'Kothi Pal Mihil Dera' },
    { label: 'Gothram', value: 'Kashyap' },
    { label: 'Nationality', value: 'Indian' },
    { label: 'Religion', value: 'Hindu' },
    { label: 'Height', value: '5 feet 4 inches (5\'4")' },
    { label: 'Complexion', value: 'Fair' },
  ],
  education: [
    {
      id: 'bsc-zoology',
      degree: 'B.Sc. (Zoology Honours)',
      status: '3rd Semester',
      fullText: 'B.Sc. (Zoology Honours), 3rd Semester',
    },
    {
      id: 'anm-training',
      degree: 'A.N.M. Training School, Sadar Hospital, Saharsa',
      period: '2022–2024',
      fullText: 'A.N.M. Training School, Sadar Hospital, Saharsa (2022–2024)',
    },
    {
      id: 'bseb-12th',
      degree: '12th from B.S.E.B.',
      institution: 'S.N.S.R.K.S. College, Saharsa',
      period: '2018–2020',
      fullText: '12th from B.S.E.B. (S.N.S.R.K.S. College, Saharsa) (2018–2020)',
    },
    {
      id: 'bseb-10th',
      degree: '10th from B.S.E.B.',
      institution: 'Girls High School, Saharsa',
      period: '2018',
      fullText: '10th from B.S.E.B. (Girls High School, Saharsa) (2018)',
    },
  ],
  familyBackground: [
    {
      relation: "Father's Name",
      name: 'Shree Jeevan Kumar Verma',
      occupation: 'Private Job, District Registration Office, Madhepura',
    },
    {
      relation: "Mother's Name",
      name: 'Smt. Ruby Verma',
      occupation: 'Housewife',
    },
    {
      relation: "Grandfather's Name",
      name: 'Shree Dinesh Lal Das',
      occupation: 'Retired Clerk in District Registration Office, Madhepura (Govt.)',
    },
    {
      relation: "Grandmother's Name",
      name: 'Smt. Asha Devi',
      occupation: 'Housewife',
    },
    {
      relation: "Uncle's Name",
      name: 'Kaushal Kumar Verma',
      occupation: 'Pathologist in Referral Hospital, Simrahi (Supaul)',
    },
    {
      relation: "Aunt's Name",
      name: 'Smt. Sujata Verma',
      occupation: 'Teacher, Govt. High School, Simrahi (Supaul)',
    },
    {
      relation: 'Siblings',
      name: '3 Sisters, 1 Brother',
    },
  ],
  contact: {
    phone: '9065080482',
    maskedPhone: '••••••0482',
    address: 'Purushottam Pur, Purikh (Saharsa)',
    maskedAddress: '•••••••••• •••, •••••• (Saharsa)',
  },
};
