import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { BookOpen } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';

interface Course {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  category: string;
  isPublished: boolean;
  instructorName?: string;
}

const CATEGORIES = ['All', 'Software Engineering', 'Design', 'Cybersecurity', 'Business', 'Marketing'];

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'courses'),
      where('isPublished', '==', true),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
      setCourses(data);
      setLoading(false);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, 'courses');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredCourses(courses);
    } else {
      setFilteredCourses(courses.filter(c => (c.category || '').toLowerCase() === activeCategory.toLowerCase()));
    }
  }, [activeCategory, courses]);

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-brand-gold border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 dark:text-gray-400 font-medium animate-pulse">Loading courses...</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-brand-dark dark:text-white mb-4">Recorded Courses</h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">Master new topics at your own pace with our premium video library.</p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
              activeCategory === cat 
                ? 'bg-brand-gold text-brand-dark shadow-lg shadow-brand-gold/20 scale-105' 
                : 'bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      
      {filteredCourses.length === 0 ? (
        <div className="text-center py-24 bg-white dark:bg-brand-dark-light rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
          <BookOpen className="w-16 h-16 mx-auto text-brand-gold mb-6 opacity-30" />
          <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-2">No courses found</h3>
          <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">Try choosing a different category or check back later.</p>
          {activeCategory !== 'All' && (
            <button 
              onClick={() => setActiveCategory('All')}
              className="mt-6 text-brand-gold-dark dark:text-brand-gold font-bold hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredCourses.map(course => (
            <Link key={course.id} to={`/courses/${course.id}`} className="flex flex-col group h-full">
               <div className="bg-white dark:bg-brand-dark-light rounded-2xl overflow-hidden border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                 <div className="aspect-[4/3] w-full overflow-hidden relative">
                   {course.imageUrl ? (
                     <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                   ) : (
                     <div className="w-full h-full bg-brand-dark flex items-center justify-center">
                       <BookOpen className="w-8 h-8 text-brand-gold opacity-50" />
                     </div>
                   )}
                   <div className="absolute top-3 left-3">
                     <span className="bg-white/90 dark:bg-brand-dark/90 backdrop-blur-md text-brand-dark dark:text-white px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-wider shadow-sm">
                       {course.category || 'Course'}
                     </span>
                   </div>
                 </div>
                 
                 <div className="p-5 flex-1 flex flex-col">
                   <h2 className="text-lg font-display font-bold text-brand-dark dark:text-white mb-2 group-hover:text-brand-gold-dark transition-colors leading-tight line-clamp-2">
                     {course.title}
                   </h2>
                   <p className="text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 flex-1 text-xs leading-relaxed">
                     {course.description}
                   </p>
                   
                   <div className="pt-4 border-t border-gray-50 dark:border-white/5 flex items-center justify-between mt-auto">
                     <span className="text-brand-gold-dark dark:text-brand-gold font-bold text-[11px] uppercase tracking-wider flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                       View Details
                       <span>&rarr;</span>
                     </span>
                   </div>
                 </div>
               </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
