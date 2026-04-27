import { motion } from 'motion/react';
import { ChevronDown, MapPin } from 'lucide-react';
import { Countdown } from './Countdown';
import floralBg from './figma/Gemini_Generated_Image_gj7iowgj7iowgj7i (2).png';

export function Hero() {
  const scrollToContent = () => {
    const element = document.getElementById('content');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floral Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={floralBg}
          alt=""
          className="w-full h-full object-cover"
        />
        {/* Soft overlay to ensure text readability */}
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px]"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 text-center px-4 py-20 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Decorative "We're getting married" script */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-2xl md:text-3xl text-purple-600"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            We're Getting Married
          </motion.p>

          {/* Names */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-6xl md:text-8xl lg:text-9xl tracking-wide text-gray-800"
              style={{ fontFamily: "'Parisienne', cursive", fontWeight: 400 }}
            >
              Darshil <span className="text-purple-500" style={{ fontSize: '0.8em' }}>&</span> Anjali
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="flex items-center justify-center gap-4"
            >
              <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
              <svg width="20" height="20" viewBox="0 0 20 20" className="text-purple-400">
                <path d="M10 2l2.5 5.5L18 8.5l-4 4 1 6-5-2.5-5 2.5 1-6-4-4 5.5-1z" fill="currentColor" opacity="0.7" />
              </svg>
              <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
            </motion.div>
          </div>

          {/* Date & Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="space-y-3"
          >
            <p className="text-2xl md:text-3xl text-gray-700" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
              28<sup className="text-base">th</sup> January 2027
            </p>
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <MapPin className="w-4 h-4 text-purple-500" />
              <p className="text-lg md:text-xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
                Bhagwati Greens • Anand, Gujarat
              </p>
            </div>
          </motion.div>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="pt-8"
          >
            <Countdown />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.3 }}
              className="mt-4 text-sm uppercase tracking-[0.3em] text-gray-500"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Days Until Forever
            </motion.p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToContent}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-gray-500 hover:text-purple-600 transition-colors"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.button>
    </section>
  );
}
