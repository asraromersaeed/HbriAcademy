
export interface Course {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  isPublished: boolean;
  whatYouWillLearn?: string;
  skills?: string;
  instructorName?: string;
  instructorBio?: string;
}

export interface LiveClass {
  id: string;
  title: string;
  description: string;
  date: any;
  price: number;
  instructor: string;
  isPublished: boolean;
  zoomLink?: string;
}

export const DUMMY_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'React Fundamentals for Tigrinya Speakers',
    description: 'Learn the basics of React, components, hooks, and state management in Tigrinya.',
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60',
    isPublished: true,
    category: 'Software Engineering',
    whatYouWillLearn: 'React Basics\nFunctional Components\nUseState and UseEffect\nBuilding Responsive UIs',
    skills: 'React, JavaScript, Frontend Development',
    instructorName: 'Asrar Omer',
    instructorBio: 'Senior Frontend Engineer with 10 years of experience.',
  },
  {
    id: 'course-2',
    title: 'Mastering UI/UX Design',
    description: 'A comprehensive guide to designing beautiful user interfaces and great user experiences.',
    imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?w=800&auto=format&fit=crop&q=60',
    isPublished: true,
    category: 'Design',
    whatYouWillLearn: 'Design Principles\nFigma Layouts\nPrototyping\nUser Testing',
    skills: 'UI Design, UX Research, Figma, Product Design',
    instructorName: 'Sarah K.',
    instructorBio: 'Lead Designer at a Fortune 500 company.',
  },
  {
    id: 'course-3',
    title: 'Ethical Hacking & Cybersecurity',
    description: 'Protect systems and learn the mindset of a hacker to build secure applications.',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=60',
    isPublished: true,
    category: 'Cybersecurity',
    whatYouWillLearn: 'Network Security\nWeb Penetration Testing\nCryptography\nSecurity Standards',
    skills: 'Cybersecurity, Ethical Hacking, Linux, Network Security',
    instructorName: 'Hacker X',
    instructorBio: 'White hat hacker and security researcher.',
  },
  {
    id: 'course-4',
    title: 'AI for Business Leaders',
    description: 'Understand how artificial intelligence is transforming industries and how to leverage it for your business.',
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=60',
    isPublished: true,
    category: 'Business',
    whatYouWillLearn: 'AI Basics\nStrategic Implementation\nEthics in AI\nData-Driven Decision Making',
    skills: 'Artificial Intelligence, Business Strategy, Innovation',
    instructorName: 'Dr. Michael S.',
    instructorBio: 'Ph.D. in Computer Science with focus on Enterprise AI.',
  },
  {
    id: 'course-5',
    title: 'Digital Marketing Mastery',
    description: 'Learn SEO, SEM, Social Media Marketing, and Analytics to grow any brand online.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60',
    isPublished: true,
    category: 'Marketing',
    whatYouWillLearn: 'SEO Strategies\nContent Marketing\nPaid Ad Campaigns\nConversion Optimization',
    skills: 'Marketing, SEO, Google Ads, Analytics',
    instructorName: 'Elena V.',
    instructorBio: 'Top-rated Marketing Consultant with 15 years experience.',
  }
];

export const DUMMY_LIVE_CLASSES: LiveClass[] = [
  {
    id: 'live-1',
    title: 'Live Q&A: Career in Tech',
    description: 'Join us for a live session on how to land your first job in tech as a Tigrinya speaker.',
    date: new Date(Date.now() + 86400000 * 2),
    price: 9.99,
    instructor: 'Asrar Omer',
    isPublished: true,
    zoomLink: 'https://zoom.us/j/dummy-link-1'
  },
  {
    id: 'live-2',
    title: 'Tigrinya Language Mastery',
    description: 'Live interactive class for beginners to start speaking Tigrinya from day one.',
    date: new Date(Date.now() + 86400000 * 5),
    price: 15.00,
    instructor: 'Luwam T.',
    isPublished: true,
    zoomLink: 'https://zoom.us/j/dummy-link-2'
  }
];

export const DUMMY_LESSONS = [
  // Course 1 lessons
  { id: 'l1', courseId: 'course-1', title: 'Introduction to React', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', order: 1, isFreePreview: true },
  { id: 'l2', courseId: 'course-1', title: 'Setting up Environment', videoUrl: 'https://www.w3schools.com/html/movie.mp4', order: 2, isFreePreview: false },
  { id: 'l3', courseId: 'course-1', title: 'Components and Props', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', order: 3, isFreePreview: false },
  { id: 'l4', courseId: 'course-1', title: 'Hooks: useState', videoUrl: 'https://www.w3schools.com/html/movie.mp4', order: 4, isFreePreview: false },
  { id: 'l5', courseId: 'course-1', title: 'Hooks: useEffect', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', order: 5, isFreePreview: false },
  
  // Course 2 lessons
  { id: 'l2-1', courseId: 'course-2', title: 'Design Principles', videoUrl: 'https://www.w3schools.com/html/movie.mp4', order: 1, isFreePreview: true },
  { id: 'l2-2', courseId: 'course-2', title: 'Color Theory', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', order: 2, isFreePreview: false },
  
  // Course 3 lessons
  { id: 'l3-1', courseId: 'course-3', title: 'Networking Basics', videoUrl: 'https://www.w3schools.com/html/movie.mp4', order: 1, isFreePreview: true },
  { id: 'l3-2', courseId: 'course-3', title: 'Introduction to Linux', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', order: 2, isFreePreview: false }
];

export const DUMMY_PROFILE = {
  email: 'Asraromer2018hacker@gmail.com',
  displayName: 'Asrar Omer',
  role: 'admin',
  subscriptionStatus: 'active',
  subscriptionType: 'lifetime',
  createdAt: new Date()
};

export const DUMMY_ENROLLMENTS = [
  {
    id: 'enr-1',
    classId: 'live-1',
    status: 'active',
    classDetails: DUMMY_LIVE_CLASSES[0],
    zoomLink: 'https://zoom.us/j/dummy-link-1'
  },
  {
    id: 'enr-2',
    classId: 'live-2',
    status: 'pending',
    classDetails: DUMMY_LIVE_CLASSES[1],
  }
];
