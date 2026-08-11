import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { ThemeToggle } from '../ui/ThemeToggle';
import logo from '../../assets/logos/logo.png';

export function Navbar() {
  const { theme } = useTheme();

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 h-24 flex items-center justify-between">
        <Link to="/" className="shrink-0 flex items-center gap-3">
          <img 
            src={logo} 
            alt="Jenni Mohammed Aziz Logo" 
            className="h-8 md:h-10 w-auto object-contain"
          />
          <span className="text-xl font-bold tracking-tighter">
            <span className="text-accent">Jenni</span> Mohammed Aziz.
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-secondary">
          <Link to="/#work" className="hover:text-primary transition-colors">Work</Link>
          <Link to="/#services" className="hover:text-primary transition-colors">Services</Link>
          <Link to="/#about" className="hover:text-primary transition-colors">About</Link>
          <Link to="/projects" className="hover:text-primary transition-colors">All Projects</Link>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Button asChild variant="outline" className="hidden md:inline-flex rounded-full px-6">
            <Link to="/#contact">Let's connect</Link>
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}
