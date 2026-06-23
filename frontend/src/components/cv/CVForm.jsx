import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, User, BookOpen, Briefcase, Code, Globe, Link2, FileText } from 'lucide-react';

function SectionCard({ icon: Icon, title, badge, children }) {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm mb-4">
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border/50 bg-muted/30">
        <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Icon className="w-3.5 h-3.5 text-primary" />
        </div>
        <h3 className="text-sm font-semibold flex-1">{title}</h3>
        {badge && (
          <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{badge}</span>
        )}
      </div>
      <div className="p-4 space-y-3">
        {children}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text', multiline = false, required = false }) {
  const Component = multiline ? Textarea : Input;
  return (
    <div className="space-y-1.5">
      {label && (
        <Label className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
          {label}{required && <span className="text-primary ml-0.5">*</span>}
        </Label>
      )}
      <Component
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        type={type}
        className="rounded-xl text-sm bg-background border-border/60 focus:border-primary transition-colors"
        rows={multiline ? 3 : undefined}
      />
    </div>
  );
}

function ArrayItemCard({ title, onRemove, children, canRemove = true }) {
  return (
    <div className="relative bg-background border border-border/60 rounded-xl p-3 space-y-2.5">
      <div className="flex justify-between items-center mb-1">
        <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">{title}</span>
        {canRemove && (
          <button
            onClick={onRemove}
            className="w-6 h-6 rounded-lg bg-destructive/10 flex items-center justify-center text-destructive hover:bg-destructive/20 transition-colors"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

export default function CVForm({ cvData, onChange }) {
  const update = (key, val) => onChange({ ...cvData, [key]: val });

  const updateArrayItem = (key, index, field, value) => {
    const arr = [...(cvData[key] || [])];
    arr[index] = { ...arr[index], [field]: value };
    update(key, arr);
  };

  const addItem = (key, template) => {
    update(key, [...(cvData[key] || []), template]);
  };

  const removeItem = (key, index) => {
    update(key, (cvData[key] || []).filter((_, i) => i !== index));
  };

  return (
    <div>
      <SectionCard icon={User} title="Personal Details" badge="Required">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Full Name" value={cvData.full_name} onChange={v => update('full_name', v)} placeholder="John Doe" required />
          <Field label="Phone" value={cvData.phone} onChange={v => update('phone', v)} placeholder="+972-..." />
        </div>
        <Field label="Location" value={cvData.location} onChange={v => update('location', v)} placeholder="Tel Aviv, Israel" />
      </SectionCard>

      <SectionCard icon={Link2} title="Online Presence">
        <Field label="LinkedIn" value={cvData.linkedin_url} onChange={v => update('linkedin_url', v)} placeholder="linkedin.com/in/yourname" />
        <Field label="GitHub" value={cvData.github_url} onChange={v => update('github_url', v)} placeholder="github.com/yourname" />
        <Field label="Portfolio" value={cvData.portfolio_url} onChange={v => update('portfolio_url', v)} placeholder="yoursite.com" />
      </SectionCard>

      <SectionCard icon={FileText} title="Professional Summary">
        <Field
          value={cvData.summary}
          onChange={v => update('summary', v)}
          multiline
          placeholder="Motivated Computer Science student at Afeka with a passion for building impactful software products..."
        />
        {cvData.summary && (
          <p className="text-[10px] text-muted-foreground">{cvData.summary.length} characters — aim for 100–300</p>
        )}
      </SectionCard>

      <SectionCard icon={BookOpen} title="Education">
        {(cvData.education || []).map((edu, i) => (
          <ArrayItemCard key={i} title={`Education ${i + 1}`} onRemove={() => removeItem('education', i)} canRemove={i > 0}>
            <Field label="Institution" value={edu.institution} onChange={v => updateArrayItem('education', i, 'institution', v)} placeholder="Afeka Academic College..." />
            <div className="grid grid-cols-2 gap-2">
              <Field label="Degree" value={edu.degree} onChange={v => updateArrayItem('education', i, 'degree', v)} placeholder="B.Sc." />
              <Field label="Field" value={edu.field} onChange={v => updateArrayItem('education', i, 'field', v)} placeholder="Computer Science" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Start Year" value={edu.start_year} onChange={v => updateArrayItem('education', i, 'start_year', v)} placeholder="2021" />
              <Field label="End Year" value={edu.end_year} onChange={v => updateArrayItem('education', i, 'end_year', v)} placeholder="2025" />
            </div>
          </ArrayItemCard>
        ))}
        <Button variant="ghost" size="sm" onClick={() => addItem('education', { institution: '', degree: '', field: '', start_year: '', end_year: '' })} className="w-full rounded-xl gap-1.5 text-xs border border-dashed border-border hover:border-primary hover:text-primary">
          <Plus className="w-3.5 h-3.5" /> Add Education
        </Button>
      </SectionCard>

      <SectionCard icon={Briefcase} title="Work Experience">
        {(cvData.experience || []).length === 0 && (
          <p className="text-xs text-muted-foreground text-center py-3">No experience yet — add internships, projects, or part-time work</p>
        )}
        {(cvData.experience || []).map((exp, i) => (
          <ArrayItemCard key={i} title={`Experience ${i + 1}`} onRemove={() => removeItem('experience', i)}>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Company" value={exp.company} onChange={v => updateArrayItem('experience', i, 'company', v)} placeholder="Company Name" />
              <Field label="Role" value={exp.role} onChange={v => updateArrayItem('experience', i, 'role', v)} placeholder="Software Developer" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Start" value={exp.start_date} onChange={v => updateArrayItem('experience', i, 'start_date', v)} placeholder="Jan 2024" />
              <Field label="End" value={exp.end_date} onChange={v => updateArrayItem('experience', i, 'end_date', v)} placeholder="Present" />
            </div>
            <Field label="Description" value={exp.description} onChange={v => updateArrayItem('experience', i, 'description', v)} multiline placeholder="Describe your responsibilities and achievements..." />
          </ArrayItemCard>
        ))}
        <Button variant="ghost" size="sm" onClick={() => addItem('experience', { company: '', role: '', start_date: '', end_date: '', description: '' })} className="w-full rounded-xl gap-1.5 text-xs border border-dashed border-border hover:border-primary hover:text-primary">
          <Plus className="w-3.5 h-3.5" /> Add Experience
        </Button>
      </SectionCard>

      <SectionCard icon={Code} title="Projects">
        {(cvData.projects || []).length === 0 && (
          <p className="text-xs text-muted-foreground text-center py-3">Add 2–3 projects to make your CV stand out 💡</p>
        )}
        {(cvData.projects || []).map((proj, i) => (
          <ArrayItemCard key={i} title={`Project ${i + 1}`} onRemove={() => removeItem('projects', i)}>
            <Field label="Project Name" value={proj.name} onChange={v => updateArrayItem('projects', i, 'name', v)} placeholder="My Awesome App" />
            <Field label="Description" value={proj.description} onChange={v => updateArrayItem('projects', i, 'description', v)} multiline placeholder="What it does and what you built..." />
            <Field label="Technologies" value={proj.technologies} onChange={v => updateArrayItem('projects', i, 'technologies', v)} placeholder="React, Node.js, Firebase" />
            <Field label="Link" value={proj.link} onChange={v => updateArrayItem('projects', i, 'link', v)} placeholder="github.com/you/project" />
          </ArrayItemCard>
        ))}
        <Button variant="ghost" size="sm" onClick={() => addItem('projects', { name: '', description: '', technologies: '', link: '' })} className="w-full rounded-xl gap-1.5 text-xs border border-dashed border-border hover:border-primary hover:text-primary">
          <Plus className="w-3.5 h-3.5" /> Add Project
        </Button>
      </SectionCard>

      <SectionCard icon={Code} title="Technical Skills">
        <div className="flex flex-wrap gap-1.5 min-h-[32px]">
          {(cvData.skills || []).map((skill, i) => (
            <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary/8 text-primary text-xs rounded-lg border border-primary/15 font-medium">
              {skill}
              <button
                onClick={() => update('skills', cvData.skills.filter((_, j) => j !== i))}
                className="hover:text-destructive transition-colors leading-none"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <Input
          placeholder="Type a skill and press Enter (e.g. React, Python, SQL)..."
          className="rounded-xl text-sm bg-background"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.target.value.trim()) {
              update('skills', [...(cvData.skills || []), e.target.value.trim()]);
              e.target.value = '';
              e.preventDefault();
            }
          }}
        />
      </SectionCard>

      <SectionCard icon={Globe} title="Languages">
        {(cvData.languages || []).map((lang, i) => (
          <div key={i} className="flex gap-2 items-end">
            <div className="flex-1">
              <Field label="Language" value={lang.language} onChange={v => updateArrayItem('languages', i, 'language', v)} placeholder="English" />
            </div>
            <div className="flex-1">
              <Field label="Level" value={lang.level} onChange={v => updateArrayItem('languages', i, 'level', v)} placeholder="Fluent" />
            </div>
            <button
              onClick={() => removeItem('languages', i)}
              className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center text-destructive hover:bg-destructive/20 mb-0.5 flex-shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
        <Button variant="ghost" size="sm" onClick={() => addItem('languages', { language: '', level: '' })} className="w-full rounded-xl gap-1.5 text-xs border border-dashed border-border hover:border-primary hover:text-primary">
          <Plus className="w-3.5 h-3.5" /> Add Language
        </Button>
      </SectionCard>
    </div>
  );
}