import { collection, doc, setDoc, serverTimestamp, getDocs, query, limit, where } from 'firebase/firestore';
import { db } from './firebase';

const dummyCourses = [
  {
    title: 'React Fundamentals for Tigrinya Speakers',
    description: 'Learn the basics of React, components, hooks, and state management in Tigrinya.',
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60',
    isPublished: true,
    category: 'Software Engineering',
    whatYouWillLearn: 'React Basics\nFunctional Components\nUseState and UseEffect\nBuilding Responsive UIs',
    skills: 'React, JavaScript, Frontend Development',
    instructorName: 'Asrar Omer',
    instructorBio: 'Senior Frontend Engineer with 10 years of experience.',
    lessons: [
      { title: 'Introduction to React', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', order: 1, isFreePreview: true },
      { title: 'Setting up Environment', videoUrl: 'https://www.w3schools.com/html/movie.mp4', order: 2, isFreePreview: false },
      { title: 'Components and Props', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', order: 3, isFreePreview: false }
    ]
  },
  {
    title: 'Mastering UI/UX Design',
    description: 'A comprehensive guide to designing beautiful user interfaces and great user experiences.',
    imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?w=800&auto=format&fit=crop&q=60',
    isPublished: true,
    category: 'Design',
    whatYouWillLearn: 'Design Principles\nFigma Layouts\nPrototyping\nUser Testing',
    skills: 'UI Design, UX Research, Figma, Product Design',
    instructorName: 'Sarah K.',
    instructorBio: 'Lead Designer at a Fortune 500 company.',
    lessons: [
      { title: 'Understanding UX', videoUrl: 'https://www.w3schools.com/html/movie.mp4', order: 1, isFreePreview: true },
      { title: 'Getting Started with Figma', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', order: 2, isFreePreview: false }
    ]
  },
  {
    title: 'Ethical Hacking & Cybersecurity',
    description: 'Protect systems and learn the mindset of a hacker to build secure applications.',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=60',
    isPublished: true,
    category: 'Cybersecurity',
    whatYouWillLearn: 'Network Security\nWeb Penetration Testing\nCryptography\nSecurity Standards',
    skills: 'Cybersecurity, Ethical Hacking, Linux, Network Security',
    instructorName: 'Hacker X',
    instructorBio: 'White hat hacker and security researcher.',
    lessons: [
      { title: 'Security Mindset', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', order: 1, isFreePreview: true }
    ]
  },
  {
    title: 'AI for Business Leaders',
    description: 'Understand how artificial intelligence is transforming industries and how to leverage it for your business.',
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=60',
    isPublished: true,
    category: 'Business',
    whatYouWillLearn: 'AI Basics\nStrategic Implementation\nEthics in AI\nData-Driven Decision Making',
    skills: 'Artificial Intelligence, Business Strategy, Innovation',
    instructorName: 'Dr. Michael S.',
    instructorBio: 'Ph.D. in Computer Science with focus on Enterprise AI.',
    lessons: [
      { title: 'Future of Business', videoUrl: 'https://www.w3schools.com/html/movie.mp4', order: 1, isFreePreview: true }
    ]
  },
  {
    title: 'Digital Marketing Mastery',
    description: 'Learn SEO, SEM, Social Media Marketing, and Analytics to grow any brand online.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60',
    isPublished: true,
    category: 'Marketing',
    whatYouWillLearn: 'SEO Strategies\nContent Marketing\nPaid Ad Campaigns\nConversion Optimization',
    skills: 'Marketing, SEO, Google Ads, Analytics',
    instructorName: 'Elena V.',
    instructorBio: 'Top-rated Marketing Consultant with 15 years experience.',
    lessons: [
      { title: 'The Modern Funnel', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', order: 1, isFreePreview: true }
    ]
  }
];

const dummyLiveClasses = [
  {
    title: 'Live Q&A: Career in Tech',
    description: 'Join us for a live session on how to land your first job in tech as a Tigrinya speaker.',
    date: new Date(Date.now() + 86400000 * 2), // 2 days from now
    price: 9.99,
    instructor: 'Asrar Omer',
    isPublished: true,
    zoomLink: 'https://zoom.us/j/dummy-link-1'
  },
  {
    title: 'Tigrinya Language Mastery',
    description: 'Live interactive class for beginners to start speaking Tigrinya from day one.',
    date: new Date(Date.now() + 86400000 * 5), // 5 days from now
    price: 15.00,
    instructor: 'Luwam T.',
    isPublished: true,
    zoomLink: 'https://zoom.us/j/dummy-link-2'
  }
];

export async function seedDummyData() {
  const coursesRef = collection(db, 'courses');
  const liveRef = collection(db, 'liveClasses');

  let addedCount = 0;

  try {
    // Add Courses (only if title doesn't exist)
    for (const data of dummyCourses) {
      const q = query(coursesRef, where('title', '==', data.title), limit(1));
      const snap = await getDocs(q);
      
      if (snap.empty) {
        const { lessons, ...courseInfo } = data;
        const ref = doc(coursesRef);
        await setDoc(ref, {
          ...courseInfo,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });

        const lessonsRef = collection(db, 'courses', ref.id, 'lessons');
        for (const lesson of lessons) {
          await setDoc(doc(lessonsRef), {
            ...lesson,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
        }
        addedCount++;
      }
    }

    // Add Live Classes
    for (const liveData of dummyLiveClasses) {
      const q = query(liveRef, where('title', '==', liveData.title), limit(1));
      const snap = await getDocs(q);

      if (snap.empty) {
        const { zoomLink, ...publicInfo } = liveData;
        const liveDocRef = doc(liveRef);
        await setDoc(liveDocRef, {
          ...publicInfo,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });

        await setDoc(doc(db, 'liveClasses', liveDocRef.id, 'private', 'info'), {
          zoomLink
        });
        addedCount++;
      }
    }

    return addedCount > 0 
      ? `Successfully added ${addedCount} new items!` 
      : 'No new data needed. All items already exist.';
  } catch (error) {
    console.error('Error seeding data:', error);
    throw error;
  }
}
