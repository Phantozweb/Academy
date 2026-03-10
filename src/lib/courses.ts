export type Instructor = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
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
  curriculum: { title: string; duration: string; isLocked?: boolean }[];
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
    longDescription: 'Clinical skill alone does not earn respect. Visibility, communication, and positioning decide who gets recognized. This masterclass attacks the real problem in optometry culture: the gap between your training and your recognition. You are not your job title. Learn how to build professional authority and solve the "invisible profession" problem.',
    category: 'Clinical Care',
    level: 'Advanced',
    duration: '1 Hour',
    instructor: instructors[0],
    image: 'course-optometry',
    objectives: [
      'Break the "Wedding Conversation" barrier and redefine your professional identity.',
      'Bridge the gap between your advanced clinical training and public recognition.',
      'Construct a "Professional Authority Triangle" to command patient trust.',
      'Implement a visibility strategy that positions you as the primary eye expert.'
    ],
    curriculum: [
      { 
        title: 'MODULE 1: THE IDENTITY CRISIS BEHIND THE PHOROPTER', 
        duration: '15 Minutes',
        isLocked: false 
      },
      { 
        title: 'MODULE 2: THE INVISIBLE PROFESSION PROBLEM', 
        duration: '15 Minutes',
        isLocked: true
      },
      { 
        title: 'MODULE 3: BUILDING PROFESSIONAL AUTHORITY', 
        duration: '15 Minutes',
        isLocked: true
      },
      { 
        title: 'MODULE 4: VISIBILITY STRATEGY FOR OPTOMETRISTS', 
        duration: '15 Minutes',
        isLocked: true
      }
    ],
    isNew: true
  }
];
