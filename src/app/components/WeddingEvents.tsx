import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Music, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const events = [
  {
    id: 1,
    name: 'Haldi Ceremony',
    date: 'January 27, 2027',
    time: '10:00 AM - 12:00 PM',
    venue: 'Bhagwati Greens, Anand, Gujarat',
    description: 'A vibrant and joyous celebration where turmeric paste is applied to the bride and groom. This sacred ritual is believed to bless the couple with prosperity and ward off evil. Join us in this colorful tradition filled with laughter, music, and the warm glow of family and friends.',
    image: 'https://images.unsplash.com/photo-1762709118823-7fe9c9afa8ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjBtYXJpZ29sZCUyMHN0YWdlJTIwc2V0dXAlMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc3MTA5MzEyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Sparkles,
    color: 'from-yellow-500 to-orange-500',
    bgColor: 'from-yellow-50 to-orange-50',
  },
  {
    id: 2,
    name: 'Sangeet Night',
    date: 'January 27, 2027',
    time: '7:00 PM - 11:00 PM',
    venue: 'Bhagwati Greens, Anand, Gujarat',
    description: 'An electrifying night of music, dance, and celebration! Watch as both families showcase their talent through choreographed performances. This is the night where we dance away into the dawn, celebrating love with beats that make our hearts sing. Dress in your finest and get ready to groove!',
    image: 'https://images.unsplash.com/photo-1765870107155-381b587731c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMHN0YWdlJTIwbGlnaHRzJTIwZWxlZ2FudCUyMHNldHVwfGVufDF8fHx8MTc3MTA5MzEzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Music,
    color: 'from-purple-500 to-pink-500',
    bgColor: 'from-purple-50 to-pink-50',
  },
  {
    id: 3,
    name: 'Wedding Ceremony',
    date: 'January 28, 2027',
    time: '10:00 AM - 2:00 PM',
    venue: 'Bhagwati Greens, Anand, Gujarat',
    description: 'The moment we\'ve all been waiting for! Witness Darshil and Anjali take their sacred vows under a beautifully decorated mandap. This traditional Hindu ceremony will unite two souls and two families in the presence of divine blessings and cherished loved ones.',
    image: 'https://images.unsplash.com/photo-1758467745965-00ca240b1224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWphc3RoYW4lMjBwYWxhY2UlMjBjb3VydHlhcmQlMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzcxMDkzMTMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Heart,
    color: 'from-red-500 to-rose-500',
    bgColor: 'from-red-50 to-rose-50',
  },
];

export function WeddingEvents() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">Wedding Events (Final Details To Be Updated Soon)</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Two days of love, laughter, and unforgettable moments
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="space-y-12 lg:space-y-20">
          {events.map((event, index) => {
            const Icon = event.icon;
            const isReverse = index % 2 === 1;
            
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  isReverse ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div className={`${isReverse ? 'lg:order-2' : ''}`}>
                  <div className="relative group">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                      <ImageWithFallback
                        src={event.image}
                        alt={event.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    {/* Decorative gradient overlay on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${event.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl`}></div>
                    
                    {/* Decorative border */}
                    <div className="absolute -inset-4 border-2 border-purple-100 rounded-2xl -z-10"></div>
                  </div>
                </div>

                {/* Content */}
                <div className={`space-y-6 ${isReverse ? 'lg:order-1' : ''}`}>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4">
                    <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br ${event.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl md:text-4xl font-serif text-gray-800">{event.name}</h3>
                  </div>

                  {/* Event Details */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm uppercase tracking-wider text-gray-500">Date</p>
                        <p className="text-gray-800 font-medium">{event.date}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm uppercase tracking-wider text-gray-500">Time</p>
                        <p className="text-gray-800 font-medium">{event.time}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm uppercase tracking-wider text-gray-500">Venue</p>
                        <p className="text-gray-800 font-medium">{event.venue}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className={`bg-gradient-to-br ${event.bgColor} p-6 rounded-xl border border-purple-100`}>
                    <p className="text-gray-700 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  {/* Dress Code Tag */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">Dress Code:</span>
                    <span className={`px-4 py-1.5 bg-gradient-to-r ${event.color} text-white rounded-full text-sm font-medium`}>
                      {event.id === 1 ? 'Bright & Colorful' : event.id === 2 ? 'Festive Attire' : 'Traditional Indian'}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 md:p-12 rounded-2xl border border-purple-100 max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              We can't wait to celebrate these precious moments with you! Each ceremony holds special meaning in our hearts, and having you there will make it even more memorable.
            </p>
            <p className="text-purple-600 font-medium">
              See you in Bhagwati Greens! 💜
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
