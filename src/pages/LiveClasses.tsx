import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Video, Calendar, User, DollarSign, Clock } from 'lucide-react';
import { useNavigate } from 'react-router';
import { format } from 'date-fns';
import { db } from '../lib/firebase';
import { collection, query, where, onSnapshot, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';

interface LiveClass {
  id: string;
  title: string;
  description: string;
  date: any;
  price: number;
  instructor: string;
  isPublished: boolean;
}

export default function LiveClasses() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [classes, setClasses] = useState<LiveClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState<string | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'liveClasses'),
      where('isPublished', '==', true),
      orderBy('date', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as LiveClass));
      setClasses(data);
      setLoading(false);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, 'liveClasses');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleEnroll = async (c: LiveClass) => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    setPaying(c.id);
    try {
      // Simulate payment success and create enrollment
      await addDoc(collection(db, 'enrollments'), {
        userId: user.uid,
        classId: c.id,
        className: c.title,
        status: 'active',
        createdAt: serverTimestamp()
      });
      
      alert('Successfully enrolled in ' + c.title);
      navigate('/dashboard');
    } catch (err: any) {
      handleFirestoreError(err, OperationType.WRITE, 'enrollments');
    } finally {
      setPaying(null);
    }
  };

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-brand-gold border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 dark:text-gray-400 font-medium animate-pulse">Loading live classes...</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-brand-dark dark:text-white mb-4">Upcoming Live Classes</h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Join our interactive Zoom sessions. Learn directly from experts and ask questions in real-time.
        </p>
      </div>
      
      {classes.length === 0 ? (
        <div className="text-center py-24 bg-white dark:bg-brand-dark-light rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
          <Video className="w-12 h-12 mx-auto text-brand-gold opacity-50 mb-4" />
          <p className="text-lg font-medium text-gray-500 dark:text-gray-400">No upcoming live classes right now.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map(c => (
            <div key={c.id} className="modern-card flex flex-col">
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-display font-bold text-brand-dark dark:text-white leading-tight">{c.title}</h2>
                  <span className="bg-brand-gold-light text-brand-gold-dark px-3 py-1 rounded-full text-sm font-bold flex items-center shrink-0">
                    <DollarSign className="w-4 h-4" />{c.price}
                  </span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-8 flex-1 leading-relaxed">{c.description}</p>
                
                <div className="space-y-4 mb-8 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 p-5 rounded-xl">
                  <div className="flex items-center text-sm text-gray-700 dark:text-gray-300 font-medium">
                    <Calendar className="w-4 h-4 mr-3 text-brand-gold" />
                    {format(c.date?.toDate ? c.date.toDate() : new Date(c.date), 'MMM d, yyyy')}
                  </div>
                  <div className="flex items-center text-sm text-gray-700 dark:text-gray-300 font-medium">
                    <Clock className="w-4 h-4 mr-3 text-brand-gold" />
                    {format(c.date?.toDate ? c.date.toDate() : new Date(c.date), 'h:mm a')}
                  </div>
                  <div className="flex items-center text-sm text-gray-700 dark:text-gray-300 font-medium">
                    <User className="w-4 h-4 mr-3 text-brand-gold" />
                    {c.instructor}
                  </div>
                </div>

                <button
                  onClick={() => handleEnroll(c)}
                  disabled={paying === c.id}
                  className="w-full modern-btn-primary flex items-center justify-center disabled:opacity-50 disabled:active:scale-100"
                >
                  {paying === c.id ? 'Processing...' : 'Enroll Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
