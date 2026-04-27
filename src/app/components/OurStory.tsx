import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Heart } from 'lucide-react';
import floralBg from './figma/Gemini_Generated_Image_gj7iowgj7iowgj7i (2).png';

import photo116673 from '../photos/1000098259.jpg';
import photo127792 from '../photos/1000127792.jpg';
import photo93396 from '../photos/1000093396.jpg';
import photo151452 from '../photos/1000151452.jpg';
import photo127764 from '../photos/1000127764.jpg';
import photo129013 from '../photos/1000129013.jpg';
import photo130843 from '../photos/anjali.JPG';

type TimelineItem = {
  date: string;
  title: string;
  location: string;
  significance: string;
  image: string;
  imageAlt: string;
};

const timeline: TimelineItem[] = [
  {
    date: 'June 20, 2025',
    title: 'Initial Introduction',
    location: 'Virtual',
    significance: 'Our families introduced us and we began getting to know each other.',
    image: photo93396,
    imageAlt: 'Anjali and Darshil',
  },
  {
    date: 'June 29, 2025',
    title: 'First Direct Contact',
    location: 'Instagram',
    significance: 'Darshil sent the first message to Anjali and they began connecting directly.',
    image: photo127792,
    imageAlt: 'Anjali and Darshil together',
  },
  {
    date: 'August 7-10, 2025',
    title: 'First Physical Meeting',
    location: 'California and Oregon Coast',
    significance: 'Our first in-person meeting became a memorable 4-day Highway 101 road trip.',
    image: photo127764,
    imageAlt: 'Couple by waterfall',
  },
  {
    date: 'September 26, 2025',
    title: 'First Visit to New Jersey',
    location: 'Fair Lawn, NJ',
    significance: 'Anjali met Darshil\'s family, celebrated Navratri, and deepened family ties.',
    image: photo129013,
    imageAlt: 'Traditional family moment',
  },
  {
    date: 'November 1, 2025',
    title: 'Goddhana Ceremony',
    location: 'Sacramento, CA',
    significance: 'Traditional family ceremony formally confirming the alliance.',
    image: photo129013,
    imageAlt: 'Ceremony celebration',
  },
  {
    date: 'December 12, 2025',
    title: 'Wedding Day',
    location: 'Fair Lawn, NJ',
    significance: 'We exchanged vows and rings with our families and started our married life.',
    image: photo151452,
    imageAlt: 'Wedding moment',
  },
];

export function OurStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <>
      <section ref={ref} className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={floralBg} alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white/80"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-4xl md:text-5xl text-gray-800 mb-4"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
            >
              Our Story
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-300"></div>
              <Heart className="w-6 h-6 text-purple-400 fill-purple-200" />
              <div className="h-px w-16 bg-gradient-to-r from-purple-300 to-transparent"></div>
            </div>
            <p
              className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              A short timeline of our journey from introduction to wedding day.
            </p>
          </motion.div>

          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-200 via-purple-300 to-purple-200 transform -translate-x-1/2"></div>

            {timeline.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={item.date + item.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="relative mb-16 md:mb-20"
                >
                  <div className={`md:grid md:grid-cols-2 md:gap-12 ${isLeft ? '' : 'md:flex-row-reverse'}`}>
                    <div className={`${isLeft ? 'md:text-right md:pr-12' : 'md:pl-12 md:col-start-2'}`}>
                      <div className="bg-white/90 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-purple-100/50 hover:shadow-xl transition-shadow duration-300 group">
                        <div className="mb-5 rounded-xl overflow-hidden shadow-md">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>

                        <div
                          className="text-xl text-purple-500 mb-2"
                          style={{ fontFamily: "'Great Vibes', cursive" }}
                        >
                          {item.date}
                        </div>

                        <h3
                          className="text-xl md:text-2xl text-gray-800 mb-3"
                          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
                        >
                          {item.title}
                        </h3>

                        <p
                          className="text-gray-700 mb-2"
                          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.05rem' }}
                        >
                          <span className="font-semibold text-gray-800">Location:</span> {item.location}
                        </p>

                        <p
                          className="text-gray-600 leading-relaxed"
                          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.05rem' }}
                        >
                          <span className="font-semibold text-gray-800">Significance:</span> {item.significance}
                        </p>

                        <div className={`mt-4 flex gap-1 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                          <span className="inline-block w-2 h-2 rounded-full bg-purple-200"></span>
                          <span className="inline-block w-2 h-2 rounded-full bg-purple-300"></span>
                          <span className="inline-block w-2 h-2 rounded-full bg-purple-400"></span>
                        </div>
                      </div>
                    </div>

                    <div className="hidden md:block absolute left-1/2 top-12 -translate-x-1/2">
                      <div className="relative">
                        <div className="w-5 h-5 rounded-full bg-purple-500 border-4 border-white shadow-lg"></div>
                        <div className="absolute -inset-2 rounded-full border-2 border-purple-200 animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-20 grid md:grid-cols-2 gap-12"
          >
            <div className="text-center group">
              <div className="relative inline-block mb-6">
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-purple-200 shadow-xl group-hover:border-purple-400 transition-colors duration-300">
                  <img
                    src={photo130843}
                    alt="Anjali"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -inset-3 rounded-full border-2 border-dashed border-purple-200/50"></div>
              </div>
              <h3
                className="text-3xl text-gray-800 mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Anjali
              </h3>
              <p
                className="text-purple-500 mb-4 text-lg"
                style={{ fontFamily: "'Great Vibes', cursive" }}
              >
                The Bride
              </p>
              <p
                className="text-gray-600 leading-relaxed max-w-sm mx-auto"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.05rem' }}
              >
                A graceful soul with a passion for art and culture, Anjali brings light and warmth to every moment.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative inline-block mb-6">
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-purple-200 shadow-xl group-hover:border-purple-400 transition-colors duration-300">
                  <img
                    src={photo116673}
                    alt="Darshil"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -inset-3 rounded-full border-2 border-dashed border-purple-200/50"></div>
              </div>
              <h3
                className="text-3xl text-gray-800 mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Darshil
              </h3>
              <p
                className="text-purple-500 mb-4 text-lg"
                style={{ fontFamily: "'Great Vibes', cursive" }}
              >
                The Groom
              </p>
              <p
                className="text-gray-600 leading-relaxed max-w-sm mx-auto"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.05rem' }}
              >
                A thoughtful gentleman with a love for adventure, Darshil\'s kind heart makes every day brighter.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="h-20"></section>
    </>
  );
}
