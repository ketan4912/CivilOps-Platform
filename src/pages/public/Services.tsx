import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, PenTool, Layers, ShieldCheck, Cpu, Compass, Building } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Button } from '../../components/ui/Button';
import { Link } from 'react-router-dom';

const servicesList = [
  {
    id: 'architectural-design',
    icon: PenTool,
    title: 'Architectural & 3D Design',
    subtitle: 'From concept sketches to high-fidelity immersive renderings.',
    description: 'We blend aesthetic brilliance with spatial functionality. Using cutting-edge BIM (Building Information Modeling) and 3D visualization, we let you walk through your structure before a single brick is laid.',
    features: ['Photorealistic 3D Renderings', 'BIM Coordination', 'Interior Space Planning', 'Sustainable Green Building Design']
  },
  {
    id: 'structural-engineering',
    icon: Layers,
    title: 'Structural Engineering',
    subtitle: 'Uncompromising safety and foundational calculations.',
    description: 'Our certified structural engineers provide rigorous load testing, seismic analysis, and foundation design to ensure your asset withstands the harshest environmental extremes.',
    features: ['Seismic & Wind Load Analysis', 'Foundation & Retaining Wall Design', 'Steel & Concrete Frameworks', 'Structural Integrity Audits']
  },
  {
    id: 'project-management',
    icon: ShieldCheck,
    title: 'Turnkey Project Management',
    subtitle: 'End-to-end execution, budget optimization, and oversight.',
    description: 'We take the stress out of construction. From procurement and subcontractor coordination to daily safety compliance, our project managers keep your timeline on track.',
    features: ['Real-time Progress Tracking', 'Budget & Cost Control', 'Vendor & Subcontractor Management', 'Strict OSHA Safety Compliance']
  },
  {
    id: 'smart-infrastructure',
    icon: Cpu,
    title: 'Smart Infrastructure & Civil Works',
    subtitle: 'Roadways, bridges, and modern municipal engineering.',
    description: 'Designing the arteries of modern society. We handle large-scale civil works including drainage systems, pavement engineering, and municipal utility layouts.',
    features: ['Drainage & Stormwater Management', 'Road & Pavement Engineering', 'Site Grading & Surveying', 'Utility Grid Integration']
  }
];

export default function Services() {
  return (
    <PageWrapper>
      <section className="min-h-screen pt-32 pb-24 bg-slate-950 text-white">
        <div className="container mx-auto px-6">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Expertise</span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              Comprehensive civil engineering services backed by advanced technology, strict compliance, and decades of field mastery.
            </p>
          </motion.div>

          {/* Detailed Service Cards */}
          <div className="space-y-12">
            {servicesList.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 hover:border-amber-500/50 transition-all duration-300 relative overflow-hidden group"
              >
                {/* Background Glow on Hover */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-amber-500/10 transition-colors duration-500" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                  
                  {/* Left Column: Icon & Titles */}
                  <div className="lg:col-span-5">
                    <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center justify-center mb-6">
                      <service.icon className="h-8 w-8 text-amber-400" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2">{service.title}</h2>
                    <p className="text-amber-400/90 font-medium text-sm mb-4">{service.subtitle}</p>
                    <p className="text-slate-400 leading-relaxed">{service.description}</p>
                  </div>

                  {/* Right Column: Features Checklist */}
                  <div className="lg:col-span-7 bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6 md:p-8">
                    <h3 className="text-sm font-semibold tracking-wider text-slate-300 uppercase mb-6 flex items-center gap-2">
                      <Compass className="w-4 h-4 text-amber-400" /> Core Capabilities
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                          <span className="text-slate-300 text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-800/80 flex justify-end">
                      <Link to="/login">
                        <Button className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl px-6">
                          Request Consultation <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </PageWrapper>
  );
}

