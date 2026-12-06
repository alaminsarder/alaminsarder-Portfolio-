<<<<<<< HEAD
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaEnvelope,
} from 'react-icons/fa';

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/alaminsarder' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/alaminsarder04/' },
  { icon: FaFacebook, href: 'https://facebook.com/youralamin' },
  { icon: FaEnvelope, href: 'mailto:alamin.pub.24th@gmail.com' },
];

export const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen relative overflow-hidden bg-[#eceef1] flex items-center pt-20"
    >
      {/* Decorative Circle - Top Left */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute top-24 left-10 w-20 h-20 rounded-full border-2 border-rose-300/60 hidden md:block"
      />

      {/* Decorative Dots */}
      <div className="absolute top-40 right-20 grid grid-cols-5 gap-2 hidden lg:grid opacity-40">
        {Array.from({ length: 25 }).map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#1b2a4a]" />
        ))}
      </div>

      {/* Decorative Wave Lines - Bottom */}
=======
import { motion, useMotionValue, useSpring, useTransform, type Variants } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope, FaDownload } from 'react-icons/fa';
import { SiReact, SiNodedotjs, SiMongodb, SiFlutter, SiCplusplus } from 'react-icons/si';
import { Magnetic } from './Magnetic';

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/alaminsarder', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/alaminsarder04/', label: 'LinkedIn' },
  { icon: FaFacebook, href: 'https://facebook.com/youralamin', label: 'Facebook' },
  { icon: FaEnvelope, href: 'mailto:alamin.pub.24th@gmail.com', label: 'Email' },
];

// Floating tech badges around the portrait. depth controls parallax strength.
const badges = [
  { icon: SiReact, color: '#0ea5c6', pos: 'top-2 -left-4 sm:-left-10', depth: 26, delay: 0 },
  { icon: SiNodedotjs, color: '#4f9c3f', pos: 'top-1/3 -right-5 sm:-right-12', depth: 38, delay: 0.8 },
  { icon: SiMongodb, color: '#3f9b4d', pos: 'bottom-10 -left-5 sm:-left-12', depth: 32, delay: 1.6 },
  { icon: SiFlutter, color: '#2a9fe0', pos: 'bottom-0 right-8', depth: 22, delay: 2.4 },
  { icon: SiCplusplus, color: '#2f6fb0', pos: '-top-4 right-14', depth: 30, delay: 3.2 },
];

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};
const wordMask: Variants = {
  hidden: { y: '115%' },
  show: { y: '0%', transition: { duration: 0.9, ease } },
};

const Words = ({ text, className = '' }: { text: string; className?: string }) => (
  <span className="block">
    {text.split(' ').map((w, i) => (
      <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] mr-[0.25em]">
        <motion.span variants={wordMask} className={`inline-block ${className}`}>
          {w}
        </motion.span>
      </span>
    ))}
  </span>
);

export const Hero = () => {
  // Mouse parallax: one pair of motion values drives every layer at different depths.
  const mx = useSpring(useMotionValue(0), { stiffness: 70, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 70, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const portraitX = useTransform(mx, [-0.5, 0.5], [-14, 14]);
  const portraitY = useTransform(my, [-0.5, 0.5], [-10, 10]);

  return (
    <section
      id="home"
      onMouseMove={onMove}
      className="min-h-screen relative overflow-hidden bg-[#eceef1] flex items-center pt-24 pb-24"
    >
      {/* Slow drifting colour fields */}
      <div className="absolute -top-24 -left-24 w-[34rem] h-[34rem] rounded-full bg-rose-200/50 blur-3xl animate-drift-a pointer-events-none" />
      <div className="absolute -bottom-32 right-0 w-[38rem] h-[38rem] rounded-full bg-indigo-200/50 blur-3xl animate-drift-b pointer-events-none" />

      {/* Fine dot grid fading toward edges */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(#1b2a4a 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          WebkitMaskImage: 'radial-gradient(ellipse at 70% 45%, #000 0%, transparent 65%)',
          maskImage: 'radial-gradient(ellipse at 70% 45%, #000 0%, transparent 65%)',
        }}
      />

      {/* Wave lines */}
>>>>>>> 9486d0ff (Redesign portfolio: full-width layout, hero animations, tech marquee, tilt cards; replace BMI Calculator with AddaLang)
      <svg
        className="absolute bottom-0 left-0 w-full opacity-70 pointer-events-none"
        viewBox="0 0 1440 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
<<<<<<< HEAD
      >
        <path
          d="M0 120 C 240 180, 480 60, 720 120 C 960 180, 1200 60, 1440 120"
          stroke="#c9ced6"
          strokeWidth="1.5"
        />
        <path
          d="M0 150 C 240 210, 480 90, 720 150 C 960 210, 1200 90, 1440 150"
          stroke="#d7dce3"
          strokeWidth="1.5"
        />
        <path
          d="M0 180 C 240 240, 480 120, 720 180 C 960 240, 1200 120, 1440 180"
          stroke="#e2e6ec"
          strokeWidth="1.5"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center relative z-10 w-full">
        {/* Left Side - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#1b2a4a] leading-[1.15]">
            Hi, I'm <br />
            AL Amin Sarder
          </h1>

          <div className="text-xl md:text-2xl font-semibold text-gray-500 h-10">
            <Typewriter
              words={[
                'CSE Student',
                'Competitive Programmer',
                'Full-Stack Web Developer',
                'React Developer',
              ]}
=======
        aria-hidden
      >
        {[
          ['M0 120 C 240 180, 480 60, 720 120 C 960 180, 1200 60, 1440 120', '#c9ced6'],
          ['M0 150 C 240 210, 480 90, 720 150 C 960 210, 1200 90, 1440 150', '#d7dce3'],
          ['M0 180 C 240 240, 480 120, 720 180 C 960 240, 1200 120, 1440 180', '#e2e6ec'],
        ].map(([d, c], i) => (
          <motion.path
            key={i}
            d={d}
            stroke={c}
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, delay: 0.4 + i * 0.25, ease: 'easeInOut' }}
          />
        ))}
      </svg>

      <div className="w-full max-w-none mx-auto px-6 md:px-10 lg:px-16 2xl:px-24 grid lg:grid-cols-[1.15fr_1fr] gap-16 items-center relative z-10">
        {/* Left: the one orchestrated entrance */}
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
          <motion.div
            variants={rise}
            className="inline-flex w-max items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-gray-200 shadow-sm text-sm text-gray-600"
          >
            <span className="relative flex w-2.5 h-2.5">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping-soft" />
              <span className="relative w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </span>
            Bogura, Bangladesh
          </motion.div>

          <h1 className="font-serif font-semibold text-5xl md:text-6xl xl:text-7xl 2xl:text-8xl text-[#1b2a4a] leading-[1.08] tracking-tight">
            <Words text="Hi, I'm" />
            <Words
              text="AL Amin Sarder"
              className="bg-gradient-to-r from-[#1b2a4a] via-[#d9534f] to-[#1b2a4a] bg-[length:200%_100%] bg-clip-text text-transparent animate-shine-text"
            />
          </h1>

          <motion.div variants={rise} className="text-xl md:text-2xl font-semibold text-gray-500 h-10">
            <Typewriter
              words={['CSE Student', 'Competitive Programmer', 'Full-Stack Web Developer', 'React Developer']}
>>>>>>> 9486d0ff (Redesign portfolio: full-width layout, hero animations, tech marquee, tilt cards; replace BMI Calculator with AddaLang)
              loop={true}
              cursor
              cursorStyle="_"
              cursorColor="#d9534f"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
<<<<<<< HEAD
          </div>

          <p className="text-gray-500 text-lg max-w-lg leading-relaxed">
            I'm a Computer Science student who builds full-stack web apps
            with the MERN stack and is currently picking up Flutter for
            mobile development. Outside of coding, you'll usually find me
            solving problems on Codeforces or LeetCode.
          </p>

          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span>Bogura, Bangladesh</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-4">
            <a
              href="#contact"
              className="px-8 py-4 bg-[#d9534f] hover:bg-[#c7453f] text-white rounded-md font-semibold transition-colors shadow-lg shadow-rose-500/20"
            >
              Hire Me
            </a>

            <a
              href="/resume.pdf"
              download
              className="px-8 py-4 bg-transparent border-2 border-gray-300 hover:border-[#1b2a4a] text-[#1b2a4a] rounded-md font-semibold transition-colors"
            >
              Download CV
            </a>
          </div>

          <div className="flex items-center gap-4 mt-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4, scale: 1.1 }}
                className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#1b2a4a] hover:border-[#1b2a4a] transition-all duration-300"
              >
                <social.icon className="text-lg" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right Side - Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
            <div className="absolute -top-5 -right-5 w-full h-full rounded-full border-2 border-rose-300/50 -z-10" />

            <div className="relative w-full h-full rounded-full bg-[#2a2a2a] p-3 shadow-2xl">
=======
          </motion.div>

          <motion.p variants={rise} className="text-gray-500 text-lg max-w-xl leading-relaxed">
            I'm a Computer Science student who builds full-stack web apps with the MERN stack and is
            currently picking up Flutter for mobile development. Outside of coding, you'll usually find
            me solving problems on Codeforces or LeetCode.
          </motion.p>

          <motion.div variants={rise} className="flex flex-wrap items-center gap-4 mt-2">
            <Magnetic>
              <Link
                to="contact"
                smooth
                duration={600}
                className="btn-shine cursor-pointer inline-flex items-center px-8 py-4 bg-[#d9534f] hover:bg-[#c7453f] text-white rounded-full font-semibold transition-colors shadow-lg shadow-rose-500/30"
              >
                Hire Me
              </Link>
            </Magnetic>

            <Magnetic>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-white/60 backdrop-blur border border-gray-300 hover:border-[#1b2a4a] hover:bg-[#1b2a4a] hover:text-white text-[#1b2a4a] rounded-full font-semibold transition-all duration-300"
              >
                <FaDownload className="text-sm" />
                Download CV
              </a>
            </Magnetic>
          </motion.div>

          <motion.div variants={rise} className="flex items-center gap-3 mt-4">
            {socialLinks.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                whileHover={{ y: -4, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#1b2a4a] hover:border-[#1b2a4a] transition-colors duration-300"
              >
                <s.icon className="text-lg" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: portrait with orbit, floating tech badges and mouse parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          className="relative flex justify-center lg:justify-end"
        >
          <motion.div
            style={{ x: portraitX, y: portraitY }}
            className="relative w-72 h-72 sm:w-96 sm:h-96 xl:w-[28rem] xl:h-[28rem] 2xl:w-[32rem] 2xl:h-[32rem]"
          >
            {/* Rotating dashed orbit + counter-rotating thin ring */}
            <div className="absolute -inset-6 rounded-full border-2 border-dashed border-rose-300/60 animate-orbit">
              <span className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-rose-500 shadow-lg shadow-rose-500/40" />
            </div>
            <div className="absolute -inset-12 rounded-full border border-[#1b2a4a]/10 animate-orbit-rev">
              <span className="absolute top-1/2 -right-1.5 w-3 h-3 rounded-full bg-[#1b2a4a]" />
            </div>

            <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#2a2a2a] to-[#1b2a4a] p-3 shadow-2xl shadow-[#1b2a4a]/30">
>>>>>>> 9486d0ff (Redesign portfolio: full-width layout, hero animations, tech marquee, tilt cards; replace BMI Calculator with AddaLang)
              <div className="w-full h-full rounded-full overflow-hidden">
                <img
                  src="https://i.ibb.co.com/Dd8b2BN/IMG-1629.jpg"
                  alt="MD AL Amin Sarder"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

<<<<<<< HEAD
            <div className="absolute -bottom-3 -left-3 w-6 h-6 rounded-full bg-rose-500 shadow-lg" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
=======
            {badges.map((b, i) => (
              <BadgeChip key={i} {...b} mx={mx} my={my} />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <Link
        to="about"
        smooth
        duration={700}
        aria-label="Scroll to About section"
        className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer flex-col items-center gap-2 text-gray-400 hover:text-[#1b2a4a] transition-colors"
      >
        <span className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2">
          <span className="w-1 h-2 rounded-full bg-rose-500 animate-scroll-dot" />
        </span>
      </Link>
    </section>
  );
};

type ChipProps = (typeof badges)[number] & {
  mx: ReturnType<typeof useSpring>;
  my: ReturnType<typeof useSpring>;
};

const BadgeChip = ({ icon: Icon, color, pos, depth, delay, mx, my }: ChipProps) => {
  const x = useTransform(mx, [-0.5, 0.5], [depth, -depth]);
  const y = useTransform(my, [-0.5, 0.5], [depth * 0.7, -depth * 0.7]);
  return (
    <motion.div style={{ x, y }} className={`absolute ${pos} z-20`}>
      <div
        className="animate-float-y w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/90 backdrop-blur border border-white shadow-xl shadow-[#1b2a4a]/10 flex items-center justify-center"
        style={{ animationDelay: `${delay}s` }}
      >
        <Icon className="text-2xl sm:text-3xl" style={{ color }} />
      </div>
    </motion.div>
  );
};
>>>>>>> 9486d0ff (Redesign portfolio: full-width layout, hero animations, tech marquee, tilt cards; replace BMI Calculator with AddaLang)
