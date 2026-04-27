import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Calendar, MapPin, Navigation, Heart, ExternalLink } from 'lucide-react';
import photoHand from '../photos/image.png';

const MAPS_URL = 'https://www.google.com/maps?rlz=1C5GCEM_enUS1103US1110&gs_lcrp=EgZjaHJvbWUyBggAEEUYOdIBBzE5MmowajeoAgCwAgA&um=1&ie=UTF-8&fb=1&gl=us&sa=X&geocode=KeOknVBaT145Ma0yp_GGR4xK&daddr=Lambhvel+Rd,+opposite+Lambhvel+Hanumanji+Temple,+Anand,+Lambhvel,+Gujarat+387310,+India';

export function DateAndPhoto() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={photoHand}
                  alt="Darshil and Anjali"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative border */}
              <div className="absolute -inset-4 border-2 border-purple-200 rounded-2xl -z-10"></div>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 space-y-8"
          >
            <div>
              <h2
                className="text-4xl md:text-5xl text-gray-800 mb-4"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
              >
                Join Us in Celebration
              </h2>
              <p
                className="text-lg text-gray-600 leading-relaxed"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                We joyfully invite you to witness and celebrate the beginning of our forever as we exchange vows and unite our lives in love.
              </p>
            </div>

            {/* Date Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-to-br from-purple-50/80 via-white to-lavender-50 p-6 rounded-2xl shadow-md border border-purple-100/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-purple-300 to-purple-400 p-3 rounded-xl shadow-sm">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-purple-400 font-medium mb-1">Wedding Date</h3>
                  <p className="text-2xl text-gray-800" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}>28th January 2027</p>
                  <p className="text-gray-400 mt-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.05rem' }}>Thursday</p>
                </div>
              </div>
            </motion.div>

            {/* Venue Card with Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-gradient-to-br from-purple-50/80 via-white to-lavender-50 rounded-2xl shadow-md border border-purple-100/50 overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-purple-300 to-purple-400 p-3 rounded-xl shadow-sm">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xs uppercase tracking-widest text-purple-400 font-medium mb-1">Venue</h3>
                    <p className="text-2xl text-gray-800" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}>Bhagwati Greens</p>
                    <p className="text-gray-400 mt-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.05rem' }}>
                      Lambhvel Rd, Opp. Lambhvel Hanumanji Temple,<br/>Anand, Lambhvel, Gujarat 387310
                    </p>
                  </div>
                </div>

                {/* Get Directions Button */}
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 w-full py-3.5 px-6 bg-gradient-to-r from-purple-300 to-purple-400 hover:from-purple-400 hover:to-purple-500 text-white rounded-xl transition-all duration-300 shadow-sm hover:shadow-md group"
                >
                  <Navigation className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.1rem', fontWeight: 600 }}>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>

              {/* Embedded Map */}
              <div className="relative h-48 w-full border-t border-purple-100/30">
                <iframe
                  title="Bhagwati Greens Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.5!2d72.9477!3d22.5481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e574f509da4e3%3A0x4a8c4786f1a732ad!2sLambhvel%20Rd%2C%20Anand%2C%20Gujarat%20387310%2C%20India!5e0!3m2!1sen!2sus!4v1700000000000"
                  className="absolute inset-0 w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                {/* Map overlay gradient for aesthetic blending */}
                <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-white to-transparent pointer-events-none"></div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative flourish */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex items-center justify-center gap-3 mt-16"
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-purple-200"></div>
          <Heart className="w-5 h-5 text-purple-300 fill-purple-100" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-purple-200"></div>
        </motion.div>
      </div>
    </section>
  );
}
