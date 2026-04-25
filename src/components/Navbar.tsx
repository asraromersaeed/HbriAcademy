import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { BookOpen, LogOut, User, Menu, X, Globe, Sun, Moon, Database } from 'lucide-react';
import { useState } from 'react';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';

export function Navbar() {
  const { user, profile } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const navLinks = [
    { name: t('nav.courses'), path: '/courses' },
    { name: t('nav.live'), path: '/live-classes' },
    { name: t('nav.pricing'), path: '/pricing' },
  ];

  const userEmail = user?.email?.toLowerCase();
  const devEmail = 'asraromer2018hacker@gmail.com';
  const isAdmin = profile?.role === 'admin' || userEmail === devEmail;
  const dashboardLabel = isAdmin ? 'Instructor Panel' : t('nav.dashboard');
  const dashboardPath = isAdmin ? '/admin' : '/dashboard';
  const isDev = userEmail === devEmail;

  const [seeding, setSeeding] = useState(false);
  const handleSeed = async () => {
    if (!confirm('Populate database with dummy courses?')) return;
    setSeeding(true);
    try {
      const { seedDummyData: seed } = await import('../lib/seed');
      const msg = await seed();
      alert(msg);
      window.location.reload();
    } catch (e: any) {
      alert('Error: ' + e.message);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 glass-effect">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
              <div className="w-10 h-10 bg-brand-dark dark:bg-brand-gold rounded-xl flex items-center justify-center transform transition-transform group-hover:scale-105 shadow-sm">
                <span className="text-brand-gold dark:text-brand-dark font-bold text-xl font-display">HB</span>
              </div>
              <span className="font-bold text-2xl text-brand-dark dark:text-white tracking-tight font-display transition-colors">HBri Academy</span>
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-500 hover:text-brand-dark transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
                >
                  {link.name}
                </Link>
              ))}
              {isDev && (
                <button
                  onClick={handleSeed}
                  disabled={seeding}
                  className="inline-flex items-center px-3 py-1.5 text-xs font-bold bg-brand-gold/10 text-brand-gold-dark hover:bg-brand-gold/20 rounded-lg transition-colors self-center h-fit disabled:opacity-50"
                >
                  {seeding ? 'Seeding...' : 'DEV: Seed Data'}
                </button>
              )}
            </div>
          </div>
          <div className="hidden md:ml-6 md:flex md:items-center md:space-x-4">
            
            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-gray-100/50 dark:bg-white/5 rounded-lg p-1 mr-2 border border-gray-200/50 dark:border-white/10">
              <button 
                onClick={() => setLang('en')} 
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${lang === 'en' ? 'bg-white dark:bg-white/10 shadow-sm text-brand-dark dark:text-white' : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLang('ti')} 
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${lang === 'ti' ? 'bg-white dark:bg-white/10 shadow-sm text-brand-dark dark:text-white' : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'}`}
              >
                TI
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100/50 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 text-gray-500 hover:text-brand-dark dark:hover:text-white transition-colors"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {user ? (
              <div className="flex items-center gap-2 pl-4 border-l border-gray-200 dark:border-white/10">
                <Link
                  to={dashboardPath}
                  className="text-gray-600 dark:text-gray-300 hover:text-brand-dark dark:hover:text-white px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 text-sm font-medium flex items-center gap-2 transition-colors"
                >
                  <User className="w-4 h-4" />
                  {dashboardLabel}
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="space-x-3 flex items-center pl-4 border-l border-gray-200 dark:border-white/10">
                <Link to="/login" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-brand-dark dark:hover:text-white px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  {t('nav.login')}
                </Link>
                <Link
                  to="/login"
                  className="modern-btn-gold py-2.5 px-5 text-sm"
                >
                  {t('nav.signup')}
                </Link>
              </div>
            )}
          </div>
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-gray-400 hover:text-brand-dark hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 dark:border-white/5 bg-white dark:bg-brand-dark">
          <div className="pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block pl-3 pr-4 py-2 text-base font-medium text-gray-600 dark:text-gray-300 hover:text-brand-gold hover:bg-gray-50 dark:hover:bg-white/5"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 pb-3 border-t border-gray-100 dark:border-white/5">
             <div className="px-4 mb-4">
               {isDev && (
                 <button
                   onClick={handleSeed}
                   disabled={seeding}
                   className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-brand-gold text-brand-dark font-bold rounded-xl shadow-sm hover:bg-brand-gold-dark transition-all disabled:opacity-50"
                 >
                   <Database className="w-5 h-5" />
                   {seeding ? 'Seeding Database...' : 'Seed Sample Data'}
                 </button>
               )}
             </div>
             {/* Mobile Language & Theme Switch */}
            <div className="flex flex-col gap-4 px-4 py-3 mb-2 border-b border-gray-50 dark:border-white/5">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-gray-500">Language:</span>
                  <button onClick={() => { setLang('en'); setIsOpen(false); }} className={`text-sm ${lang === 'en' ? 'font-bold text-brand-gold' : 'text-gray-600 dark:text-gray-400'}`}>English</button>
                  <button onClick={() => { setLang('ti'); setIsOpen(false); }} className={`text-sm ${lang === 'ti' ? 'font-bold text-brand-gold' : 'text-gray-600 dark:text-gray-400'}`}>Tigrinya</button>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-gray-500">Theme:</span>
                  <button onClick={() => { toggleTheme(); setIsOpen(false); }} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    {theme === 'light' ? <><Moon className="w-4 h-4" /> Dark</> : <><Sun className="w-4 h-4" /> Light</>}
                  </button>
                </div>
            </div>

            {user ? (
              <div className="space-y-1">
                <Link
                  to={dashboardPath}
                  onClick={() => setIsOpen(false)}
                  className="block pl-3 pr-4 py-2 text-base font-medium text-gray-600 dark:text-gray-300 hover:text-brand-gold hover:bg-gray-50 dark:hover:bg-white/5"
                >
                  {dashboardLabel}
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left pl-3 pr-4 py-2 text-base font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col space-y-2 px-4">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center py-2 border border-gray-300 dark:border-white/10 rounded font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center py-2 border border-transparent rounded font-medium text-white bg-brand-gold hover:bg-brand-gold-dark"
                >
                  {t('nav.signup')}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
