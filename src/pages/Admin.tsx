import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { db } from '../lib/firebase';
import { 
  collection, 
  query, 
  onSnapshot, 
  orderBy, 
  doc, 
  setDoc, 
  addDoc, 
  serverTimestamp, 
  updateDoc, 
  deleteDoc,
  getDoc
} from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';
import { BookOpen, Database, Plus, ChevronLeft, Layout, ListChecks, Info, Settings, Trash2, Calendar, User, Video } from 'lucide-react';
import { seedDummyData } from '../lib/seed';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'payments' | 'courses' | 'live'>('payments');
  const [seeding, setSeeding] = useState(false);

  const handleSeed = async () => {
    if (!confirm('This will populate dummy data if it doesn\'t exist. Continue?')) return;
    setSeeding(true);
    try {
      const msg = await seedDummyData();
      alert(msg);
    } catch (err) {
      alert('Seeding failed: ' + err);
    } finally {
      setSeeding(false);
    }
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6 bg-white dark:bg-brand-dark-light p-8 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm">
        <div>
          <h1 className="text-4xl font-display font-bold text-brand-dark dark:text-white mb-2">Instructor Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage your academy's content, students, and sessions.</p>
        </div>
        <button 
          onClick={handleSeed}
          data-seed-btn
          disabled={seeding}
          className="flex items-center gap-3 px-8 py-4 bg-brand-gold text-brand-dark font-bold rounded-xl shadow-lg hover:bg-brand-gold-dark hover:-translate-y-0.5 transition-all disabled:opacity-50 active:translate-y-0"
        >
          <Database className="w-5 h-5 flex-shrink-0" />
          <div className="text-left">
            <div className="text-xs uppercase tracking-widest opacity-70">Control Panel</div>
            <div className="text-lg leading-tight">{seeding ? 'Seeding...' : 'Seed Sample Data'}</div>
          </div>
        </button>
      </div>
      <div className="flex border-b border-gray-200 dark:border-white/10 mb-8">
        <button className={`py-4 px-6 font-medium text-sm focus:outline-none transition-colors ${activeTab === 'payments' ? 'border-b-2 border-brand-gold text-brand-gold-dark' : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'}`} onClick={() => setActiveTab('payments')}>Payments & Enrollments</button>
        <button className={`py-4 px-6 font-medium text-sm focus:outline-none transition-colors ${activeTab === 'courses' ? 'border-b-2 border-brand-gold text-brand-gold-dark' : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'}`} onClick={() => setActiveTab('courses')}>Recorded Courses</button>
        <button className={`py-4 px-6 font-medium text-sm focus:outline-none transition-colors ${activeTab === 'live' ? 'border-b-2 border-brand-gold text-brand-gold-dark' : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'}`} onClick={() => setActiveTab('live')}>Live Classes</button>
      </div>

      {activeTab === 'payments' && <AdminPayments />}
      {activeTab === 'courses' && <AdminCourses />}
      {activeTab === 'live' && <AdminLive />}
    </div>
  );
}

function AdminPayments() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'enrollments'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snap) => {
      setPayments(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, 'enrollments');
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  async function handleApprove(p: any) {
    try {
      await updateDoc(doc(db, 'enrollments', p.id), {
        status: 'active',
        updatedAt: serverTimestamp()
      });
      alert('Access approved for ' + p.userId);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `enrollments/${p.id}`);
    }
  }

  async function handleDeleteEnrollment(id: string) {
    if (!confirm('Are you sure you want to delete this enrollment?')) return;
    try {
      await deleteDoc(doc(db, 'enrollments', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `enrollments/${id}`);
    }
  }

  return (
    <div>
       <h2 className="text-xl font-bold mb-4 dark:text-white text-brand-dark font-display">Manage Access</h2>
       {loading && <p className="dark:text-gray-400">Loading enrollment data...</p>}
       {!loading && payments.length === 0 && <p className="dark:text-gray-400">No enrollments found.</p>}
       <div className="space-y-4">
         {payments.map(p => (
           <div key={p.id} className="border p-6 rounded-2xl border-gray-100 dark:border-white/10 bg-white dark:bg-brand-dark-light shadow-sm flex flex-col sm:flex-row justify-between sm:items-center gap-4 transition-all hover:shadow-md">
             <div>
               <div className="flex items-center gap-3 mb-2">
                 <p className="font-bold text-brand-dark dark:text-white">{p.className || 'Subscription'}</p>
                 <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider ${p.status === 'active' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-brand-gold-light text-brand-gold-dark'}`}>
                   {p.status.toUpperCase()}
                 </span>
               </div>
               <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">User ID: <span className="font-mono">{p.userId}</span></p>
               <p className="text-xs text-gray-500 dark:text-gray-400">{format(p.createdAt?.toDate ? p.createdAt.toDate() : new Date(), 'PP pp')}</p>
             </div>
             <div className="flex gap-2">
               {p.status === 'pending' && (
                 <button onClick={() => handleApprove(p)} className="bg-brand-gold hover:bg-brand-gold-dark text-brand-dark px-4 py-2 rounded-xl font-bold text-sm transition-colors shadow-sm">Approve</button>
               )}
               <button onClick={() => handleDeleteEnrollment(p.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors">
                 <Trash2 className="w-4 h-4" />
               </button>
             </div>
           </div>
         ))}
       </div>
    </div>
  );
}

function AdminCourses() {
  const [courses, setCourses] = useState<any[]>([]);
  const [view, setView] = useState<'list' | 'edit'>('list');
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);

  // 'list' view state
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  // 'edit' view state
  const [activeTab, setActiveTab] = useState<'info' | 'curriculum'>('info');
  const [courseData, setCourseData] = useState<any>(null);
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState('');
  const [img, setImg] = useState('');
  const [whatYouWillLearn, setWhatYouWillLearn] = useState('');
  const [skills, setSkills] = useState('');
  const [instructorName, setInstructorName] = useState('');
  const [instructorBio, setInstructorBio] = useState('');
  const [isPublished, setIsPublished] = useState(false);

  // lessons state
  const [lessons, setLessons] = useState<any[]>([]);
  const [isAddingLesson, setIsAddingLesson] = useState(false);
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonVideo, setLessonVideo] = useState('');
  const [lessonPreview, setLessonPreview] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'courses'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snap) => {
      setCourses(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (activeCourseId && view === 'edit') {
      const unsubscribe = onSnapshot(doc(db, 'courses', activeCourseId), (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setCourseData({ id: snap.id, ...data });
          setDesc(data.description || '');
          setCategory(data.category || '');
          setImg(data.imageUrl || '');
          setWhatYouWillLearn(data.whatYouWillLearn || '');
          setSkills(data.skills || '');
          setInstructorName(data.instructorName || '');
          setInstructorBio(data.instructorBio || '');
          setIsPublished(data.isPublished || false);
        }
      });
      
      const lessonsQ = query(collection(db, 'courses', activeCourseId, 'lessons'), orderBy('order', 'asc'));
      const unsubscribeLessons = onSnapshot(lessonsQ, (snap) => {
        setLessons(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });
      
      return () => {
        unsubscribe();
        unsubscribeLessons();
      };
    }
  }, [activeCourseId, view]);

  async function handleCreateCourse(e: any) {
    e.preventDefault();
    try {
      const ref = await addDoc(collection(db, 'courses'), {
        title: newTitle,
        isPublished: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setIsCreating(false);
      setNewTitle('');
      openCourse(ref.id);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'courses');
    }
  }

  async function handleUpdateInfo(e: any) {
    e.preventDefault();
    if (!activeCourseId) return;
    try {
      await updateDoc(doc(db, 'courses', activeCourseId), {
        description: desc,
        category,
        imageUrl: img,
        whatYouWillLearn,
        skills,
        instructorName,
        instructorBio,
        isPublished: true, // Auto publish on save for now
        updatedAt: serverTimestamp()
      });
      alert('Course info updated and published!');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `courses/${activeCourseId}`);
    }
  }

  async function handleAddLesson(e: any) {
    e.preventDefault();
    if (!activeCourseId) return;
    try {
      await addDoc(collection(db, 'courses', activeCourseId, 'lessons'), {
        title: lessonTitle,
        videoUrl: lessonVideo,
        isFreePreview: lessonPreview,
        order: lessons.length + 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setIsAddingLesson(false);
      setLessonTitle('');
      setLessonVideo('');
      setLessonPreview(false);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `courses/${activeCourseId}/lessons`);
    }
  }

  async function handleDeleteCourse(e: React.MouseEvent, id: string) {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this course and all its lessons?')) return;
    try {
      await deleteDoc(doc(db, 'courses', id));
      if (activeCourseId === id) setView('list');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `courses/${id}`);
    }
  }

  async function handleDeleteLesson(lessonId: string) {
    if (!activeCourseId) return;
    if (!confirm('Delete this lesson?')) return;
    try {
      await deleteDoc(doc(db, 'courses', activeCourseId, 'lessons', lessonId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `courses/${activeCourseId}/lessons/${lessonId}`);
    }
  }

  function openCourse(id: string) {
    setActiveCourseId(id);
    setView('edit');
    setActiveTab('info');
  }

  if (view === 'list') {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-display font-bold text-brand-dark dark:text-white">My Courses</h2>
          <button onClick={() => setIsCreating(true)} className="modern-btn-primary flex items-center gap-2 py-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Create Course
          </button>
        </div>

        {isCreating && (
          <div className="bg-white dark:bg-brand-dark-light p-6 rounded-xl border border-brand-gold shadow-md">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Start a new course</h3>
            <form onSubmit={handleCreateCourse} className="flex gap-4">
              <input 
                autoFocus
                placeholder="Course Title (e.g., UI/UX Design Fundamentals)" 
                value={newTitle} onChange={e=>setNewTitle(e.target.value)} 
                className="flex-1 modern-input" required 
              />
              <button className="bg-brand-dark dark:bg-white text-white dark:text-brand-dark px-6 font-bold rounded-lg hover:bg-black dark:hover:bg-gray-100 transition-colors">Start Building</button>
              <button type="button" onClick={() => setIsCreating(false)} className="text-gray-500 dark:text-gray-400 font-medium px-4 hover:text-gray-900 dark:hover:text-white transition-colors">Cancel</button>
            </form>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(c => (
            <div key={c.id} onClick={() => openCourse(c.id)} className="modern-card cursor-pointer group hover:border-brand-gold/50 transition-colors flex flex-col">
              <div className="aspect-video bg-gray-100 dark:bg-white/5 overflow-hidden relative">
                {c.imageUrl ? (
                  <img src={c.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 dark:text-gray-600">
                    <BookOpen className="w-10 h-10 mb-2 opacity-50" />
                  </div>
                )}
                {!c.isPublished && (
                   <span className="absolute top-3 right-3 bg-white/90 dark:bg-brand-dark/90 backdrop-blur-sm text-brand-dark dark:text-white font-bold text-[9px] px-2 py-0.5 rounded shadow-sm border dark:border-white/10 uppercase tracking-widest">DRAFT</span>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3 className="font-bold font-display text-lg text-brand-dark dark:text-white group-hover:text-brand-gold-dark transition-colors leading-tight line-clamp-2">{c.title}</h3>
                  <button 
                    onClick={(e) => handleDeleteCourse(e, c.id)}
                    className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2 mt-auto">{c.description || 'No description yet.'}</p>
              </div>
            </div>
          ))}
          {courses.length === 0 && (
            <div className="md:col-span-2 lg:col-span-3 py-16 px-4 text-center border-2 border-dashed border-gray-200 dark:border-white/10 rounded-3xl">
              <div className="w-16 h-16 bg-brand-gold/10 text-brand-gold-dark rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-brand-dark dark:text-white mb-2">No courses found</h4>
              <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">Get started by creating your first course or populate the marketplace with our professionally designed sample content.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button onClick={() => setIsCreating(true)} className="modern-btn-primary px-8">Create New Course</button>
                <button 
                  onClick={() => {
                    const seedBtn = document.querySelector('[data-seed-btn]') as HTMLButtonElement;
                    if (seedBtn) seedBtn.click();
                  }} 
                  className="px-8 py-3 font-bold text-brand-gold-dark hover:bg-brand-gold/10 rounded-xl transition-all"
                >
                  Import Sample Content
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-brand-dark-light rounded-xl shadow-sm border border-gray-200 dark:border-white/10 min-h-[600px] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-brand-dark dark:bg-black/40 text-white px-6 py-4 flex items-center justify-between border-b border-white/10 shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => setView('list')} className="text-gray-400 hover:text-white transition-colors flex items-center gap-1 text-sm font-bold">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to Courses
          </button>
          <div className="h-4 w-px bg-white/20"></div>
          <h2 className="font-display font-bold text-lg">{courseData?.title}</h2>
        </div>
        <div className="flex items-center gap-3">
           <span className={`px-3 py-1 rounded text-xs font-bold ${courseData?.isPublished ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-500'}`}>
             {courseData?.isPublished ? 'PUBLISHED' : 'DRAFT'}
           </span>
        </div>
      </div>

      {/* Course Studio Layout */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar */}
        <div className="w-64 bg-gray-50 dark:bg-white/5 border-r border-gray-200 dark:border-white/10 p-4 shrink-0 overflow-y-auto">
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab('info')} 
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-lg transition-colors ${activeTab === 'info' ? 'bg-brand-gold text-brand-dark' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-white/5'}`}
            >
              <Info className="w-5 h-5" />
              Basic Info
            </button>
            <button 
              onClick={() => setActiveTab('curriculum')} 
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-lg transition-colors ${activeTab === 'curriculum' ? 'bg-brand-gold text-brand-dark' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-white/5'}`}
            >
              <ListChecks className="w-5 h-5" />
              Curriculum Builder
            </button>
          </nav>
        </div>

        {/* Studio Content */}
        <div className="flex-1 overflow-y-auto p-8 dark:bg-brand-dark/20">
          {activeTab === 'info' && (
            <div className="max-w-2xl bg-white dark:bg-brand-dark-light border border-gray-100 dark:border-white/5 p-8 rounded-xl shadow-sm">
              <h3 className="text-2xl font-display font-bold text-brand-dark dark:text-white mb-6">Course Landing Page</h3>
              <form onSubmit={handleUpdateInfo} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Description</label>
                  <textarea placeholder="Detailed overview of what students will learn..." value={desc} onChange={e=>setDesc(e.target.value)} className="w-full modern-input h-32" required />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Category</label>
                  <select value={category} onChange={e=>setCategory(e.target.value)} className="w-full modern-input" required>
                    <option value="">Select a Category</option>
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Design">Design</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="Business">Business</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Thumbnail Image URL</label>
                  <input placeholder="https://..." value={img} onChange={e=>setImg(e.target.value)} className="w-full modern-input" />
                  
                  {img && (
                    <div className="mt-4 aspect-video w-48 rounded overflow-hidden border border-gray-200 dark:border-white/10">
                       <img src={img} className="w-full h-full object-cover" alt="Preview" onError={(e) => (e.currentTarget.style.display = 'none')} />
                    </div>
                  )}
                </div>
                
                <h4 className="text-lg font-bold pt-4 border-t border-gray-100 dark:border-white/5">Coursera-Style Details</h4>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">What you will learn (Line separated)</label>
                  <textarea placeholder="Understand React fundamentals&#10;Build responsive UIs..." value={whatYouWillLearn} onChange={e=>setWhatYouWillLearn(e.target.value)} className="w-full modern-input h-24" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Skills you will gain (Comma separated)</label>
                  <input placeholder="React, UI/UX, Frontend Development..." value={skills} onChange={e=>setSkills(e.target.value)} className="w-full modern-input" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Instructor Name</label>
                    <input placeholder="e.g., Jane Doe" value={instructorName} onChange={e=>setInstructorName(e.target.value)} className="w-full modern-input" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Instructor Bio</label>
                    <input placeholder="e.g., Senior Software Engineer at Google" value={instructorBio} onChange={e=>setInstructorBio(e.target.value)} className="w-full modern-input" />
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 dark:border-white/5 flex justify-end">
                  <button className="modern-btn-primary px-8">Save & Publish Changes</button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'curriculum' && (
            <div className="max-w-3xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-display font-bold text-brand-dark dark:text-white mb-1">Curriculum</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Add and organize video lessons for your course.</p>
                </div>
                <button onClick={() => setIsAddingLesson(true)} className="modern-btn-gold py-2 text-sm flex items-center gap-2">
                   <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                   Add Lesson
                </button>
              </div>

              {isAddingLesson && (
                <div className="bg-[#fdfaf3] dark:bg-brand-gold/5 p-6 rounded-xl border border-brand-gold shadow-sm animate-in fade-in slide-in-from-top-4">
                  <div className="flex justify-between items-center mb-4">
                     <h4 className="font-bold text-brand-dark dark:text-white">New Lesson</h4>
                     <button onClick={() => setIsAddingLesson(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
                  </div>
                  <form onSubmit={handleAddLesson} className="space-y-4">
                     <div>
                       <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Lesson Title</label>
                       <input placeholder="e.g., Chapter 1: Introduction" value={lessonTitle} onChange={e=>setLessonTitle(e.target.value)} className="w-full modern-input" required />
                     </div>
                     <div>
                       <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Video Resource URL</label>
                       <input placeholder="Direct MP4 link or hosted video URL..." value={lessonVideo} onChange={e=>setLessonVideo(e.target.value)} className="w-full modern-input" required />
                     </div>
                     <div className="flex items-center pt-2">
                       <label className="flex items-center gap-3 cursor-pointer">
                         <input type="checkbox" className="w-5 h-5 rounded border-gray-300 accent-brand-gold focus:ring-brand-gold" checked={lessonPreview} onChange={e=>setLessonPreview(e.target.checked)} />
                         <div className="flex flex-col">
                             <span className="text-sm font-bold text-gray-900 dark:text-white">Make this a Free Preview</span>
                             <span className="text-xs text-gray-500 dark:text-gray-400">Unsubscribed users can watch this lesson to preview the course.</span>
                         </div>
                       </label>
                     </div>
                     <div className="pt-4 flex gap-3">
                        <button type="submit" className="bg-brand-dark dark:bg-white text-white dark:text-brand-dark px-5 py-2.5 rounded-lg font-bold hover:bg-black dark:hover:bg-gray-100 transition-colors">Add to Curriculum</button>
                        <button type="button" onClick={() => setIsAddingLesson(false)} className="px-5 py-2.5 rounded-lg font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/5 transition-colors">Cancel</button>
                     </div>
                  </form>
                </div>
              )}

              <div className="space-y-3">
                {lessons.map((lesson, idx) => (
                  <div key={lesson.id} className="bg-white dark:bg-brand-dark-light border border-gray-200 dark:border-white/10 p-4 rounded-xl flex items-center gap-4 hover:border-brand-gold/30 dark:hover:border-brand-gold/50 transition-colors shadow-sm relative group">
                    <div className="cursor-grab active:cursor-grabbing text-gray-300 dark:text-gray-600 hover:text-gray-500 dark:hover:text-gray-400">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" /></svg>
                    </div>
                    <div className="w-8 h-8 rounded bg-gray-100 dark:bg-white/5 flex items-center justify-center font-bold text-gray-500 dark:text-gray-400 text-sm shrink-0">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-brand-dark dark:text-white mb-0.5">{lesson.title}</h5>
                      <div className="flex items-center gap-2">
                         <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1"><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg> Video</span>
                         <span className="text-xs text-gray-300 dark:text-gray-700">•</span>
                         <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[200px] inline-block">{lesson.videoUrl}</span>
                      </div>
                    </div>
                    {lesson.isFreePreview && (
                      <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold px-2 py-1 rounded">PREVIEW</span>
                    )}
                    <button 
                      onClick={() => handleDeleteLesson(lesson.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {lessons.length === 0 && !isAddingLesson && (
                  <div className="text-center py-12 bg-white dark:bg-brand-dark-light border border-dashed border-gray-300 dark:border-white/10 rounded-xl">
                     <p className="text-gray-500 dark:text-gray-400 mb-4">No lessons yet. Start building your curriculum.</p>
                     <button onClick={() => setIsAddingLesson(true)} className="text-brand-gold-dark dark:text-brand-gold font-bold hover:underline">Add First Lesson</button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AdminLive() {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [date, setDate] = useState('');
  const [price, setPrice] = useState('');
  const [inst, setInst] = useState('');
  const [zoom, setZoom] = useState('');
  const [liveClasses, setLiveClasses] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'liveClasses'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (snap) => {
      setLiveClasses(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  async function handleCreate(e: any) {
    e.preventDefault();
    try {
      const docRef = await addDoc(collection(db, 'liveClasses'), {
        title,
        description: desc,
        date: new Date(date),
        price: parseFloat(price),
        instructor: inst,
        isPublished: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      await setDoc(doc(db, 'liveClasses', docRef.id, 'private', 'info'), {
        zoomLink: zoom
      });

      alert('Live Class Scheduled Successfully!');
      setTitle(''); setDesc(''); setDate(''); setPrice(''); setInst(''); setZoom('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'liveClasses');
    }
  }

  async function handleDeleteLive(id: string) {
    if (!confirm('Are you sure you want to delete this live class?')) return;
    try {
      await deleteDoc(doc(db, 'liveClasses', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `liveClasses/${id}`);
    }
  }

  return (
    <div className="space-y-12">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-brand-dark-light p-8 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm">
          <h2 className="text-2xl font-display font-bold mb-1 text-brand-dark dark:text-white">Schedule Live Class</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Create a Zoom session and set a one-time enrollment fee.</p>
          <form onSubmit={handleCreate} className="space-y-6">
             <div>
               <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Class Topic / Title</label>
               <input placeholder="e.g., Q&A on React Basics" value={title} onChange={e=>setTitle(e.target.value)} className="w-full modern-input" required />
             </div>
             <div>
               <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Description</label>
               <textarea placeholder="What will be covered in this session?" value={desc} onChange={e=>setDesc(e.target.value)} className="w-full modern-input h-32" required />
             </div>
             <div className="grid grid-cols-2 gap-6">
                 <div>
                   <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Date & Time</label>
                   <input type="datetime-local" value={date} onChange={e=>setDate(e.target.value)} className="w-full modern-input" required />
                 </div>
                 <div>
                   <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Enrollment Price ($)</label>
                   <input type="number" min="0" step="0.01" placeholder="e.g., 10" value={price} onChange={e=>setPrice(e.target.value)} className="w-full modern-input" required />
                 </div>
             </div>
             <div className="grid grid-cols-2 gap-6">
                 <div>
                   <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Instructor Name</label>
                   <input placeholder="e.g., John Doe" value={inst} onChange={e=>setInst(e.target.value)} className="w-full modern-input" required />
                 </div>
                 <div>
                   <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Private Zoom Link</label>
                   <input placeholder="https://zoom.us/j/..." value={zoom} onChange={e=>setZoom(e.target.value)} className="w-full modern-input" required />
                   <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-wider font-bold">Only visible to paid students</p>
                 </div>
             </div>
             <div className="pt-4">
                <button className="w-full modern-btn-primary py-4">Create Session & List Publicly</button>
             </div>
          </form>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        <h3 className="text-2xl font-display font-bold text-brand-dark dark:text-white mb-6">Upcoming Scheduled Sessions</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          {liveClasses.map(lc => (
            <div key={lc.id} className="bg-white dark:bg-brand-dark-light p-6 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h4 className="font-display font-bold text-lg text-brand-dark dark:text-white leading-tight">{lc.title}</h4>
                <button onClick={() => handleDeleteLive(lc.id)} className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400 mb-6 bg-gray-50 dark:bg-white/5 p-3 rounded-xl border border-gray-100 dark:border-white/5">
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-brand-gold" /> {format(lc.date?.toDate ? lc.date.toDate() : new Date(lc.date), 'PP p')}</span>
                <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-brand-gold" /> {lc.instructor}</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 flex-1">{lc.description}</p>
            </div>
          ))}
          {liveClasses.length === 0 && (
            <p className="text-gray-500 dark:text-gray-400 text-center py-10 sm:col-span-2 italic">No live classes scheduled yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
