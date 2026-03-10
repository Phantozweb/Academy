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
  category: 'Diagnostics' | 'Clinical Care' | 'Technology' | 'Business';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  instructor: Instructor;
  image: string;
  objectives: string[];
  curriculum: CurriculumItem[];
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
    id: 'course-1',
    title: 'Beyond the Phoropter: Redefining the Role of the Modern Optometrist',
    shortDescription: 'Professional Identity & Visibility for Optometrists. A masterclass on clinical authority and positioning.',
    longDescription: 'Clinical expertise is only half the battle. This masterclass is designed to bridge the gap between your advanced clinical training and the professional recognition you deserve. Learn to command authority, solve the "invisible profession" problem, and build a career that extends far beyond the exam room.',
    category: 'Clinical Care',
    level: 'Advanced',
    duration: '1 Hour',
    instructor: instructors[0],
    image: 'course-optometry',
    objectives: [
      'Master the "Wedding Conversation" to clearly articulate your professional value.',
      'Bridge the gap between clinical training and public professional recognition.',
      'Implement the Authority Triangle: Knowledge, Communication, and Presence.',
      'Develop a visibility strategy that positions you as the primary eye expert.'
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
