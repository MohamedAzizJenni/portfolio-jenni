import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import logo from '../../assets/logos/logo.png';

export function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="border-t border-border/10 py-12 bg-background relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <Link to="/" className="flex items-center gap-3 mb-2">
            <img 
              src={logo} 
              alt="Jenni Mohammed Aziz Logo" 
              className="h-8 md:h-10 w-auto object-contain"
            />
            <span className="text-2xl font-bold tracking-tighter">
              <span className="text-accent">Jenni</span> Mohammed Aziz.
            </span>
          </Link>
          <p className="text-secondary text-sm">Frontend-focused Full Stack Developer.</p>
        </div>
        
        <div className="flex gap-6 text-sm text-secondary">
          <a href="https://linkedin.com/in/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">GitHub</a>
          <a href="https://fiverr.com/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Fiverr</a>
          <a href="https://upwork.com/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Upwork</a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mt-12 text-center md:text-left text-secondary text-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} Jenni Mohammed Aziz. All rights reserved.</p>
        <a href="mailto:mohammedazizjenni@gmail.com" className="hover:text-primary transition-colors">mohammedazizjenni@gmail.com</a>
      </div>
    </footer>
  );
}
