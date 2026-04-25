import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';
import { CheckCircle2 } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';

export default function Pricing() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (plan: 'monthly' | 'lifetime', amount: number) => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    setLoading(plan);
    try {
      await addDoc(collection(db, 'enrollments'), {
        userId: user.uid,
        userName: user.displayName || user.email,
        type: 'subscription',
        plan,
        amount,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      alert(`Subscription request for ${plan} submitted! An admin will approve your payment soon.`);
      navigate('/dashboard');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'enrollments');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-[#050505] py-24 sm:py-32 min-h-screen transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-brand-gold-dark dark:text-brand-gold font-display uppercase tracking-widest">Pricing</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-brand-dark dark:text-white font-display sm:text-5xl">
            Choose your learning path
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600 dark:text-gray-400">
          Get unlimited access to our entire library of recorded courses.
        </p>

        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-auto lg:max-w-4xl lg:grid-cols-2 lg:gap-x-8">
          
          <div className="modern-card p-8 xl:p-10 flex flex-col justify-between group">
            <div>
              <h3 className="text-2xl font-bold text-brand-dark dark:text-white font-display">Monthly Plan</h3>
              <p className="mt-4 text-sm leading-6 text-gray-500 dark:text-gray-400">Perfect for exploring our courses at your own pace.</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-5xl font-display font-bold tracking-tight text-brand-dark dark:text-white">$5</span>
                <span className="text-sm font-semibold leading-6 text-gray-500 dark:text-gray-400">/month</span>
              </p>
              <ul className="mt-8 space-y-4 text-sm leading-6 text-gray-600 dark:text-gray-400">
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-brand-gold group-hover:scale-110 transition-transform" /> Full access while active</li>
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-brand-gold group-hover:scale-110 transition-transform" /> Auto-renewal support</li>
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-brand-gold group-hover:scale-110 transition-transform" /> Access to all recorded courses</li>
              </ul>
            </div>
            <button
              onClick={() => handleSubscribe('monthly', 5)}
              disabled={loading === 'monthly' || profile?.subscriptionStatus === 'active'}
              className="mt-8 block w-full modern-btn-primary disabled:opacity-50 disabled:active:scale-100"
            >
              {profile?.subscriptionStatus === 'active' ? 'Currently Active' : loading === 'monthly' ? 'Processing...' : 'Subscribe Monthly'}
            </button>
          </div>

          <div className="rounded-3xl p-8 ring-4 ring-brand-gold xl:p-10 flex flex-col justify-between bg-brand-dark dark:bg-black/40 text-white relative shadow-2xl">
            <div>
              <div className="flex items-center justify-between gap-x-4">
                <h3 className="text-2xl font-bold text-white font-display">Lifetime Access</h3>
                <span className="rounded-full bg-brand-gold px-3 py-1 text-xs font-semibold leading-5 text-brand-dark font-display">Most popular</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-gray-400">One-time payment for permanent access to all recorded courses.</p>
              <p className="mt-6 flex items-baseline gap-x-1 text-white">
                <span className="text-5xl font-display font-bold tracking-tight text-brand-gold-light ">$50</span>
                <span className="text-sm font-semibold leading-6 text-gray-400">lifetime</span>
              </p>
              <ul className="mt-8 space-y-4 text-sm leading-6 text-gray-300">
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-brand-gold" /> One-time payment</li>
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-brand-gold" /> Permanent access</li>
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-brand-gold" /> All future recorded courses included</li>
              </ul>
            </div>
            <button
              onClick={() => handleSubscribe('lifetime', 50)}
              disabled={loading === 'lifetime' || (profile?.subscriptionStatus === 'active' && profile?.subscriptionType === 'lifetime')}
              className="mt-8 block w-full modern-btn-gold disabled:opacity-50 disabled:active:scale-100"
            >
              {profile?.subscriptionStatus === 'active' && profile?.subscriptionType === 'lifetime' ? 'Lifetime Activated' : loading === 'lifetime' ? 'Processing...' : 'Get Lifetime Access'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
