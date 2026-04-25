import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router';
import { format } from 'date-fns';
import { CheckCircle2, XCircle, Video, PlayCircle } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, onSnapshot, getDoc, doc } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';

interface Enrollment {
  id: string;
  classId: string;
  status: string;
  classDetails?: any;
  zoomLink?: string;
}

export default function Dashboard() {
  const { user, profile } = useAuth();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'enrollments'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, async (snap) => {
      const enrData = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Enrollment));
      
      // Fetch details for each class
      const detailedEnr = await Promise.all(enrData.map(async (enr) => {
        try {
          const classSnap = await getDoc(doc(db, 'liveClasses', enr.classId));
          const privateSnap = await getDoc(doc(db, 'liveClasses', enr.classId, 'private', 'info'));
          
          return {
            ...enr,
            classDetails: classSnap.exists() ? classSnap.data() : null,
            zoomLink: privateSnap.exists() ? privateSnap.data().zoomLink : null
          };
        } catch (err) {
          console.error('Error fetching class details', err);
          return enr;
        }
      }));

      setEnrollments(detailedEnr);
      setLoading(false);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, 'enrollments');
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  if (loading) return <div className="p-12 text-center text-gray-500 font-medium">Loading dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-display font-bold text-brand-dark dark:text-white mb-2">Welcome back, {user?.displayName || profile?.email?.split('@')[0]}</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400">Manage your learning and upcoming classes.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Subscriptions */}
        <div className="lg:col-span-1 space-y-8">
          <div className="modern-card p-8">
            <h2 className="text-2xl font-display font-bold text-brand-dark dark:text-white mb-6 flex items-center gap-3">
              <PlayCircle className="w-6 h-6 text-brand-gold" /> Recorded Courses
            </h2>
            
            {profile?.subscriptionStatus === 'active' ? (
              <div className="bg-green-50/50 dark:bg-green-900/10 p-6 rounded-xl border border-green-100 dark:border-green-900/20">
                <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-bold mb-2">
                  <CheckCircle2 className="w-5 h-5" /> Active Subscription
                </div>
                <p className="text-sm text-green-600 dark:text-green-500 mb-6 bg-green-100/50 dark:bg-green-900/20 px-3 py-1.5 rounded-lg inline-block">
                  Type: <span className="capitalize font-bold">{profile.subscriptionType}</span> plan
                </p>
                <Link to="/courses" className="block text-center bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-3 rounded-lg transition-colors">
                  Continue Learning &rarr;
                </Link>
              </div>
            ) : (
              <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-xl border border-gray-100 dark:border-white/10">
                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-bold mb-2">
                  <XCircle className="w-5 h-5 text-gray-400" /> No Active Subscription
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
                  Subscribe to unlock all recorded courses and master new skills.
                </p>
                <Link to="/pricing" className="block text-center modern-btn-gold py-2.5">
                  View Plans
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Live Classes */}
        <div className="lg:col-span-2 space-y-8">
          <div className="modern-card p-8">
            <h2 className="text-2xl font-display font-bold text-brand-dark dark:text-white mb-8 flex items-center gap-3">
              <Video className="w-6 h-6 text-brand-gold" /> My Live Enrollments
            </h2>
            
            {enrollments.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-white/10">
                <Video className="w-10 h-10 mx-auto text-brand-gold mb-3 opacity-50" />
                <p className="text-gray-500 dark:text-gray-400 mb-4 font-medium">You haven't enrolled in any live classes.</p>
                <Link to="/live-classes" className="text-brand-gold-dark dark:text-brand-gold font-medium hover:underline flex items-center justify-center gap-2">Browse upcoming classes <span aria-hidden="true">&rarr;</span></Link>
              </div>
            ) : (
              <div className="space-y-4">
                {enrollments.map(enr => (
                  <div key={enr.id} className="border border-gray-100 dark:border-white/10 hover:border-brand-gold/30 dark:hover:border-brand-gold/50 bg-white dark:bg-white/5 rounded-xl p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center transition-all shadow-sm hover:shadow-md">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                         <h3 className="font-display font-bold text-lg text-brand-dark dark:text-white">{enr.classDetails?.title || 'Unknown Class'}</h3>
                         <span className={`px-2.5 py-1 rounded-md text-xs font-bold tracking-wide ${enr.status === 'active' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-brand-gold-light text-brand-gold-dark'}`}>
                           {enr.status.toUpperCase()}
                         </span>
                      </div>
                      {enr.classDetails?.date && (
                         <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                           {format(enr.classDetails.date?.toDate ? enr.classDetails.date.toDate() : new Date(enr.classDetails.date), 'MMM d, yyyy h:mm a')} <span className="mx-2">•</span> {enr.classDetails.instructor}
                         </p>
                      )}
                    </div>
                    {enr.status === 'active' && enr.zoomLink ? (
                      <a href={enr.zoomLink} target="_blank" rel="noreferrer" className="shrink-0 bg-brand-dark dark:bg-white text-white dark:text-brand-dark hover:bg-black dark:hover:bg-gray-100 px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 active:translate-y-0 shadow-sm">
                        <Video className="w-4 h-4 text-brand-gold"/> Join Zoom
                      </a>
                    ) : enr.status === 'active' ? (
                      <span className="text-sm text-gray-400 italic bg-gray-50 dark:bg-white/5 px-3 py-1.5 rounded-md border border-gray-100 dark:border-white/10">No link provided yet</span>
                    ) : (
                      <span className="text-sm text-brand-gold-dark bg-brand-gold-light/50 px-4 py-2 rounded-lg font-medium shrink-0 animate-pulse">Pending Review</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
