import { motion } from 'framer-motion';
import { ArrowRight, Building2, HardHat, Ruler, PenTool, Layers, ShieldCheck } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Button } from '../../components/ui/Button';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.jpg';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0, 0, 0.58, 1] as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20 overflow-hidden bg-slate-950 text-white">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0 bg-slate-950">
          <div className="absolute inset-0 md:left-1/4 lg:left-1/3">
            <img 
              src={logo} 
              alt="Construction Logo" 
              className="w-full h-full object-cover object-right opacity-35" 
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-900/10" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl py-12"
          >
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6 text-white">
              Engineering the <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">Future of Infrastructure.</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              Premium structural design, architectural planning, and construction consultancy. We transform visionary concepts into enduring realities with unmatched precision.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <Link to="/services">
                <Button size="lg" className="w-full sm:w-auto bg-sky-600 hover:bg-sky-500 text-white font-medium px-6 py-3 rounded-lg shadow-lg">
                  Explore Services <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-slate-700 hover:bg-slate-800 px-6 py-3 rounded-lg">
                  View Portfolio
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-900 text-slate-100">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: Ruler, title: 'Precision Planning', desc: 'State-of-the-art 2D/3D modeling and structural analysis.' },
              { icon: Building2, title: 'Commercial & Residential', desc: 'Scalable solutions for projects of any magnitude.' },
              { icon: HardHat, title: 'Site Supervision', desc: 'Rigorous quality control and project management from day one.' }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                variants={fadeInUp}
                className="bg-slate-800/80 p-8 rounded-2xl shadow-lg border border-slate-700/60 hover:border-sky-500/50 transition-all"
              >
                <div className="w-14 h-14 bg-sky-950 rounded-xl flex items-center justify-center mb-6 border border-sky-500/20">
                  <feature.icon className="h-7 w-7 text-sky-400" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-slate-300 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Animated Expertise / Services Section */}
      <section className="py-32 relative bg-slate-950 flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
              Mastery in <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">Every Dimension</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              We bring decades of engineering excellence to every phase of your project, from initial blueprints to final handover.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: PenTool,
                title: "Architectural Design",
                desc: "Visionary blueprints that blend breathtaking aesthetics with uncompromising structural integrity.",
                delay: 0.1
              },
              {
                icon: Layers,
                title: "Structural Engineering",
                desc: "Advanced load calculations and material science to ensure your building stands the test of time.",
                delay: 0.2
              },
              {
                icon: ShieldCheck,
                title: "Project Management",
                desc: "End-to-end execution, keeping strict timelines and rigorous safety protocols in check.",
                delay: 0.3
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: service.delay }}
                whileHover={{ y: -10 }}
                className="group relative h-80 rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-sky-500/0 via-sky-500/0 to-sky-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <motion.div 
                    className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-auto group-hover:bg-sky-500 group-hover:border-sky-400 transition-colors duration-500"
                  >
                    <service.icon className="h-8 w-8 text-sky-400 group-hover:text-white transition-colors duration-500" />
                  </motion.div>
                  
                  {/* Added md: prefixes to keep text visible on mobile but animated on desktop */}
<div className="transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
  <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
  <p className="text-slate-400 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 delay-100 leading-relaxed">
    {service.desc}
  </p>
</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-20 text-center"
          >
            <Link to="/services">
              <Button variant="outline" size="lg" className="text-white border-slate-700 hover:bg-slate-800 hover:border-sky-500 transition-all px-8 py-6 rounded-xl group">
                <span className="flex items-center text-lg">
                  View All Services 
                  <motion.span 
                    className="ml-2 inline-block"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <ArrowRight className="h-5 w-5 text-sky-400 group-hover:text-sky-300" />
                  </motion.span>
                </span>
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-slate-900 border-t border-slate-800 text-center">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Have a Project in Mind?
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Get in touch with our engineering team today to discuss your vision, get estimates, or request a consultation.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg shadow-amber-500/10">
                Contact Us Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}