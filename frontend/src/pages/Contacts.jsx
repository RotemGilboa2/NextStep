import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, ChevronLeft, Briefcase, Star, Users } from 'lucide-react';

const services = [
{ icon: '📄', label: 'CV Review', desc: 'Professional review and tailored feedback on your resume.' },
{ icon: '💼', label: 'LinkedIn Guidance', desc: 'Optimize your profile to attract recruiters.' },
{ icon: '🎤', label: 'Interview Prep', desc: 'Mock interviews and tips for technical & HR rounds.' },
{ icon: '🔍', label: 'Job Search Workshops', desc: 'Strategy sessions for finding and landing the right job.' },
{ icon: '🧭', label: 'Career Counseling', desc: 'One-on-one sessions to plan your personal career path.' },
{ icon: '🤝', label: 'Employer Events', desc: 'Job fairs and networking events with top companies.' },
{ icon: '💻', label: 'Technical Portfolio', desc: 'Guidance for GitHub, portfolio sites, and technical interviews.' }];



function Section({ title, icon, children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      
      <div className="flex items-center gap-2.5 px-4 py-3 bg-green-50 border-b border-green-100">
        <span className="text-green-600">{icon}</span>
        <h2 className="font-heading font-bold text-sm text-green-800">{title}</h2>
      </div>
      <div className="p-4">{children}</div>
    </motion.div>);

}

export default function Contacts() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-green-50 to-white pb-24">
      
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-sm border-b border-gray-100 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 active:scale-90 transition-all">
          
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="font-heading font-bold text-base text-gray-900">Career Center</h1>
          <p className="text-[10px] text-green-600 font-semibold">Afeka Academic College of Engineering</p>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 pt-5 space-y-4">

        {/* Hero card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl overflow-hidden shadow-md"
          style={{ background: 'linear-gradient(135deg, #15803d, #22c55e)' }}>
          
          <div className="px-5 py-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-white">Afeka Career Center</h2>
                <p className="text-green-100 text-xs">Your bridge to the tech industry</p>
              </div>
            </div>
            <p className="text-green-50 text-sm leading-relaxed">
              The Career Center helps Afeka students prepare for the job market through personal guidance,
              CV support, LinkedIn improvement, interview preparation, workshops, and direct connections to employers.
            </p>
          </div>
        </motion.div>

        {/* General contact */}
        <Section title="פרטי קשר" icon={<Mail className="w-4 h-4" />} delay={0.1}>
          <div className="space-y-3" dir="rtl">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Mail className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">דוא"ל כללי</p>
                <a href="mailto:career@afeka.ac.il" className="text-sm font-semibold text-green-600 hover:underline">career@afeka.ac.il</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">מיקום</p>
                <p className="text-sm font-semibold text-gray-800">בניין הקריה, חדר ה'8/א'</p>
              </div>
            </div>
          </div>
        </Section>

        {/* Career advisors */}
        <Section title="יועצות קריירה" icon={<Users className="w-4 h-4" />} delay={0.15}>
          <div className="space-y-5" dir="rtl">
            {/* Advisor 1 */}
            <div className="p-3 bg-green-50 rounded-xl border border-green-100">
              <p className="text-sm font-bold text-gray-900 mb-2">קרינה מסטר — יועצת קריירה בכירה</p>
              <div className="space-y-1.5">
                <a href="mailto:karinam@afeka.ac.il" className="flex items-center gap-2 group">
                  <Mail className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                  <span className="text-xs text-green-600 group-hover:underline">karinam@afeka.ac.il</span>
                </a>
                <a href="tel:037688665" className="flex items-center gap-2 group">
                  <Phone className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                  <span className="text-xs text-gray-700 group-hover:underline">03-7688665</span>
                </a>
              </div>
            </div>
            {/* Advisor 2 */}
            <div className="p-3 bg-green-50 rounded-xl border border-green-100">
              <p className="text-sm font-bold text-gray-900 mb-2">מיכל גזית — יועצת קריירה</p>
              <div className="space-y-1.5">
                <a href="mailto:michalga@afeka.ac.il" className="flex items-center gap-2 group">
                  <Mail className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                  <span className="text-xs text-green-600 group-hover:underline">michalga@afeka.ac.il</span>
                </a>
                <a href="tel:037688683" className="flex items-center gap-2 group">
                  <Phone className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                  <span className="text-xs text-gray-700 group-hover:underline">03-7688683</span>
                </a>
              </div>
            </div>
            {/* AfekaNet note */}
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-100">
              <p className="text-xs text-amber-800 leading-relaxed">
                📌 סטודנטים וסטודנטיות: ניתן לפתוח פנייה דרך <strong>אפקה-נט</strong> למרכז לקריירה בהנדסה.
              </p>
            </div>
          </div>
        </Section>

        {/* Services */}
        <Section title="Our Services" icon={<Star className="w-4 h-4" />} delay={0.2}>
          <div className="space-y-3">
            {services.map(({ icon, label, desc }) =>
            <div key={label} className="flex gap-3 items-start">
                <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0 text-lg">
                  {icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">{label}</p>
                  <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{desc}</p>
                </div>
              </div>
            )}
          </div>
        </Section>


      </div>
    </div>);

}