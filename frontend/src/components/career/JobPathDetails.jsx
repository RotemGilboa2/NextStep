import React from 'react';
import { motion } from 'framer-motion';
import { X, Zap, BookOpen, Github, Linkedin, Lightbulb, Search, MessageSquare } from 'lucide-react';
import { JOB_PATH_DETAILS } from '@/lib/careerData';
import { ScrollArea } from '@/components/ui/scroll-area';

const sections = [
  { key: 'description', title: 'About This Role', icon: Lightbulb, type: 'text' },
  { key: 'skills', title: 'Key Skills', icon: Zap, type: 'badges' },
  { key: 'technologies', title: 'Technologies', icon: Zap, type: 'badges' },
  { key: 'portfolioProjects', title: 'Portfolio Project Ideas', icon: BookOpen, type: 'list' },
  { key: 'linkedinTips', title: 'LinkedIn Tips', icon: Linkedin, type: 'list' },
  { key: 'githubTips', title: 'GitHub Tips', icon: Github, type: 'list' },
  { key: 'learningSteps', title: 'Learning Path', icon: BookOpen, type: 'numbered' },
  { key: 'jobTitles', title: 'Job Titles to Search', icon: Search, type: 'badges' },
  { key: 'interviewTips', title: 'Interview Tips', icon: MessageSquare, type: 'list' },
];

export default function JobPathDetails({ path, onClose }) {
  const data = JOB_PATH_DETAILS[path];
  if (!data) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="overflow-hidden"
    >
      <div className="bg-card rounded-xl border border-border shadow-lg overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-heading font-bold text-base">{path}</h3>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-muted transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        <ScrollArea className="max-h-[400px]">
          <div className="p-4 space-y-5">
            {sections.map(section => {
              const value = data[section.key];
              if (!value) return null;
              const Icon = section.icon;

              return (
                <div key={section.key}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{section.title}</h4>
                  </div>

                  {section.type === 'text' && (
                    <p className="text-sm text-foreground/80 leading-relaxed">{value}</p>
                  )}

                  {section.type === 'badges' && (
                    <div className="flex flex-wrap gap-1.5">
                      {value.map((item, i) => (
                        <span key={i} className="px-2.5 py-1 bg-primary/8 text-primary text-xs font-medium rounded-md border border-primary/10">
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  {section.type === 'list' && (
                    <ul className="space-y-1.5">
                      {value.map((item, i) => (
                        <li key={i} className="flex gap-2 text-sm text-foreground/80">
                          <span className="text-primary mt-1 flex-shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.type === 'numbered' && (
                    <ol className="space-y-1.5">
                      {value.map((item, i) => (
                        <li key={i} className="flex gap-2.5 text-sm text-foreground/80">
                          <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </div>
    </motion.div>
  );
}