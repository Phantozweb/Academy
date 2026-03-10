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
    shortDescription: 'A career-defining module designed for optometrists to bridge the gap between clinical excellence and professional leadership.',
    longDescription: 'In an evolving healthcare landscape, the role of the optometrist is expanding far beyond traditional refractions. This comprehensive course explores advanced diagnostics, interdisciplinary collaboration, and the adoption of cutting-edge technologies. Participants will learn how to redefine their clinical value, improve patient outcomes in complex cases, and establish themselves as leaders in the modern eye care ecosystem.',
    category: 'Clinical Care',
    level: 'Advanced',
    duration: '30 Hours',
    instructor: instructors[0],
    image: 'course-optometry',
    objectives: [
      'Master advanced clinical diagnostic protocols beyond routine exams.',
      'Implement interdisciplinary referral pathways for complex ocular pathologies.',
      'Evaluate the impact of AI and digital health on modern optometric practice.',
      'Develop a leadership mindset for clinical and professional growth.'
    ],
    curriculum: [
      { 
        title: 'MODULE 1: THE IDENTITY CRISIS BEHIND THE PHOROPTER', 
        duration: '7 Hours',
        isLocked: false 
      },
      { 
        title: 'MODULE 2: THE VISIBILITY PLAYBOOK FOR OPTOMETRISTS', 
        duration: '8 Hours',
        isLocked: true
      },
      { 
        title: 'MODULE 3: DEPTH THAT CANNOT BE FAKED', 
        duration: '6 Hours',
        isLocked: true
      },
      { 
        title: 'MODULE 4: THE LONG GAME — YOUR OPTOMETRY CAREER BEYOND THE PHOROPTER', 
        duration: '9 Hours',
        isLocked: true
      }
    ],
    isNew: true
  }
];
