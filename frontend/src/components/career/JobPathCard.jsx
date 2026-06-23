import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, Code, Server, Layers, Smartphone, BarChart3, Bug, Cloud, Shield, Brain, Zap, BookOpen, Search, Linkedin, Github, MessageSquare, ListChecks } from 'lucide-react';
import { JOB_PATH_DETAILS } from '@/lib/careerData';

const pathIcons = {
  'Frontend Developer': Code,
  'Backend Developer': Server,
  'Full Stack Developer': Layers,
  'Mobile Developer': Smartphone,
  'Data Analyst': BarChart3,
  'QA Automation Engineer': Bug,
  'DevOps Junior': Cloud,
  'Cyber Security Junior': Shield,
  'AI / Machine Learning Junior': Brain,
};

const pathColors = {
  'Frontend Developer': 'from-blue-500/20 to-blue-600/5 border-blue-500/30',
  'Backend Developer': 'from-purple-500/20 to-purple-600/5 border-purple-500/30',
  'Full Stack Developer': 'from-primary/20 to-primary/5 border-primary/30',
  'Mobile Developer': 'from-orange-500/20 to-orange-600/5 border-orange-500/30',
  'Data Analyst': 'from-cyan-500/20 to-cyan-600/5 border-cyan-500/30',
  'QA Automation Engineer': 'from-red-500/20 to-red-600/5 border-red-500/30',
  'DevOps Junior': 'from-yellow-500/20 to-yellow-600/5 border-yellow-500/30',
  'Cyber Security Junior': 'from-rose-500/20 to-rose-600/5 border-rose-500/30',
  'AI / Machine Learning Junior': 'from-violet-500/20 to-violet-600/5 border-violet-500/30',
};

const pathIconColors = {
  'Frontend Developer': 'bg-blue-500 text-white',
  'Backend Developer': 'bg-purple-500 text-white',
  'Full Stack Developer': 'bg-primary text-primary-foreground',
  'Mobile Developer': 'bg-orange-500 text-white',
  'Data Analyst': 'bg-cyan-500 text-white',
  'QA Automation Engineer': 'bg-red-500 text-white',
  'DevOps Junior': 'bg-yellow-500 text-white',
  'Cyber Security Junior': 'bg-rose-500 text-white',
  'AI / Machine Learning Junior': 'bg-violet-500 text-white',
};

export default function JobPathCard({ path, isSelected, onToggle, onExpand, isExpanded, index }) {
  const Icon = pathIcons[path] || Code;
  const data = JOB_PATH_DETAILS[path];
  const hasDetails = !!data;
  const colorClass = pathColors[path] || 'from-primary/20 to-primary/5 border-primary/30';
  const iconColorClass = pathIconColors[path] || 'bg-primary text-primary-foreground';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, type: 'spring', stiffness: 300, damping: 24 }}
    >
      <div className={`
        relative rounded-2xl border transition-all duration-300 overflow-hidden
        ${isSelected
          ? `bg-gradient-to-br ${colorClass} shadow-lg`
          : 'border-border bg-card hover:border-primary/30 hover:shadow-md'
        }
      `}>
        {/* Main row */}
        <div className="flex items-center gap-3 p-4">
          {/* Icon */}
          <motion.div
            whileTap={{ scale: 0.92 }}
            onClick={onToggle}
            className={`
              w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 cursor-pointer transition-all duration-200
              ${isSelected ? iconColorClass : 'bg-muted text-muted-foreground hover:bg-muted/80'}
            `}
          >
            <Icon className="w-5 h-5" />
          </motion.div>

          {/* Label */}
          <button onClick={onToggle} className="flex-1 text-left min-w-0">
            <p className={`text-sm font-bold leading-tight ${isSelected ? 'text-foreground' : 'text-foreground'}`}>
              {path}
            </p>
            {!hasDetails && (
              <p className="text-[10px] text-muted-foreground mt-0.5">Details coming soon</p>
            )}
            {hasDetails && !isExpanded && (
              <p className="text-[10px] text-muted-foreground mt-0.5">Tap arrow to explore role details</p>
            )}
          </button>

          {/* Right side controls */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {isSelected && (
              <motion.div
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-sm shadow-primary/30"
              >
                <Check className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={3} />
              </motion.div>
            )}
            {hasDetails && (
              <motion.button
                onClick={onExpand}
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                  isExpanded ? 'bg-primary/15 text-primary' : 'hover:bg-muted text-muted-foreground'
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.button>
            )}
          </div>
        </div>

        {/* Inline expanded details */}
        <AnimatePresence>
          {isExpanded && hasDetails && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="border-t border-border/50 px-4 pb-4 pt-3 space-y-4">

                {/* Description + Day to Day */}
                {data.description && (
                  <div className="bg-muted/40 rounded-xl p-3">
                    <p className="text-xs text-foreground/80 leading-relaxed font-medium mb-1">{data.description}</p>
                    {data.dayToDay && <p className="text-[11px] text-muted-foreground leading-relaxed">{data.dayToDay}</p>}
                  </div>
                )}

                {/* Skills */}
                {data.skills && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Zap className="w-3 h-3 text-primary" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Key Skills</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {data.skills.map((skill, i) => (
                        <span key={i} className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-semibold rounded-md border border-primary/15">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technologies */}
                {data.technologies && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Code className="w-3 h-3 text-primary" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Technologies</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {data.technologies.map((tech, i) => (
                        <span key={i} className="px-2 py-0.5 bg-foreground/5 text-foreground/70 text-[10px] font-medium rounded-md border border-border">{tech}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Portfolio Projects */}
                {data.portfolioProjects && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <BookOpen className="w-3 h-3 text-primary" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Portfolio Project Ideas</span>
                    </div>
                    <ul className="space-y-1">
                      {data.portfolioProjects.map((proj, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-foreground/75">
                          <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                          {proj}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* LinkedIn & GitHub Tips */}
                <div className="grid grid-cols-2 gap-3">
                  {data.linkedinTips && (
                    <div>
                      <div className="flex items-center gap-1.5 mb-2">
                        <Linkedin className="w-3 h-3 text-blue-500" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">LinkedIn Tips</span>
                      </div>
                      <ul className="space-y-1">
                        {data.linkedinTips.slice(0, 3).map((tip, i) => (
                          <li key={i} className="text-[10px] text-foreground/70 leading-relaxed flex gap-1">
                            <span className="text-blue-400 flex-shrink-0">•</span>{tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {data.githubTips && (
                    <div>
                      <div className="flex items-center gap-1.5 mb-2">
                        <Github className="w-3 h-3 text-foreground" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">GitHub Tips</span>
                      </div>
                      <ul className="space-y-1">
                        {data.githubTips.slice(0, 3).map((tip, i) => (
                          <li key={i} className="text-[10px] text-foreground/70 leading-relaxed flex gap-1">
                            <span className="text-foreground/40 flex-shrink-0">•</span>{tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Interview Tips */}
                {data.interviewTips && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <MessageSquare className="w-3 h-3 text-amber-500" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Interview Preparation</span>
                    </div>
                    <ul className="space-y-1">
                      {data.interviewTips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-[10px] text-foreground/75">
                          <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-600 text-[9px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Job Titles */}
                {data.jobTitles && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Search className="w-3 h-3 text-primary" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Job Titles to Search</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {data.jobTitles.map((title, i) => (
                        <span key={i} className="px-2 py-0.5 bg-accent text-accent-foreground text-[10px] font-medium rounded-md">{title}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Learning Steps */}
                {data.learningSteps && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <ListChecks className="w-3 h-3 text-primary" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Recommended First Steps</span>
                    </div>
                    <ol className="space-y-1">
                      {data.learningSteps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 text-[10px] text-foreground/75">
                          <span className="w-4 h-4 rounded-full bg-primary/10 text-primary text-[9px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* CTA to select */}
                {!isSelected && (
                  <motion.button
                    onClick={onToggle}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full mt-1 py-2.5 rounded-xl bg-primary/10 text-primary text-xs font-bold border border-primary/20 hover:bg-primary/20 transition-colors"
                  >
                    + Select this path
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}