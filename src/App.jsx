import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Power, Settings, Cloud, Users, Heart, Star, Menu, X, Sparkles, ChevronUp } from 'lucide-react';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// --- Component: Feature Card (UNMODIFIED) ---
const FeatureCard = ({ icon: Icon, title, description, color }) => {
  // Explicitly map color prop to full class names for Tailwind compiler detection
  const colorClasses = {
    blue: {
      shadow: 'hover:shadow-blue-500/50',
      border: 'border-blue-500',
      text: 'text-blue-400',
    },
    sky: {
      shadow: 'hover:shadow-sky-400/50',
      border: 'border-sky-400',
      text: 'text-sky-400',
    },
    cyan: {
      shadow: 'hover:shadow-cyan-400/50',
      border: 'border-cyan-400',
      text: 'text-cyan-400',
    },
    indigo: {
      shadow: 'hover:shadow-indigo-500/50',
      border: 'border-indigo-500',
      text: 'text-indigo-400',
    },
    slate: {
      shadow: 'hover:shadow-slate-400/50',
      border: 'border-slate-400',
      text: 'text-slate-400',
    },
    gray: {
      shadow: 'hover:shadow-gray-400/50',
      border: 'border-gray-400',
      text: 'text-gray-400',
    },
  };

  const { shadow, border, text } = colorClasses[color] || {};

  return (
    <div className={`
            feature-card bg-gradient-to-br from-slate-800/80 to-gray-900/80 p-8 rounded-xl 
            shadow-2xl backdrop-blur-sm transition duration-300 hover:scale-[1.02] 
            border-t-4 
            ${shadow} ${border}
        `}>
      <Icon className={`h-12 w-12 mb-4 ${text}`} />
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </div>
  );
};

// --- Component: Testimonial Card (UNMODIFIED) ---
const TestimonialCard = ({ quote, name, title }) => (
  <div className="testimonial-card bg-gradient-to-br from-blue-700 to-sky-700 p-8 rounded-xl shadow-2xl text-center border-b-8 border-sky-400">
    <Star className="h-6 w-6 text-yellow-300 mx-auto mb-4" fill="currentColor" />
    <p className="text-xl italic mb-6">"{quote}"</p>
    <p className="font-bold text-lg">{name}</p>
    <p className="text-sm text-gray-200">{title}</p>
  </div>
);

// --- Component: Go To Top Button (UNMODIFIED) ---
const GoToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (typeof window !== 'undefined' && window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    gsap.to(window, {
      duration: 1.2,
      scrollTo: 0,
      ease: 'power3.out'
    });
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', toggleVisibility);
      return () => {
        window.removeEventListener('scroll', toggleVisibility);
      };
    }
  }, []);

  return (
    <button
      onClick={scrollToTop}
      className={`
                fixed bottom-8 right-8 p-4 rounded-full 
                bg-blue-600 text-white shadow-lg 
                hover:bg-blue-700 transition-opacity duration-300 
                z-40 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 cursor-pointer
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
            `}
    >
      <ChevronUp className="h-6 w-6" />
    </button>
  );
};

// --- Main Landing Page Component (UPDATED) ---
function LandingPage() {
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const howItWorksRef = useRef(null);
  const testimonialsRef = useRef(null);
  const ctaRef = useRef(null);
  const gradientRef = useRef(null);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ==========================================================
  // NEW: SCROLL HANDLER FUNCTION
  // ==========================================================
  const handleNavClick = (e, targetId) => {
    e.preventDefault(); // Stop the default anchor jump

    // Close the mobile menu if it's open
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }

    // Use GSAP's ScrollToPlugin for the smooth animation
    gsap.to(window, {
      duration: 1.2,
      scrollTo: targetId, // Use the ID (e.g., '#features')
      ease: 'power3.out',
      // Optional offset for the fixed navbar or section padding
      // offset: () => -document.querySelector('.nav-bar').offsetHeight 
    });
  };

  // ==========================================================
  // GSAP ANIMATION LOGIC (UNMODIFIED)
  // ==========================================================
  useEffect(() => {
    // Cleanup old ScrollTriggers
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    gsap.killTweensOf('*');

    // 1. Animated Background Shape 
    gsap.to(gradientRef.current, {
      duration: 30,
      x: '20%',
      y: '10%',
      rotation: 360,
      ease: 'none',
      repeat: -1,
      yoyo: true,
    });

    // 2. Hero Section 
    if (heroRef.current) {
      const q = gsap.utils.selector(heroRef.current);
      const elementsToAnimate = [q('.nav-bar'), q('.hero-title'), q('.hero-tagline'), q('.hero-button')];
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(elementsToAnimate, { opacity: 0, y: 50 }, { opacity: 1, y: 0, stagger: 0.15, duration: 1 });
    }

    // --- SCROLLTRIGGER BATCH: STARTING AT 'top 50%' ---

    // 3. Features Section 
    if (featuresRef.current) {
      const featureCards = featuresRef.current.querySelectorAll('.feature-card');
      gsap.set(featureCards, { opacity: 0, y: 80 });

      ScrollTrigger.batch(featureCards, {
        onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.2, duration: 1, ease: 'back.out(1.1)' }),
        onLeaveBack: batch => gsap.to(batch, { opacity: 0, y: 80, stagger: 0.2, duration: 0.5, ease: 'power2.in' }),
        start: 'top 50%',
        toggleActions: 'play none none reverse',
      });
    }

    // 4. How It Works Section 
    if (howItWorksRef.current) {
      const howItWorksSteps = howItWorksRef.current.querySelectorAll('.how-it-works-step');
      gsap.set(howItWorksSteps, { opacity: 0, x: -100 });

      ScrollTrigger.batch(howItWorksSteps, {
        onEnter: batch => gsap.to(batch, { opacity: 1, x: 0, stagger: 0.3, duration: 1, ease: 'power3.out' }),
        onLeaveBack: batch => gsap.to(batch, { opacity: 0, x: -100, stagger: 0.3, duration: 0.5, ease: 'power2.in' }),
        start: 'top 50%',
        toggleActions: 'play none none reverse',
      });
    }

    // 5. Testimonials Section 
    if (testimonialsRef.current) {
      const testimonialCards = testimonialsRef.current.querySelectorAll('.testimonial-card');
      gsap.set(testimonialCards, { opacity: 0, scale: 0.8 });

      ScrollTrigger.batch(testimonialCards, {
        onEnter: batch => gsap.to(batch, { opacity: 1, scale: 1, stagger: 0.2, duration: 0.8, ease: 'back.out(1.7)' }),
        onLeaveBack: batch => gsap.to(batch, { opacity: 0, scale: 0.8, stagger: 0.2, duration: 0.4, ease: 'power2.in' }),
        start: 'top 50%',
        toggleActions: 'play none none reverse',
      });
    }

    // 6. CTA Section 
    if (ctaRef.current) {
      const ctaElements = ctaRef.current.querySelectorAll('h2, p, button');
      gsap.set(ctaElements, { opacity: 0, y: 50 });

      ScrollTrigger.batch(ctaElements, {
        onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out' }),
        onLeaveBack: batch => gsap.to(batch, { opacity: 0, y: 50, stagger: 0.15, duration: 0.4, ease: 'power2.in' }),
        start: 'top 50%',
        toggleActions: 'play none none reverse',
      });
    }

    return () => {
      // Cleanup
      gsap.killTweensOf('*');
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // ==========================================================
  // DATA AND JSX STRUCTURE
  // ==========================================================
  const featuresData = [
    { icon: Power, title: "Blazing Fast Performance", description: "Engineered for speed, our platform delivers unparalleled responsiveness.", color: "blue" },
    { icon: Settings, title: "Fully Customizable", description: "Tailor every aspect to fit your brand's unique identity and workflow.", color: "sky" },
    { icon: Cloud, title: "Scalable Cloud Infrastructure", description: "Grow without limits on our robust and reliable global cloud network.", color: "cyan" },
    { icon: Users, title: "Seamless Collaboration", description: "Empower your team with intuitive tools for effective teamwork.", color: "indigo" },
    { icon: Heart, title: "User-Centric Experience", description: "Crafted with love to ensure an enjoyable and productive journey for everyone.", color: "slate" },
    { icon: Sparkles, title: "Cutting-Edge Innovation", description: "Always evolving with the latest technologies to keep you ahead.", color: "gray" },
  ];

  const testimonialsData = [
    { quote: "Our workflow has been revolutionized! The intuitive interface and powerful features are a game-changer.", name: "Jane Doe", title: "CEO, Tech Solutions" },
    { quote: "Absolutely incredible platform. The speed and customization options allowed us to launch faster than ever.", name: "John Smith", title: "CTO, Creative Agency" },
    { quote: "Support is fantastic, and the product itself is top-notch. Highly recommend for any growing business.", name: "Sarah Lee", title: "Founder, Startup Hub" },
  ];

  return (
    // Global Background: Deep Navy/Slate
    <div className="bg-gradient-to-br from-slate-950 to-blue-950 min-h-screen text-white font-sans overflow-x-hidden">

      {/* Mobile Menu (UPDATED) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-95 z-50 flex flex-col items-center justify-center space-y-8 text-3xl font-bold">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-8 right-8 text-white hover:text-sky-400 transition"
          >
            <X className="h-10 w-10" />
          </button>
          {/* Apply handleNavClick to mobile links */}
          <a href="#features" onClick={(e) => handleNavClick(e, '#features')} className="hover:text-sky-400 transition">Features</a>
          <a href="#how-it-works" onClick={(e) => handleNavClick(e, '#how-it-works')} className="hover:text-sky-400 transition">How It Works</a>
          <a href="#testimonials" onClick={(e) => handleNavClick(e, '#testimonials')} className="hover:text-sky-400 transition">Testimonials</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="hover:text-sky-400 transition">Contact</a>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* 1. HERO SECTION */}
      {/* ---------------------------------------------------- */}
      <header ref={heroRef} className="relative pt-8 pb-48 px-4 sm:px-8 bg-gradient-to-br from-slate-800 to-blue-900 overflow-hidden">
        {/* Animated Background Shapes ... (omitted for brevity) */}
        <div
          ref={gradientRef}
          className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-blue-500 opacity-20 blur-3xl transform -translate-x-1/2 -translate-y-1/2"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(59, 130, 246, 0.7) 0%, rgba(37, 99, 235, 0.0) 70%)',
          }}
        ></div>
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-sky-500 opacity-20 blur-3xl transform translate-x-1/2 -translate-y-1/2"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(14, 165, 233, 0.7) 0%, rgba(7, 89, 133, 0.0) 70%)',
          }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-30"></div>

        {/* Navbar (UPDATED) */}
        <nav className="nav-bar relative z-20 flex justify-between items-center max-w-7xl mx-auto mb-24">
          <div className="text-3xl font-extrabold text-sky-400 tracking-wide">MagicSpell</div>
          <div className="hidden md:flex space-x-10 text-gray-200 font-semibold text-lg">
            {/* Apply handleNavClick to desktop links */}
            <a href="#features" onClick={(e) => handleNavClick(e, '#features')} className="hover:text-sky-400 transition-colors duration-300">Features</a>
            <a href="#how-it-works" onClick={(e) => handleNavClick(e, '#how-it-works')} className="hover:text-sky-400 transition-colors duration-300">How It Works</a>
            <a href="#testimonials" onClick={(e) => handleNavClick(e, '#testimonials')} className="hover:text-sky-400 transition-colors duration-300">Testimonials</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="hover:text-sky-400 transition-colors duration-300">Contact</a>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden relative z-50 text-gray-200 hover:text-sky-400 transition"
          >
            <Menu className="h-8 w-8" />
          </button>
        </nav>

        {/* Hero Content */}
        <div className="relative z-20 text-center max-w-5xl mx-auto">
          <h1 className="hero-title text-7xl sm:text-9xl font-extrabold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-sky-400">
            Unleash Your <br /><span className="block mt-2">Creative Vision</span>
          </h1>
          <p className="hero-tagline text-2xl sm:text-3xl text-blue-200 mb-12 max-w-3xl mx-auto">
            The ultimate platform engineered for innovators, creators, and leaders.
          </p>
          <button
            className="hero-button bg-gradient-to-r from-blue-500 to-sky-600 hover:from-blue-600 hover:to-sky-700 text-white font-extrabold py-5 px-12 rounded-full text-2xl transition duration-300 shadow-2xl transform hover:scale-105 hover:shadow-blue-500/50"
            // Assuming this CTA button scrolls to #features or similar
            onClick={(e) => handleNavClick(e, '#features')}
          >
            Get Started Free
          </button>
        </div>
      </header>

      {/* ---------------------------------------------------- */}
      {/* 2. FEATURES SECTION ... (omitted for brevity) */}
      {/* ---------------------------------------------------- */}
      <section id="features" ref={featuresRef} className="py-28 px-4 sm:px-8 bg-gradient-to-br from-gray-900 to-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-extrabold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-sky-300 to-blue-300 p-2">
            Powerful Features at Your Fingertips
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {featuresData.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 3. HOW IT WORKS SECTION ... (omitted for brevity) */}
      {/* ---------------------------------------------------- */}
      <section id="how-it-works" ref={howItWorksRef} className="py-28 px-4 sm:px-8 bg-gradient-to-br from-slate-900 to-blue-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-extrabold text-center mb-20 bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-sky-300 p-2">
            Your Journey to Success, Simplified
          </h2>
          <div className="relative grid md:grid-cols-3 gap-16 items-start">
            {/* Connector Lines */}
            <div className="absolute hidden md:block w-full top-1/2 left-0 -translate-y-1/2">
              <div className="h-1 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-30"></div>
            </div>
            <div className="how-it-works-step text-center relative z-10">
              <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-6 shadow-xl transform transition-transform duration-300 hover:scale-110 border-4 border-white/10">
                <span className="text-4xl font-bold">1</span>
              </div>
              <h3 className="text-3xl font-bold mb-4 text-blue-300">Sign Up</h3>
              <p className="text-gray-300 text-lg max-w-sm mx-auto">Quick and easy registration to unlock all powerful features instantly.</p>
            </div>
            <div className="how-it-works-step text-center relative z-10">
              <div className="w-20 h-20 rounded-full bg-sky-600 flex items-center justify-center mx-auto mb-6 shadow-xl transform transition-transform duration-300 hover:scale-110 border-4 border-white/10">
                <span className="text-4xl font-bold">2</span>
              </div>
              <h3 className="text-3xl font-bold mb-4 text-sky-300">Build & Customize</h3>
              <p className="text-gray-300 text-lg max-w-sm mx-auto">Use our intuitive tools and templates to create exactly what you envision.</p>
            </div>
            <div className="how-it-works-step text-center relative z-10">
              <div className="w-20 h-20 rounded-full bg-cyan-600 flex items-center justify-center mx-auto mb-6 shadow-xl transform transition-transform duration-300 hover:scale-110 border-4 border-white/10">
                <span className="text-4xl font-bold">3</span>
              </div>
              <h3 className="text-3xl font-bold mb-4 text-cyan-300">Launch & Grow</h3>
              <p className="text-gray-300 text-lg max-w-sm mx-auto">Deploy with confidence and watch your project flourish with our insights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 4. TESTIMONIALS SECTION ... (omitted for brevity) */}
      {/* ---------------------------------------------------- */}
      <section id="testimonials" ref={testimonialsRef} className="py-28 px-4 sm:px-8 bg-gradient-to-br from-blue-900 to-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-extrabold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-blue-300 p-2">
            What Our Users Say
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {testimonialsData.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 5. CALL TO ACTION / FOOTER SECTION (UPDATED) */}
      {/* ---------------------------------------------------- */}
      <footer id="contact" ref={ctaRef} className="py-28 px-4 sm:px-8 bg-gradient-to-br from-slate-900 to-gray-900 text-center relative z-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 p-2">
            Ready to Transform Your Ideas?
          </h2>
          <p className="text-xl text-sky-200 mb-10 max-w-2xl mx-auto">
            Join the future of innovation. Our dedicated team is here to help you every step of the way.
          </p>
          <button
            className="hero-button bg-gradient-to-r from-blue-500 to-sky-600 hover:from-blue-600 hover:to-sky-700 text-white font-extrabold py-4 px-10 rounded-full text-xl transition duration-300 transform hover:scale-105 shadow-xl hover:shadow-blue-500/50"
            // Apply handleNavClick to the CTA button
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Contact Our Sales Team
          </button>
        </div>

        <div className="mt-20 border-t border-gray-700 pt-10 text-gray-400">
          <p className="text-sm">&copy; {new Date().getFullYear()} Nexus.AI. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </footer>

      {/* 6. GO TO TOP BUTTON */}
      <GoToTopButton />

    </div>
  );
}

export default LandingPage;