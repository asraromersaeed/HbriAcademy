import { Link } from 'react-router';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-[#050505] border-t border-gray-100 dark:border-white/5 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 bg-brand-dark dark:bg-brand-gold rounded-xl flex items-center justify-center transform transition-transform group-hover:scale-105 shadow-sm">
                <span className="text-brand-gold dark:text-brand-dark font-bold text-xl font-display">HB</span>
              </div>
              <span className="font-bold text-2xl text-brand-dark dark:text-white tracking-tight font-display transition-colors">HBri Academy</span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
              Empowering learners through high-quality video courses and interactive live classes. Join our community and achieve your goals.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-50 dark:bg-white/5 text-gray-400 hover:text-brand-gold hover:bg-brand-gold/10 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-50 dark:bg-white/5 text-gray-400 hover:text-brand-gold hover:bg-brand-gold/10 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-50 dark:bg-white/5 text-gray-400 hover:text-brand-gold hover:bg-brand-gold/10 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-50 dark:bg-white/5 text-gray-400 hover:text-brand-gold hover:bg-brand-gold/10 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-brand-dark dark:text-white font-display font-bold mb-6">Learning</h4>
            <ul className="space-y-4">
              <li><Link to="/courses" className="text-gray-500 dark:text-gray-400 hover:text-brand-gold transition-colors text-sm">All Courses</Link></li>
              <li><Link to="/live-classes" className="text-gray-500 dark:text-gray-400 hover:text-brand-gold transition-colors text-sm">Live Classes</Link></li>
              <li><Link to="/pricing" className="text-gray-500 dark:text-gray-400 hover:text-brand-gold transition-colors text-sm">Pricing Plans</Link></li>
              <li><Link to="/login" className="text-gray-500 dark:text-gray-400 hover:text-brand-gold transition-colors text-sm">Student Portal</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-brand-dark dark:text-white font-display font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 dark:text-gray-400 hover:text-brand-gold transition-colors text-sm">About Us</a></li>
              <li><a href="#" className="text-gray-500 dark:text-gray-400 hover:text-brand-gold transition-colors text-sm">Instructors</a></li>
              <li><a href="#" className="text-gray-500 dark:text-gray-400 hover:text-brand-gold transition-colors text-sm">Success Stories</a></li>
              <li><a href="#" className="text-gray-500 dark:text-gray-400 hover:text-brand-gold transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-brand-dark dark:text-white font-display font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-500 dark:text-gray-400">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span>123 Learning Street, AD 45678</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <span>support@hbri-academy.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} HBri Academy. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
