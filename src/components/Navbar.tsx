import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { HiMenu, HiX } from 'react-icons/hi';

const navLinks = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'CP', to: 'cp' },
  { name: 'Projects', to: 'projects' },
  { name: 'Timeline', to: 'timeline' },
  { name: 'Contact', to: 'contact' },
];

<<<<<<< HEAD
export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
=======
const Logo = () => (
  <Link to="home" smooth duration={600} className="cursor-pointer group flex items-center gap-3" aria-label="Go to top">
    <motion.span
      whileHover={{ rotate: -6, scale: 1.06 }}
      className="relative w-10 h-10 rounded-xl bg-[#1b2a4a] text-white font-serif font-semibold text-lg flex items-center justify-center shadow-md shadow-[#1b2a4a]/25"
    >
      AL
    </motion.span>
    <span className="hidden sm:block font-serif font-semibold text-[#1b2a4a] text-lg leading-none">
      AL Amin
    </span>
  </Link>
);

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
>>>>>>> 9486d0ff (Redesign portfolio: full-width layout, hero animations, tech marquee, tilt cards; replace BMI Calculator with AddaLang)
  }, []);

  return (
    <motion.nav
<<<<<<< HEAD
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md py-4 border-b border-gray-200 shadow-sm'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="home" spy={true} smooth={true} duration={500} className="cursor-pointer">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-serif font-bold text-[#1b2a4a] flex items-center gap-1"
          >
            <span className="text-indigo-500">&lt;</span>
            <span>Dev</span>
            <span className="text-indigo-500">/&gt;</span>
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              spy={true}
              smooth={true}
              duration={500}
              activeClass="text-indigo-500 font-semibold"
              className="text-gray-500 hover:text-[#1b2a4a] cursor-pointer transition-colors text-sm uppercase tracking-wider font-medium"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="#contact"
            className="px-5 py-2 rounded-full border border-indigo-400 text-indigo-500 hover:bg-indigo-500 hover:text-white transition-colors text-sm font-medium"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl text-[#1b2a4a]">
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-200 overflow-hidden shadow-sm"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  duration={500}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-600 hover:text-[#1b2a4a] cursor-pointer transition-colors text-lg"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="px-5 py-2.5 rounded-full border border-indigo-400 text-indigo-500 hover:bg-indigo-500 hover:text-white transition-colors text-sm font-medium text-center w-max"
              >
                Hire Me
              </a>
=======
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none"
    >
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between transition-all duration-500 ease-out ${
          scrolled
            ? 'max-w-6xl rounded-full bg-white/75 backdrop-blur-xl border border-white/80 shadow-xl shadow-[#1b2a4a]/10 pl-3 pr-3 py-2'
            : 'max-w-[1900px] rounded-full bg-transparent border border-transparent px-2 sm:px-6 lg:px-10 py-2'
        }`}
      >
        <Logo />

        {/* Desktop links with a sliding active pill */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = active === link.to;
            return (
              <Link
                key={link.name}
                to={link.to}
                spy
                smooth
                duration={600}
                offset={-90}
                onSetActive={setActive}
                className={`relative px-4 py-2 text-[15px] font-medium cursor-pointer transition-colors ${
                  isActive ? 'text-[#1b2a4a]' : 'text-gray-500 hover:text-[#1b2a4a]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1b2a4a]/[0.07] ring-1 ring-[#1b2a4a]/10"
                  />
                )}
                <span className="relative">{link.name}</span>
              </Link>
            );
          })}
          <Link
            to="contact"
            smooth
            duration={600}
            className="btn-shine ml-3 cursor-pointer px-6 py-2.5 rounded-full bg-[#d9534f] hover:bg-[#c7453f] text-white text-[15px] font-semibold shadow-md shadow-rose-500/25 transition-colors"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          className="md:hidden w-10 h-10 rounded-full bg-white/80 border border-gray-200 flex items-center justify-center text-xl text-[#1b2a4a]"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto md:hidden mt-2 mx-auto max-w-md rounded-3xl bg-white/90 backdrop-blur-xl border border-white shadow-xl shadow-[#1b2a4a]/10 overflow-hidden"
          >
            <div className="p-3 flex flex-col">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Link
                    to={link.to}
                    spy
                    smooth
                    duration={600}
                    offset={-80}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 rounded-2xl text-lg text-gray-600 hover:text-[#1b2a4a] hover:bg-gray-100 cursor-pointer transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <Link
                to="contact"
                smooth
                duration={600}
                onClick={() => setIsOpen(false)}
                className="mt-2 px-5 py-3 rounded-full bg-[#d9534f] text-white font-semibold text-center cursor-pointer"
              >
                Hire Me
              </Link>
>>>>>>> 9486d0ff (Redesign portfolio: full-width layout, hero animations, tech marquee, tilt cards; replace BMI Calculator with AddaLang)
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
<<<<<<< HEAD
};
=======
};
>>>>>>> 9486d0ff (Redesign portfolio: full-width layout, hero animations, tech marquee, tilt cards; replace BMI Calculator with AddaLang)
