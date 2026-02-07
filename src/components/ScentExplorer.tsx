import { useState } from 'react';
import { Droplet, Flower, TreePine } from 'lucide-react';

const fragranceNotes = {
  top: {
    title: 'Top Notes',
    description: 'First impression, lasts 15-30 minutes',
    notes: ['Bergamot', 'Lemon', 'Pink Pepper'],
    icon: Droplet
  },
  heart: {
    title: 'Heart Notes',
    description: 'The soul of the fragrance, lasts 3-4 hours',
    notes: ['Rose', 'Jasmine', 'Violet'],
    icon: Flower
  },
  base: {
    title: 'Base Notes',
    description: 'The foundation, lasts 5-8 hours',
    notes: ['Oud', 'Vanilla', 'Amber', 'Musk'],
    icon: TreePine
  }
};

export function ScentExplorer() {
  const [activeNote, setActiveNote] = useState<'top' | 'heart' | 'base' | null>(null);

  return (
    <section className="py-24 lg:py-32 px-8 bg-[#F5F2ED]">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#C5A059] tracking-[0.2em] text-sm mb-6 uppercase">
            Fragrance Anatomy
          </p>
          <h2>The Fragrance Pyramid.</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-12 border border-[#1A1A1A]/5">
            {/* Pyramid Visualization */}
            <div className="flex flex-col items-center gap-8 mb-12">
              {(Object.keys(fragranceNotes) as Array<'top' | 'heart' | 'base'>).map((level, index) => {
                const note = fragranceNotes[level];
                const Icon = note.icon;
                const isActive = activeNote === level;
                
                return (
                  <div 
                    key={level}
                    className="w-full"
                    style={{ maxWidth: `${100 - index * 15}%` }}
                  >
                    <button
                      onClick={() => setActiveNote(isActive ? null : level)}
                      className={`w-full p-6 rounded-lg transition-all duration-300 text-left ${
                        isActive 
                          ? 'bg-[#C5A059] text-white shadow-lg scale-105' 
                          : 'bg-[#F5F2ED] hover:bg-[#1A1A1A]/5 border border-[#1A1A1A]/10'
                      }`}
                    >
                      <div className="flex items-center gap-4 mb-2">
                        <Icon size={24} className={isActive ? 'text-white' : 'text-[#C5A059]'} />
                        <h3 className={`text-xl ${isActive ? 'text-white' : 'text-[#1A1A1A]'}`}>
                          {note.title}
                        </h3>
                      </div>
                      <p className={`text-sm ${isActive ? 'text-white/80' : 'text-[#1A1A1A]/60'}`}>
                        {note.description}
                      </p>
                    </button>
                    
                    {/* Connector Line */}
                    {index < 2 && (
                      <div className="w-0.5 h-6 bg-[#C5A059]/30 mx-auto" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Detailed Notes */}
            {activeNote && (
              <div className="border-t border-[#1A1A1A]/10 pt-8 animate-fadeIn">
                <h4 className="text-lg mb-4 text-[#1A1A1A]">
                  {fragranceNotes[activeNote].title} Ingredients:
                </h4>
                <div className="flex flex-wrap gap-3">
                  {fragranceNotes[activeNote].notes.map((note) => (
                    <span 
                      key={note}
                      className="bg-[#C5A059]/10 text-[#1A1A1A] px-4 py-2 rounded-full text-sm"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {!activeNote && (
              <div className="text-center text-[#1A1A1A]/60">
                <p>Click on each layer to explore the notes</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
