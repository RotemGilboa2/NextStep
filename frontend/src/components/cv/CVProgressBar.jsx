import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle } from 'lucide-react';

const checks = [
  { label: 'Name', key: 'full_name' },
  { label: 'Contact', key: 'phone' },
  { label: 'Summary', key: 'summary' },
  { label: 'LinkedIn', key: 'linkedin_url' },
  { label: 'GitHub', key: 'github_url' },
];

export default function CVProgressBar({ cvData, completion }) {
  return (
    <div className="bg-card border border-border rounded-xl p-3 mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold">CV Strength</span>
        <span className={`text-xs font-bold ${
          completion >= 80 ? 'text-green-600' : completion >= 50 ? 'text-yellow-600' : 'text-muted-foreground'
        }`}>
          {completion >= 80 ? 'Strong 💪' : completion >= 50 ? 'Good 👍' : 'Needs work'}
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden mb-3">
        <motion.div
          className={`h-full rounded-full ${
            completion >= 80 ? 'bg-green-500' : completion >= 50 ? 'bg-yellow-500' : 'bg-orange-400'
          }`}
          animate={{ width: `${completion}%` }}
          transition={{ duration: 0.6 }}
        />
      </div>
      <div className="flex gap-3 flex-wrap">
        {checks.map(({ label, key }) => {
          const done = !!(Array.isArray(cvData[key]) ? cvData[key].length > 0 : cvData[key]);
          return (
            <div key={key} className="flex items-center gap-1">
              {done
                ? <CheckCircle2 className="w-3 h-3 text-green-500" />
                : <Circle className="w-3 h-3 text-muted-foreground/40" />
              }
              <span className={`text-[10px] ${done ? 'text-foreground' : 'text-muted-foreground'}`}>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}