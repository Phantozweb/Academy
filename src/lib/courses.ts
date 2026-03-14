export type Instructor = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
};

export type CurriculumItem = {
  title: string;
  duration: string;
  description: string;
  isLocked?: boolean;
};

export type Course = {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  category: 'Diagnostics' | 'Masterclass' | 'Technology' | 'Business';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  instructor: Instructor;
  image: string;
  objectives: string[];
  curriculum: CurriculumItem[];
  totalSlides: number;
  isNew?: boolean;
};

export const instructors: Instructor[] = [
  {
    id: 'instr-1',
    name: 'Dr. Sarah Chen',
    role: 'Ophthalmology Consultant',
    bio: 'Specializing in retinal imaging and complex glaucoma cases with over 15 years of clinical experience.',
    image: 'instructor-1'
  }
];

export const courses: Course[] = [
  {
    id: 'beyond-the-phoropter-redefining-the-role-of-the-modern-optometrist',
    title: 'Beyond the Phoropter: Redefining the Role of the Modern Optometrist',
    shortDescription: 'Professional Identity & Visibility for Optometrists. A masterclass on clinical authority and positioning.',
    longDescription: '“Beyond the Phoropter” is a professional development webinar designed specifically for optometrists and optometry students who feel their role is misunderstood, undervalued, or poorly represented in public perception.\n\nDespite years of rigorous training in ocular health, optics, and clinical diagnosis, many optometrists find their expertise reduced to a simplistic stereotype: “the person who prescribes glasses.”\n\nThis webinar explores the deeper reason behind that perception and provides practical strategies to help optometrists reclaim their professional identity, communicate their expertise clearly, and build stronger credibility in both clinical and public environments.\n\nThrough four focused modules, participants will learn how professional visibility, communication, and positioning shape how the profession is perceived — and how to actively influence that perception.',
    category: 'Masterclass',
    level: 'Advanced',
    duration: '1 Hour',
    instructor: instructors[0],
    image: 'course-optometry',
    totalSlides: 41,
    objectives: [
      'Understand the “Optometrist Identity Gap”: Recognize why public perception of optometry often fails to reflect the true clinical expertise of the profession.',
      'Articulate the Real Scope of Optometry: Confidently explain the diagnostic, clinical, and medical responsibilities of optometrists beyond refraction and spectacles.',
      'Improve Professional Communication: Develop clear and compelling ways to describe their role to patients, colleagues, and the public.',
      'Build Professional Visibility: Learn strategies to position themselves as healthcare professionals rather than technical service providers.',
      'Strengthen Professional Confidence: Replace passive professional identity with intentional professional positioning.',
      'Contribute to the Reputation of the Profession: Understand how individual optometrists collectively shape how the profession is perceived.'
    ],
    curriculum: [
      { 
        title: 'MODULE 1: THE IDENTITY CRISIS BEHIND THE PHOROPTER', 
        duration: '15 Minutes',
        description: 'Analyze the professional identity gap. Understand the public perception problem and learn to reframe your identity beyond the phoropter.',
        isLocked: false 
      },
      { 
        title: 'MODULE 2: THE INVISIBLE PROFESSION PROBLEM', 
        duration: '15 Minutes',
        description: 'Deconstruct why optometry is often invisible. Learn to differentiate your role from opticians and ophthalmologists to control your professional narrative.',
        isLocked: true
      },
      { 
        title: 'MODULE 3: BUILDING PROFESSIONAL AUTHORITY', 
        duration: '15 Minutes',
        description: 'Authority is built, not given. Master the Authority Triangle and learn to turn routine exams into demonstrations of clinical expertise.',
        isLocked: true
      },
      { 
        title: 'MODULE 4: VISIBILITY STRATEGY FOR OPTOMETRISTS', 
        duration: '15 Minutes',
        description: 'Implement a sustainable visibility strategy. Learn personal branding and community positioning without needing to become a "social influencer."',
        isLocked: true
      }
    ],
    isNew: true
  }
];
