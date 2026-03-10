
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
};

export const instructors: Instructor[] = [
  {
    id: 'instr-1',
    name: 'Dr. Sarah Chen',
    role: 'Ophthalmology Consultant',
    bio: 'Specializing in retinal imaging and complex glaucoma cases with over 15 years of clinical experience.',
    image: 'instructor-1'
  },
  {
    id: 'instr-2',
    name: 'Dr. Michael Ross',
    role: 'Chief Optometrist',
    bio: 'Lead researcher in pediatric vision care and advanced contact lens fitting technology.',
    image: 'instructor-2'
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
    ]
  },
  {
    id: 'course-2',
    title: 'Modern Retinal Imaging Techniques',
    shortDescription: 'Learn to utilize OCT-Angiography and ultra-widefield imaging in daily clinical practice.',
    longDescription: 'Explore the revolution in retinal imaging. This course provides a deep dive into non-invasive vascular imaging and how it transforms our understanding of diabetic retinopathy and AMD.',
    category: 'Diagnostics',
    level: 'Intermediate',
    duration: '8 Hours',
    instructor: instructors[0],
    image: 'course-retina',
    objectives: [
      'Master the technical setup for ultra-widefield imaging.',
      'Analyze OCT-A scans for early microvascular changes.',
      'Correlate imaging findings with clinical systemic health markers.',
      'Optimize patient workflow for imaging clinics.'
    ],
    curriculum: [
      { title: 'Fundus Autofluorescence Basics', duration: '1.5 Hours' },
      { title: 'OCT-A: The New Standard?', duration: '2.5 Hours' },
      { title: 'Widefield Case Analysis', duration: '2 Hours' },
      { title: 'Workflow Integration', duration: '2 Hours' }
    ]
  },
  {
    id: 'course-3',
    title: 'Pediatric Vision Screenings',
    shortDescription: 'Essential skills for identifying and treating refractive errors in children and adolescents.',
    longDescription: 'Early detection is key. This course focuses on behavioral optometry, binocular vision disorders, and pediatric communication techniques to ensure accurate screenings.',
    category: 'Clinical Care',
    level: 'Beginner',
    duration: '6 Hours',
    instructor: instructors[1],
    image: 'course-optometry',
    objectives: [
      'Develop child-friendly communication strategies.',
      'Perform accurate objective refraction on toddlers.',
      'Identify signs of amblyopia and strabismus early.',
      'Prescribe effective vision therapy plans.'
    ],
    curriculum: [
      { title: 'Developmental Milestones', duration: '1 Hour' },
      { title: 'Screening Protocols for Schools', duration: '2 Hours' },
      { title: 'Binocular Vision Disorders', duration: '2 Hours' },
      { title: 'Parent Counseling', duration: '1 Hour' }
    ]
  },
  {
    id: 'course-4',
    title: 'Future of Eye Care Technology',
    shortDescription: 'An overview of AI integration, telemedicine, and digital health in the modern eye clinic.',
    longDescription: 'Stay ahead of the curve. Learn how artificial intelligence is being used for automated retinal analysis and how telemedicine is expanding access to specialized care.',
    category: 'Technology',
    level: 'Beginner',
    duration: '4 Hours',
    instructor: instructors[1],
    image: 'course-surgery',
    objectives: [
      'Understand the principles of AI in ophthalmology.',
      'Setup a legal and efficient telemedicine portal.',
      'Evaluate ROI for digital health tools.',
      'Understand data privacy in eye care informatics.'
    ],
    curriculum: [
      { title: 'AI: Hype vs. Reality', duration: '1 Hour' },
      { title: 'Tele-optometry Setup', duration: '1 Hour' },
      { title: 'EHR Optimization', duration: '1 Hour' },
      { title: 'Ethical Considerations', duration: '1 Hour' }
    ]
  }
];
