import { Link } from 'react-router';
import { PlayCircle, Video, TrendingUp, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-brand-dark dark:text-white transition-colors duration-300">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-24 pb-32 bg-gray-50 dark:bg-brand-dark/50">
        {/* Glow Effects - only visible in dark mode or subtle in light */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-gold/10 dark:bg-brand-gold/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-dark/5 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10 text-sm font-medium mb-8 text-brand-dark dark:text-gray-300">
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
              Join the new standard of learning
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight mb-8 leading-[1.1] text-brand-dark dark:text-white">
              {t('home.hero.title')}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              {t('home.hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/courses" className="modern-btn-gold text-lg px-8 py-4 w-full sm:w-auto">
                {t('home.hero.cta.courses')}
              </Link>
              <Link to="/live-classes" className="modern-btn-primary bg-brand-dark/10 hover:bg-brand-dark/20 dark:bg-white/10 dark:hover:bg-white/20 border border-brand-dark/10 dark:border-white/10 text-lg px-8 py-4 w-full sm:w-auto text-brand-dark dark:text-white transition-all">
                {t('home.hero.cta.live')}
              </Link>
            </div>
          </div>
          <div className="flex-1 w-full lg:w-auto mt-12 lg:mt-0">
            <div className="relative mx-auto rounded-3xl overflow-hidden aspect-square max-w-[500px] border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-[0_0_40px_rgba(212,175,55,0.15)] group">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Students learning" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8 text-white">
                   <div className="glass-effect bg-black/40 !border-white/10 p-4 rounded-2xl backdrop-blur-md">
                      <p className="font-semibold px-3 py-1 bg-brand-gold text-brand-dark rounded-lg text-sm inline-block mb-3 font-display">Live Session</p>
                      <h3 className="text-xl font-bold font-display">Interactive Q&A: React Native</h3>
                   </div>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trusted By / Stats Section */}
      <div className="border-y border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/5 backdrop-blur-sm py-12">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-8">Trusted by learners globally</p>
            <div className="flex flex-wrap justify-center gap-12 md:gap-24 items-center flex-row">
               <div className="flex flex-col items-center">
                  <span className="text-4xl font-display font-bold text-brand-dark dark:text-white mb-1">10K+</span>
                  <span className="text-sm font-medium text-gray-500">Active Students</span>
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-4xl font-display font-bold text-brand-dark dark:text-white mb-1">50+</span>
                  <span className="text-sm font-medium text-gray-500">Expert Instructors</span>
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-4xl font-display font-bold text-brand-gold mb-1">100+</span>
                  <span className="text-sm font-medium text-gray-500">Courses & Classes</span>
               </div>
            </div>
         </div>
      </div>

      {/* Benefits Section */}
      <div className="py-32 bg-white dark:bg-brand-dark transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6 text-brand-dark dark:text-white">Achieve your goals</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Master new skills with our expertly crafted curriculum.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="modern-card p-10 cursor-default group hover:-translate-y-2">
              <div className="w-14 h-14 bg-gray-100 dark:bg-white/5 group-hover:bg-brand-gold group-hover:text-white text-brand-dark dark:text-gray-300 rounded-2xl flex items-center justify-center mb-8 transition-colors duration-300">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Learn the latest skills</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">Like business analytics, graphic design, Python, and more from high-quality recorded tracks.</p>
            </div>
            
            <div className="modern-card p-10 cursor-default group hover:-translate-y-2">
              <div className="w-14 h-14 bg-gray-100 dark:bg-white/5 group-hover:bg-brand-dark dark:group-hover:bg-white dark:group-hover:text-brand-dark group-hover:text-white text-brand-dark dark:text-gray-300 rounded-2xl flex items-center justify-center mb-8 transition-colors duration-300">
                <Video className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Interactive Live Classes</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">Join Zoom sessions scheduled by expert instructors. Get real-time feedback and ask questions.</p>
            </div>

            <div className="modern-card p-10 cursor-default group hover:-translate-y-2">
              <div className="w-14 h-14 bg-gray-100 dark:bg-white/5 group-hover:bg-brand-gold group-hover:text-white text-brand-dark dark:text-gray-300 rounded-2xl flex items-center justify-center mb-8 transition-colors duration-300">
                <TrendingUp className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Earn a Certificate</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">Finish your track to earn professional recognition and boost your career opportunities.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
