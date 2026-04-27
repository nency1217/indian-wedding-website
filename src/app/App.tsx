import { useState } from 'react';
import { Hero } from './components/Hero';
import { Navigation } from './components/Navigation';
import { DateAndPhoto } from './components/DateAndPhoto';
import { OurStory } from './components/OurStory';
import { Gallery } from './components/Gallery';
import { WeddingEvents } from './components/WeddingEvents';
import { RSVP } from './components/RSVP';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Hero />;
      case 'date':
        return <DateAndPhoto />;
      case 'story':
        return <OurStory />;
      case 'gallery':
        return <Gallery />;
      case 'events':
        return <WeddingEvents />;
      case 'rsvp':
        return <RSVP />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      {activeTab === 'home' ? (
        <>
          <Hero />
          <div id="content" className="pt-8">
            <DateAndPhoto />
          </div>
        </>
      ) : (
        <div id="content" className="pt-20">
          {renderContent()}
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <p className="text-4xl" style={{ fontFamily: "'Alex Brush', cursive" }}>Darshil & Anjali</p>
          <p 
            className="text-gray-300 text-xl font-bold" 
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            28th January 2027 • Bhagwati Greens, Anand, Gujarat
          </p>

          <div className="pt-6 border-t border-gray-800">
            <p 
              className="text-lg text-gray-400 font-bold" 
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              With love and gratitude, we look forward to celebrating with you
            </p>
          </div>
        </div>
      </footer>

      <Toaster position="top-center" />
    </div>
  );
}
