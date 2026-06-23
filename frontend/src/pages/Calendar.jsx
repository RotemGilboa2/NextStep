import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar as CalendarIcon, MapPin, Clock, ExternalLink, ChevronLeft, ChevronRight,
  Laptop, BookOpen, Users, Briefcase, Mic, Trophy, Star, Linkedin
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const MOCK_EVENTS = [
  { id: 1, title: 'CV Writing Workshop', date: '2026-06-05', time: '10:00 – 12:00', location: 'Building 9, Room 201', description: 'Learn how to write a standout CV that gets noticed by tech recruiters. Bring your current draft.', category: 'CV Workshop', categoryIcon: BookOpen, color: 'primary', registerUrl: '#' },
  { id: 2, title: 'LinkedIn Profile Optimization', date: '2026-06-10', time: '14:00 – 15:30', location: 'Career Center, Room 104', description: 'Boost your LinkedIn profile with tips from HR professionals. Get live feedback during the session.', category: 'LinkedIn Workshop', categoryIcon: Linkedin, color: 'blue', registerUrl: '#' },
  { id: 3, title: 'Technical Interview Prep', date: '2026-06-18', time: '09:00 – 11:00', location: 'Building 2, Auditorium', description: 'Hands-on coding interview practice with real questions from top Israeli tech companies.', category: 'Interview Prep', categoryIcon: Laptop, color: 'purple', registerUrl: '#' },
  { id: 4, title: 'Junior Developer Career Panel', date: '2026-06-22', time: '16:00 – 18:00', location: 'Main Hall, Building 1', description: 'Afeka alumni share experience, tips, and job search strategies for junior developers.', category: 'Career Workshop', categoryIcon: Users, color: 'amber', registerUrl: '#' },
  { id: 5, title: 'GitHub Portfolio Workshop', date: '2026-07-01', time: '13:00 – 14:30', location: 'Computer Lab 3, Building 7', description: 'Create an impressive GitHub profile. Learn to write READMEs, pin projects, and attract employers.', category: 'Career Workshop', categoryIcon: Star, color: 'primary', registerUrl: '#' },
  { id: 6, title: 'Afeka Career Center Open Day', date: '2026-07-08', time: '10:00 – 14:00', location: 'Career Center, Building 3', description: 'Meet career advisors, get your CV reviewed, and explore job opportunities.', category: 'Career Center Event', categoryIcon: Briefcase, color: 'green', registerUrl: '#' },
  { id: 7, title: 'Women in Tech Meetup', date: '2026-07-15', time: '17:00 – 19:30', location: 'Innovation Hub, Building 6', description: 'Networking event for women in tech. Connect with industry leaders and fellow students.', category: 'Industry Meetup', categoryIcon: Mic, color: 'rose', registerUrl: '#' },
  { id: 8, title: 'How to Land Your First Tech Job', date: '2026-07-20', time: '11:00 – 13:00', location: 'Zoom + Building 9, Room 301', description: 'From resume to offer — a practical guide to the Israeli tech job market for new graduates.', category: 'Tech Lecture', categoryIcon: Trophy, color: 'cyan', registerUrl: '#' },
  { id: 9, title: 'Hackathon Kickoff Night', date: '2026-06-22', time: '18:30 – 21:00', location: 'Innovation Hub, Building 6', description: 'Join a 24-hour hackathon with teams from across Afeka. Win prizes and network with companies.', category: 'Industry Meetup', categoryIcon: Laptop, color: 'purple', registerUrl: '#' },
  { id: 10, title: 'DevOps & Cloud Careers Talk', date: '2026-07-08', time: '15:00 – 16:30', location: 'Building 4, Room 102', description: 'Industry professionals explain paths into DevOps, Cloud, and infrastructure roles.', category: 'Tech Lecture', categoryIcon: Star, color: 'amber', registerUrl: '#' },
];

const ALUMNI = [
  { id: 1, name: 'Noa Levi', role: 'Frontend Developer', company: 'Monday.com', year: '2023', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80', linkedin: 'https://linkedin.com', quote: 'Afeka gave me the tools — NextStep gave me the map.' },
  { id: 2, name: 'Yoav Cohen', role: 'Full Stack Developer', company: 'Wix', year: '2022', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80', linkedin: 'https://linkedin.com', quote: 'Building real projects during my studies landed me my first job.' },
  { id: 3, name: 'Maya Ben-David', role: 'Data Analyst', company: 'Check Point', year: '2023', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&q=80', linkedin: 'https://linkedin.com', quote: 'The career events at Afeka changed my trajectory completely.' },
  { id: 4, name: 'Oren Shapiro', role: 'QA Automation Engineer', company: 'Amdocs', year: '2021', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&q=80', linkedin: 'https://linkedin.com', quote: 'My GitHub portfolio got me 3 interviews in my first week.' },
  { id: 5, name: 'Shira Katz', role: 'Product Manager', company: 'Fiverr', year: '2022', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&q=80', linkedin: 'https://linkedin.com', quote: 'Networking at Afeka events connected me to my current role.' },
  { id: 6, name: 'Amit Mizrahi', role: 'Backend Developer', company: 'Radware', year: '2023', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80', linkedin: 'https://linkedin.com', quote: 'Start building early. Your projects are your best CV.' },
  { id: 7, name: 'Tamar Gross', role: 'DevOps Engineer', company: 'Sber Technology', year: '2022', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&q=80', linkedin: 'https://linkedin.com', quote: 'Docker and CI/CD skills set me apart in every interview.' },
  { id: 8, name: 'Daniel Peretz', role: 'Cyber Security Analyst', company: 'CyberArk', year: '2021', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&q=80', linkedin: 'https://linkedin.com', quote: 'CTF competitions during studies directly helped me get hired.' },
];

const colorMap = {
  primary: { badge: 'bg-primary/15 text-primary border-primary/20', dot: 'bg-primary', header: 'from-primary/20 to-primary/5' },
  blue: { badge: 'bg-blue-500/15 text-blue-600 border-blue-500/20', dot: 'bg-blue-500', header: 'from-blue-500/20 to-blue-500/5' },
  purple: { badge: 'bg-purple-500/15 text-purple-600 border-purple-500/20', dot: 'bg-purple-500', header: 'from-purple-500/20 to-purple-500/5' },
  amber: { badge: 'bg-amber-500/15 text-amber-600 border-amber-500/20', dot: 'bg-amber-500', header: 'from-amber-500/20 to-amber-500/5' },
  green: { badge: 'bg-primary/15 text-primary border-primary/20', dot: 'bg-primary', header: 'from-primary/20 to-primary/5' },
  rose: { badge: 'bg-rose-500/15 text-rose-600 border-rose-500/20', dot: 'bg-rose-500', header: 'from-rose-500/20 to-rose-500/5' },
  cyan: { badge: 'bg-cyan-500/15 text-cyan-600 border-cyan-500/20', dot: 'bg-cyan-500', header: 'from-cyan-500/20 to-cyan-500/5' },
};

const CATEGORIES = ['All', 'Career Workshop', 'CV Workshop', 'LinkedIn Workshop', 'Interview Prep', 'Tech Lecture', 'Industry Meetup', 'Career Center Event'];

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function MiniCalendar({ events, selectedDate, onSelectDate, currentMonth, onMonthChange }) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const eventDates = new Set(events.map(e => e.date));

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  const monthLabel = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const toDateStr = (d) => {
    const m = String(month + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return `${year}-${m}-${dd}`;
  };

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;

  return (
    <div className="bg-card rounded-2xl border border-border p-4 shadow-sm">
      {/* Month nav */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => onMonthChange(-1)} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <p className="text-sm font-bold">{monthLabel}</p>
        <button onClick={() => onMonthChange(1)} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
          <div key={d} className="text-center text-[10px] font-bold text-muted-foreground py-1">{d}</div>
        ))}
      </div>
      {/* Days */}
      <div className="grid grid-cols-7 gap-y-1">
        {days.map((d, i) => {
          if (!d) return <div key={`e-${i}`} />;
          const dateStr = toDateStr(d);
          const hasEvent = eventDates.has(dateStr);
          const isSelected = selectedDate === dateStr;
          const isToday = dateStr === todayStr;
          return (
            <button
              key={dateStr}
              onClick={() => onSelectDate(isSelected ? null : dateStr)}
              className={`
                relative flex flex-col items-center justify-center rounded-xl h-8 text-xs font-medium transition-all
                ${isSelected ? 'bg-primary text-primary-foreground shadow-sm' : isToday ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-muted text-foreground'}
              `}
            >
              {d}
              {hasEvent && (
                <span className={`absolute bottom-0.5 w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-primary'}`} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function EventCard({ event, index }) {
  const colors = colorMap[event.color] || colorMap.primary;
  const Icon = event.categoryIcon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, type: 'spring', stiffness: 280, damping: 24 }}
      className="bg-card rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 overflow-hidden group"
    >
      <div className={`h-1 ${colors.dot}`} />
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${colors.badge}`}>
            <Icon className="w-3 h-3" />
            {event.category}
          </span>
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <CalendarIcon className="w-3 h-3" />
            {formatDate(event.date)}
          </div>
        </div>
        <h3 className="font-heading text-sm font-bold mb-1 group-hover:text-primary transition-colors">{event.title}</h3>
        <p className="text-xs text-muted-foreground leading-relaxed mb-3">{event.description}</p>
        <div className="flex flex-col gap-1 mb-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3 text-primary flex-shrink-0" />
            {event.time}
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
            {event.location}
          </div>
        </div>
        <Button asChild size="sm" className="w-full h-8 rounded-xl text-xs gap-1.5 bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground shadow-none transition-all" variant="ghost">
          <a href={event.registerUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-3 h-3" /> Register Now
          </a>
        </Button>
      </div>
    </motion.div>
  );
}

function AlumniCarousel() {
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const items = [...ALUMNI, ...ALUMNI];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let animId;
    const animate = () => {
      if (!isPaused && track) {
        track.scrollLeft += 0.6;
        if (track.scrollLeft >= track.scrollWidth / 2) track.scrollLeft = 0;
      }
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  const scroll = (dir) => trackRef.current?.scrollBy({ left: dir * 240, behavior: 'smooth' });

  return (
    <div className="relative" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onTouchStart={() => setIsPaused(true)} onTouchEnd={() => setIsPaused(false)}>
      <button onClick={() => scroll(-1)} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all -translate-x-1">
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button onClick={() => scroll(1)} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all translate-x-1">
        <ChevronRight className="w-4 h-4" />
      </button>
      <div ref={trackRef} className="flex gap-3 overflow-x-auto scroll-smooth px-3 py-2 no-scrollbar" style={{ scrollBehavior: 'auto' }}>
        {items.map((alumni, i) => (
          <a key={i} href={alumni.linkedin} target="_blank" rel="noopener noreferrer"
            className="flex-shrink-0 w-48 bg-card border border-border rounded-2xl p-3.5 hover:border-primary/40 hover:shadow-lg transition-all duration-300 group cursor-pointer">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="relative flex-shrink-0">
                <img src={alumni.avatar} alt={alumni.name} className="w-10 h-10 rounded-full object-cover border-2 border-primary/20 group-hover:border-primary/50 transition-colors" />
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                  <Linkedin className="w-2.5 h-2.5 text-white" />
                </div>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">{alumni.name}</p>
                <p className="text-[10px] text-muted-foreground">Class of {alumni.year}</p>
              </div>
            </div>
            <p className="text-[11px] font-semibold text-foreground/80 mb-0.5">{alumni.role}</p>
            <p className="text-[10px] text-primary font-bold mb-2">{alumni.company}</p>
            {alumni.quote && <p className="text-[10px] text-muted-foreground italic leading-relaxed line-clamp-2">"{alumni.quote}"</p>}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function CalendarPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 5, 1)); // June 2026

  const handleMonthChange = (dir) => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + dir, 1));
  };

  const filteredByCategory = activeCategory === 'All' ? MOCK_EVENTS : MOCK_EVENTS.filter(e => e.category === activeCategory);
  const displayEvents = selectedDate
    ? MOCK_EVENTS.filter(e => e.date === selectedDate)
    : filteredByCategory;

  const nextEvent = MOCK_EVENTS.find(e => new Date(e.date) >= new Date());

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/90 backdrop-blur-xl border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-heading text-xl font-bold">Career Events</h1>
              <p className="text-xs text-muted-foreground mt-0.5">Afeka workshops & opportunities</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full">
              <CalendarIcon className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-bold text-primary">{MOCK_EVENTS.length} events</span>
            </div>
          </div>
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => { setActiveCategory(cat); setSelectedDate(null); }}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all border ${
                  activeCategory === cat && !selectedDate
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                    : 'bg-card text-muted-foreground border-border hover:border-primary/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-5 space-y-5">
        {/* Mini Calendar */}
        <MiniCalendar
          events={MOCK_EVENTS}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          currentMonth={currentMonth}
          onMonthChange={handleMonthChange}
        />

        {/* Selected date banner / next event banner */}
        {selectedDate ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 p-3.5 rounded-2xl bg-primary/10 border border-primary/20"
          >
            <CalendarIcon className="w-5 h-5 text-primary flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-bold">Events on {formatDate(selectedDate)}</p>
              <p className="text-xs text-muted-foreground">{displayEvents.length} event{displayEvents.length !== 1 ? 's' : ''}</p>
            </div>
            <button onClick={() => setSelectedDate(null)} className="text-xs text-primary font-semibold hover:underline">Clear</button>
          </motion.div>
        ) : nextEvent && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20"
          >
            <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
              <CalendarIcon className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold">Next: {formatDate(nextEvent.date)}</p>
              <p className="text-xs text-muted-foreground">{nextEvent.title} — {nextEvent.time}</p>
            </div>
          </motion.div>
        )}

        {/* Events grid */}
        <div>
          {displayEvents.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground text-sm">
              No events on this date.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              <AnimatePresence mode="wait">
                {displayEvents.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Alumni Section */}
        <div className="pt-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h2 className="font-heading text-base font-bold">Afeka Alumni</h2>
                <p className="text-xs text-muted-foreground">Graduates thriving in the industry</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <AlumniCarousel />
          </motion.div>
        </div>
      </div>
    </div>
  );
}