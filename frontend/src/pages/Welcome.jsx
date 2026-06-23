import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Target, FileText, MessageCircle } from 'lucide-react';

const features = [
  { icon: Target, title: 'Discover Careers', desc: 'Find your ideal tech role' },
  { icon: FileText, title: 'Build Your CV', desc: 'Create a standout resume' },
  { icon: MessageCircle, title: 'AI Mentor', desc: 'Get personalized guidance' },
];

export default function Welcome() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col" style={{ background: '#010f05' }}>
      {/* Background image faded */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://media.base44.com/images/public/6a1843fba0285b1268ed8a9b/49a644e50_image.png"
          alt=""
          className="absolute w-[125%] h-[125%] object-contain"
          style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.45 }}
        />
        {/* Fade overlay — dark vignette matching the photo mood */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at center, rgba(0,30,10,0.55) 0%, rgba(0,10,3,0.92) 100%)'
        }} />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'linear-gradient(hsl(145 63% 42%) 1px, transparent 1px), linear-gradient(90deg, hsl(145 63% 42%) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 max-w-lg mx-auto w-full">
        {/* Logo area */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary tracking-wide">AFEKA COLLEGE OF ENGINEERING</span>
          </div>
          
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-primary-foreground mb-3 tracking-tight">
            Next<span className="text-primary">Step</span>
          </h1>
          
          <p className="text-primary-foreground/60 text-base md:text-lg font-light leading-relaxed max-w-sm mx-auto">
            Your personal path from student to career
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full space-y-3 mb-10"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex items-center gap-4 p-3.5 rounded-xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-primary-foreground">{f.title}</p>
                <p className="text-xs text-primary-foreground/50">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="w-full space-y-3"
        >
          <Link to="/login" className="block">
            <Button className="w-full h-12 text-base font-semibold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shadow-lg shadow-primary/25">
              Sign In
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link to="/register" className="block">
            <Button variant="outline" className="w-full h-12 text-base font-semibold rounded-xl border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/5 hover:text-primary-foreground">
              Create Account
            </Button>
          </Link>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 text-center text-xs text-primary-foreground/40 leading-relaxed max-w-xs"
        >
          A guided journey that helps students discover career paths, improve their CV, and prepare for interviews.
        </motion.p>
      </div>
    </div>
  );
}