import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Globe, ExternalLink } from 'lucide-react';

function Section({ title, children }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.12em]">{title}</h3>
        <div className="flex-1 h-px bg-gray-200" />
      </div>
      {children}
    </div>
  );
}

export default function CVPreview({ cvData, userEmail }) {
  const hasAnyContent = cvData.full_name || cvData.summary || userEmail;

  if (!hasAnyContent) {
    return (
      <div className="bg-card rounded-2xl border border-border p-10 text-center">
        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-3">
          <span className="text-3xl">📄</span>
        </div>
        <h3 className="font-heading text-sm font-bold mb-1">CV Preview</h3>
        <p className="text-xs text-muted-foreground">Fill in your details to see a live preview of your CV</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-border shadow-lg overflow-hidden">
      {/* Green header accent */}
      <div className="h-1 bg-gradient-to-r from-green-500 to-emerald-400" />

      <div
        className="p-6 space-y-4 text-[10.5px] leading-relaxed text-gray-800"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* Header */}
        <div className="text-center pb-3 border-b border-gray-100">
          <h2 className="text-[18px] font-bold text-gray-900 tracking-tight leading-tight">
            {cvData.full_name || 'Your Name'}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mt-2 text-gray-500">
            {userEmail && (
              <span className="flex items-center gap-1"><Mail className="w-2.5 h-2.5 text-green-600" />{userEmail}</span>
            )}
            {cvData.phone && (
              <span className="flex items-center gap-1"><Phone className="w-2.5 h-2.5 text-green-600" />{cvData.phone}</span>
            )}
            {cvData.location && (
              <span className="flex items-center gap-1"><MapPin className="w-2.5 h-2.5 text-green-600" />{cvData.location}</span>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mt-1 text-gray-500">
            {cvData.linkedin_url && (
              <span className="flex items-center gap-1"><Linkedin className="w-2.5 h-2.5 text-green-600" />{cvData.linkedin_url}</span>
            )}
            {cvData.github_url && (
              <span className="flex items-center gap-1"><Github className="w-2.5 h-2.5 text-green-600" />{cvData.github_url}</span>
            )}
            {cvData.portfolio_url && (
              <span className="flex items-center gap-1"><Globe className="w-2.5 h-2.5 text-green-600" />{cvData.portfolio_url}</span>
            )}
          </div>
        </div>

        {/* Summary */}
        {cvData.summary && (
          <Section title="Summary">
            <p className="text-gray-600 leading-relaxed">{cvData.summary}</p>
          </Section>
        )}

        {/* Education */}
        {cvData.education?.some(e => e.institution) && (
          <Section title="Education">
            {cvData.education.filter(e => e.institution).map((edu, i) => (
              <div key={i} className={i > 0 ? 'mt-2' : ''}>
                <div className="flex justify-between items-baseline">
                  <span className="font-semibold text-gray-900">{edu.institution}</span>
                  <span className="text-gray-400 text-[9px]">{edu.start_year}{edu.end_year ? ` – ${edu.end_year}` : ''}</span>
                </div>
                <p className="text-gray-600 mt-0.5">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
              </div>
            ))}
          </Section>
        )}

        {/* Experience */}
        {cvData.experience?.length > 0 && (
          <Section title="Experience">
            {cvData.experience.map((exp, i) => (
              <div key={i} className={i > 0 ? 'mt-2.5' : ''}>
                <div className="flex justify-between items-baseline">
                  <span className="font-semibold text-gray-900">{exp.role}{exp.company ? ` · ${exp.company}` : ''}</span>
                  <span className="text-gray-400 text-[9px]">{exp.start_date}{exp.end_date ? ` – ${exp.end_date}` : ''}</span>
                </div>
                {exp.description && <p className="text-gray-600 mt-0.5">{exp.description}</p>}
              </div>
            ))}
          </Section>
        )}

        {/* Projects */}
        {cvData.projects?.length > 0 && (
          <Section title="Projects">
            {cvData.projects.map((proj, i) => (
              <div key={i} className={i > 0 ? 'mt-2' : ''}>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-gray-900">{proj.name}</span>
                  {proj.technologies && (
                    <span className="text-gray-400 text-[9px] border border-gray-200 px-1.5 py-0.5 rounded">
                      {proj.technologies}
                    </span>
                  )}
                </div>
                {proj.description && <p className="text-gray-600 mt-0.5">{proj.description}</p>}
              </div>
            ))}
          </Section>
        )}

        {/* Skills */}
        {cvData.skills?.length > 0 && (
          <Section title="Technical Skills">
            <div className="flex flex-wrap gap-1.5">
              {cvData.skills.map((skill, i) => (
                <span key={i} className="px-2 py-0.5 bg-green-50 text-green-800 border border-green-100 rounded text-[9.5px] font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </Section>
        )}

        {/* Languages */}
        {cvData.languages?.some(l => l.language) && (
          <Section title="Languages">
            <div className="flex flex-wrap gap-3">
              {cvData.languages.filter(l => l.language).map((lang, i) => (
                <span key={i} className="text-gray-600">
                  <span className="font-medium text-gray-800">{lang.language}</span>
                  {lang.level ? ` — ${lang.level}` : ''}
                </span>
              ))}
            </div>
          </Section>
        )}
      </div>
    </div>
  );
}