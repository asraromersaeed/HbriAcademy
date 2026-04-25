import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { doc, getDoc, collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';
import { Lock, PlayCircle, BookOpen, PanelRight } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  videoUrl: string;
  order: number;
  isFreePreview: boolean;
}

interface Course {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  category: string;
  whatYouWillLearn?: string;
  skills?: string;
  instructorName?: string;
  instructorBio?: string;
}

export default function CourseView() {
  const { courseId } = useParams();
  const { profile } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const hasAccess = profile?.subscriptionStatus === 'active' || profile?.role === 'admin';

  useEffect(() => {
    if (!courseId) return;

    const fetchCourse = async () => {
      try {
        const courseRef = doc(db, 'courses', courseId);
        const courseSnap = await getDoc(courseRef);
        
        if (courseSnap.exists()) {
          setCourse({ id: courseSnap.id, ...courseSnap.data() } as Course);
          
          // Subscribe to lessons
          const lessonsRef = collection(db, 'courses', courseId, 'lessons');
          const q = query(lessonsRef, orderBy('order', 'asc'));
          
          const unsubscribeLessons = onSnapshot(q, (snap) => {
            const lessonsData = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lesson));
            setLessons(lessonsData);
            if (lessonsData.length > 0 && !activeLesson) {
              setActiveLesson(lessonsData[0]);
            }
            setLoading(false);
          }, (err) => {
            handleFirestoreError(err, OperationType.LIST, `courses/${courseId}/lessons`);
            setLoading(false);
          });

          return () => unsubscribeLessons();
        } else {
          setLoading(false);
        }
      } catch (err: any) {
        handleFirestoreError(err, OperationType.GET, `courses/${courseId}`);
        setLoading(false);
      }
    };

    fetchCourse();
  }, [courseId]);

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-brand-gold border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 dark:text-gray-400 font-medium animate-pulse">Loading course content...</p>
      </div>
    </div>
  );
  
  if (!course) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center p-8 modern-card">
        <p className="text-red-500 font-bold text-xl mb-4">Course Not Found</p>
        <Link to="/courses" className="modern-btn-primary py-2 px-6">Back to Courses</Link>
      </div>
    </div>
  );

  const canWatchActive = activeLesson?.isFreePreview || hasAccess;

  return (
    <div className="bg-gray-50 dark:bg-[#0A0A0A] min-h-[calc(100vh-80px)] transition-colors duration-300">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 transition-all duration-500 ease-in-out">
          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center mb-6">
              <nav className="flex items-center gap-2 text-sm font-medium">
                <Link to="/courses" className="text-gray-500 hover:text-brand-gold transition-colors">Courses</Link>
                <span className="text-gray-300">/</span>
                <span className="text-brand-dark dark:text-white truncate max-w-[200px]">{course.title}</span>
              </nav>
              {!isSidebarOpen && (
                <button 
                  onClick={() => setIsSidebarOpen(true)}
                  className="hidden lg:flex items-center gap-2 text-brand-gold hover:text-brand-gold-dark font-bold text-sm bg-white dark:bg-white/5 px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 transition-all hover:shadow-lg translate-y-1 animate-in fade-in slide-in-from-right-4"
                >
                  <PanelRight className="w-5 h-5" /> Show Curriculum
                </button>
              )}
            </div>

            <div className="bg-black dark:bg-black/50 border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden aspect-video shadow-2xl flex flex-col items-center justify-center relative ring-1 ring-black/5 dark:ring-white/5 group">
              {activeLesson ? (
                canWatchActive ? (
                  <video 
                    key={activeLesson.id} 
                    src={activeLesson.videoUrl} 
                    controls 
                    autoPlay
                    className="w-full h-full object-contain"
                    poster="https://images.unsplash.com/photo-1610484826967-09c5720778c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  />
                ) : (
                  <div className="text-center p-8 text-white relative z-10">
                    <div className="w-20 h-20 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Lock className="w-8 h-8 text-brand-gold" />
                    </div>
                    <h3 className="text-3xl font-display font-bold mb-3 text-white">Subscription Required</h3>
                    <p className="text-gray-300 mb-8 max-w-sm mx-auto">This lesson is part of our premium catalog. Subscribe to unlock all videos.</p>
                    <Link to="/pricing" className="inline-block modern-btn-gold px-8 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                      View Pricing Plans
                    </Link>
                  </div>
                )
              ) : (
                <div className="text-gray-500">No lessons available yet.</div>
              )}
            </div>
            
            <div className="mt-8 bg-white dark:bg-white/5 backdrop-blur-sm border border-gray-200 dark:border-white/10 rounded-2xl p-8 transition-colors">
              <div className="flex justify-between items-start mb-4 gap-4">
                <h1 className="text-3xl font-display font-bold text-brand-dark dark:text-white">{activeLesson?.title || course.title}</h1>
              </div>
              
              <div className="flex border-b border-gray-100 dark:border-white/10 mb-6 space-x-8">
                 <button className="text-brand-gold font-bold border-b-2 border-brand-gold pb-4 text-sm tracking-wide">Overview</button>
                 <button className="text-gray-400 hover:text-brand-dark dark:hover:text-white font-medium pb-4 text-sm tracking-wide transition-colors">Discussions</button>
                 <button className="text-gray-400 hover:text-brand-dark dark:hover:text-white font-medium pb-4 text-sm tracking-wide transition-colors">Resources</button>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg max-w-4xl mb-12">{course.description}</p>
              
              <div className="grid md:grid-cols-2 gap-12 border-t border-gray-100 dark:border-white/10 pt-8 mt-8">
                 <div>
                    <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-6">What you'll learn</h3>
                    <div className="space-y-3 font-medium">
                      {course.whatYouWillLearn ? course.whatYouWillLearn.split('\n').map((item: string, i: number) => (
                        <div key={i} className="flex gap-3 text-gray-600 dark:text-gray-300 items-start">
                          <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                          <span>{item}</span>
                        </div>
                      )) : (
                        <p className="text-gray-400 italic">No learning objectives specified yet.</p>
                      )}
                    </div>
                 </div>

                 <div className="space-y-10">
                    <div>
                      <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-4">Skills you'll gain</h3>
                      <div className="flex flex-wrap gap-2">
                         {course.skills ? course.skills.split(',').map((skill: string, i: number) => (
                           <span key={i} className="bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200 px-4 py-2 rounded-full text-sm font-medium border border-gray-200 dark:border-white/5">{skill.trim()}</span>
                         )) : (
                           <p className="text-gray-400 italic">No skills specified yet.</p>
                         )}
                      </div>
                    </div>
                    
                    {course.instructorName && (
                      <div>
                        <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-4">Instructor</h3>
                        <div className="flex items-center gap-4 bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-gray-200 dark:border-white/5">
                          <div className="w-16 h-16 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold text-2xl font-bold">
                             {course.instructorName.charAt(0)}
                          </div>
                          <div>
                             <h4 className="font-bold text-lg text-brand-dark dark:text-white font-display mb-1">{course.instructorName}</h4>
                             {course.instructorBio && <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs">{course.instructorBio}</p>}
                          </div>
                        </div>
                      </div>
                    )}
                 </div>
              </div>
            </div>
          </div>

          {/* Playlist Sidebar */}
          <aside 
            className={`transition-all duration-500 ease-in-out shrink-0 lg:sticky lg:top-8 self-start ${isSidebarOpen ? 'w-full lg:w-[400px] xl:w-[450px] opacity-100 translate-x-0' : 'w-0 opacity-0 translate-x-full overflow-hidden invisible lg:block'}`}
          >
            <div className="bg-white dark:bg-white/5 backdrop-blur-md rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-2xl flex flex-col max-h-[calc(100vh-100px)] transition-colors">
              <div className="p-6 border-b border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/5 flex items-center justify-between group transition-colors">
                <h3 className="font-display font-bold text-lg text-brand-dark dark:text-white flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-brand-gold" /> Course Contents
                </h3>
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-2 text-gray-400 hover:text-brand-dark dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-all hidden lg:block"
                  title="Collapse Sidebar"
                >
                  <PanelRight className="w-5 h-5" />
                </button>
              </div>
              
              <div className={`flex flex-col divide-y divide-gray-100 dark:divide-white/5 overflow-y-auto custom-scrollbar flex-1 pb-4`}>
                {lessons.map((lesson, idx) => {
                  const isActive = activeLesson?.id === lesson.id;
                  
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => setActiveLesson(lesson)}
                      className={`flex flex-col text-left p-5 transition-all ${isActive ? 'bg-brand-gold/10 border-l-4 border-brand-gold' : 'border-l-4 border-transparent hover:bg-gray-50 dark:hover:bg-white/5'}`}
                    >
                      <div className="flex items-start gap-4">
                        <span className={`text-sm font-display font-bold mt-0.5 ${isActive ? 'text-brand-gold' : 'text-gray-400 dark:text-gray-500'}`}>{String(idx + 1).padStart(2, '0')}</span>
                        <div className="flex-1">
                          <h4 className={`font-medium mb-2 ${isActive ? 'text-brand-dark dark:text-white' : 'text-gray-600 dark:text-gray-300'}`}>
                            {lesson.title}
                          </h4>
                          <div className="flex items-center gap-2">
                            {lesson.isFreePreview ? (
                               <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-green-500/20 text-green-600 dark:text-green-400 rounded-full border border-green-500/20">Preview</span>
                            ) : !hasAccess ? (
                               <span className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 font-medium"><Lock className="w-3 h-3"/> Locked</span>
                            ) : (
                               <span className="flex items-center gap-1.5 text-xs text-brand-gold font-medium"><PlayCircle className="w-3 h-3"/> Included</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
                {lessons.length === 0 && (
                  <div className="p-8 text-gray-500 justify-center flex">No lessons found.</div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
