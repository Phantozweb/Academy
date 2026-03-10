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
  curriculum: { title: string; duration: string }[];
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
    title: 'Advanced Glaucoma Management',
    shortDescription: 'Master the latest diagnostic tools and treatment protocols for early-stage glaucoma detection.',
    longDescription: 'This comprehensive course covers everything from basic tonometry to advanced visual field analysis and surgical intervention strategies. Participants will gain hands-on insights into managing high-risk patients and utilizing the latest laser treatment protocols.',
    category: 'Clinical Care',
    level: 'Advanced',
    duration: '12 Hours',
    instructor: instructors[0],
    image: 'course-glaucoma',
    objectives: [
      'Interpret complex visual field reports with precision.',
      'Differentiate between various types of narrow-angle glaucoma.',
      'Evaluate surgical vs. non-surgical intervention paths.',
      'Implement patient monitoring protocols for progressive cases.'
    ],
    curriculum: [
      { title: 'Intro to High-Definition OCT', duration: '2 Hours' },
      { title: 'Visual Field Interpretation', duration: '3 Hours' },
      { title: 'Pharmacology of Modern Eye Drops', duration: '3 Hours' },
      { title: 'Case Studies: Refractory Cases', duration: '4 Hours' }
    ],
    isNew: true
  }
];
