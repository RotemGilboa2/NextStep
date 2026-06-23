import React from 'react';
import { motion } from 'framer-motion';

export default function AdminTopList({ data, title, icon: Icon, dataKey = 'name' }) {
  const maxCount = Math.max(...data.map(d => d.count));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="bg-card rounded-2xl border border-border p-5 shadow-sm"
    >
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">{title}</h3>
      </div>
      <div className="space-y-2.5">
        {data.map((item, i) => (
          <div key={i}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-foreground/80 truncate mr-2">{item[dataKey] || item.name}</span>
              <span className="font-semibold text-muted-foreground flex-shrink-0">{item.count}</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary/60 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(item.count / maxCount) * 100}%` }}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.05 }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}