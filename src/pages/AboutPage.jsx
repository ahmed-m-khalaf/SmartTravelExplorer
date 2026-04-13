import { PageTransition } from '../components/layout/PageTransition';
import { Badge } from '../components/ui/Badge';
import { Code2, Paintbrush, Zap } from 'lucide-react';

export function AboutPage() {
  const stack = [
    { name: 'React 19', type: 'Frontend' },
    { name: 'Vite', type: 'Bundler' },
    { name: 'Tailwind CSS v4', type: 'Styling' },
    { name: 'React Router v7', type: 'Routing' },
    { name: 'Framer Motion', type: 'Animation' },
    { name: 'Axios', type: 'Networking' },
    { name: 'Lucide React', type: 'Icons' },
  ];

  const categories = [
    {
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      title: 'Performance First',
      desc: 'Built with Vite and React for lightning-fast page loads and smooth interactions.'
    },
    {
      icon: <Paintbrush className="w-6 h-6 text-pink-500" />,
      title: 'Premium Design',
      desc: 'Crafted with Tailwind CSS using a beautiful indigo and cyan color palette, with full dark mode support.'
    },
    {
      icon: <Code2 className="w-6 h-6 text-indigo-500" />,
      title: 'Modern Architecture',
      desc: 'Clean code structure using custom hooks, functional components, and robust error handling.'
    }
  ];

  return (
    <PageTransition>
      <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-slate-900 dark:text-white">
              About The Project
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Smart Travel Explorer is a production-level React SPA designed to showcase 
              modern web development best practices, beautiful UI design, and seamless API integration.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {categories.map((item, i) => (
              <div key={i} className="glass-card p-6 rounded-2xl">
                <div className="mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-700">
            <h2 className="text-2xl font-bold font-heading mb-6 text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-4">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {stack.map((tech) => (
                <Badge key={tech.name} variant="primary" className="text-sm px-4 py-2">
                  {tech.name}
                </Badge>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Data provided by <a href="https://restcountries.com" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium">REST Countries API</a>
              </p>
            </div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
