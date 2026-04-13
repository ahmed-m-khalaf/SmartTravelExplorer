import { Link } from 'react-router-dom';
import { Compass, Globe2, Map, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function HomePage() {
  const { ref: featuresRef, isInView: featuresInView } = useScrollAnimation({ threshold: 0.2 });
  const { ref: ctaRef, isInView: ctaInView } = useScrollAnimation({ threshold: 0.2 });

  const features = [
    {
      icon: <Globe2 className="w-8 h-8 text-indigo-500" />,
      title: "Global Reach",
      description: "Data for over 250 countries and territories worldwide at your fingertips."
    },
    {
      icon: <Map className="w-8 h-8 text-cyan-500" />,
      title: "Detailed Insights",
      description: "Learn about borders, currencies, languages, and rich geographic data."
    },
    {
      icon: <Shield className="w-8 h-8 text-emerald-500" />,
      title: "Reliable Info",
      description: "Powered by the REST Countries API ensuring accurate, up-to-date information."
    }
  ];

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative overflow-hidden w-full py-20 lg:py-32">
        <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 -z-10" />
        <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-indigo-50/50 dark:from-indigo-900/10 to-transparent -z-10" />
        
        {/* Animated blobs */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute -bottom-10 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl -z-10 animate-pulse delay-1000" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tight">
            Discover The <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text primary-gradient">
              World Around You
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10">
            Your gateway to exploring countries, cultures, and global geography. 
            Find detailed insights about population, regions, currencies and more.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/explore">
              <Button size="lg" className="w-full sm:w-auto gap-2 text-lg">
                <Compass className="w-5 h-5" />
                Start Exploring
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-20 bg-white dark:bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold font-heading mb-4 text-slate-900 dark:text-white">Why use Smart Travel Explorer?</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              We provide a fast, beautiful, and intuitive way to access country data for your research, education, or curiosity.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="bg-white dark:bg-slate-700 w-16 h-16 rounded-xl flex items-center justify-center shadow-sm mb-6 border border-slate-100 dark:border-slate-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-24 bg-indigo-600 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={ctaInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-6">
            Ready to learn about a new country?
          </h2>
          <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto">
            Search our comprehensive database to explore flags, populations, timezones, and borders.
          </p>
          <Link to="/explore">
            <Button variant="secondary" size="lg" className="text-indigo-600 font-bold">
              Browse All Countries
            </Button>
          </Link>
        </motion.div>
      </section>
    </PageTransition>
  );
}
