import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';

const projects = [
  {
    id: 1,
    title: 'Skyline Financial Tower',
    category: 'Commercial',
    location: 'Mumbai, India',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop',
    desc: 'A 45-story commercial skyscraper featuring sustainable glass facades and earthquake-resistant steel framing.'
  },
  {
    id: 2,
    title: 'Azure Luxury Residences',
    category: 'Residential',
    location: 'Pune, India',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop',
    desc: 'Premium apartment complex with integrated smart home technology and infinity rooftop pools.'
  },
  {
    id: 3,
    title: 'Grand River Bridge',
    category: 'Infrastructure',
    location: 'Surat, India',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop',
    desc: 'A 2km suspension bridge engineered to withstand high wind loads and heavy commercial traffic.'
  },
  {
    id: 4,
    title: 'TechHub Innovation Center',
    category: 'Commercial',
    location: 'Bengaluru, India',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop',
    desc: 'Modern collaborative workspace with open-plan structural beams and maximum natural light.'
  },
  {
    id: 5,
    title: 'Metro Line Extension',
    category: 'Infrastructure',
    location: 'Delhi, India',
    image: 'https://images.unsplash.com/photo-1568644396922-5c3bfae12521?q=80&w=1000&auto=format&fit=crop',
    desc: 'Underground tunnel engineering and reinforced concrete station construction.'
  },
  {
    id: 6,
    title: 'Serenity Villa Estate',
    category: 'Residential',
    location: 'Goa, India',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop',
    desc: 'Exclusive private villas featuring minimalist architecture and eco-friendly materials.'
  }
];

const categories = ['All', 'Commercial', 'Residential', 'Infrastructure'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter(project => 
    activeCategory === 'All' ? true : project.category === activeCategory
  );

  return (
    <PageWrapper>
      <section className="min-h-screen pt-32 pb-24 bg-slate-950 text-white">
        <div className="container mx-auto px-6">
          
          {/* Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Legacy</span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              Explore our diverse portfolio of structural masterpieces. From towering commercial skyscrapers to robust civil infrastructure, every project is built on a foundation of precision.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category 
                    ? 'text-slate-950 font-bold' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {activeCategory === category && (
                  <motion.div
                    layoutId="active-filter"
                    className="absolute inset-0 bg-amber-400 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            ))}
          </motion.div>

          {/* Animated Project Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, type: "spring" }}
                  className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 cursor-pointer h-[400px]"
                >
                  <div className="absolute inset-0 w-full h-full">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                  </div>

                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="mb-auto flex justify-between items-start">
                      <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                        {project.category}
                      </span>
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 15 }}
                        className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <ExternalLink className="w-5 h-5 text-white" />
                      </motion.div>
                    </div>

                    <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                      <div className="flex items-center text-amber-400 mb-3 text-sm">
                        <MapPin className="w-4 h-4 mr-1" />
                        {project.location}
                      </div>
                      <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-3">
                        {project.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>
    </PageWrapper>
  );
}