
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Info, 
  Search, 
  ChevronDown, 
  AlertCircle, 
  HelpCircle, 
  Plus, 
  Trash2, 
  ExternalLink,
  GraduationCap,
  Calendar,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  User,
  Star,
  Book
} from 'lucide-react';
import { Year, Semester, Status, DTechCourse, CECourse } from './types';
import { DTECH_COURSES, MAJORS } from './constants';
import { fetchCECourses } from './services/api';
import { COMMON_SUBSTITUTIONS } from './services/ce_database';

// --- Sub-components ---

const Logo: React.FC = () => (
  <div className="flex items-center gap-3">
    <div className="w-12 h-12 flex items-center justify-center bg-white rounded-2xl shadow-lg shadow-slate-100 border border-slate-100 overflow-hidden group">
        <img 
            src="https://raw.githubusercontent.com/StackBlitz/stackblitz-images/main/dtech-cursive-logo.png" 
            className="w-10 h-10 object-contain transition-transform group-hover:scale-110" 
            alt="d.tech logo"
            onError={(e) => {
                // Fallback if the direct URL doesn't work for some reason
                (e.target as HTMLImageElement).src = "https://designtechhighschool.org/wp-content/uploads/2018/10/dtech-logo-white-background.png";
            }}
        />
    </div>
    <div className="flex flex-col">
        <span className="text-2xl font-black tracking-tighter text-slate-800 leading-none">THUMP</span>
        <span className="text-[10px] font-bold text-orange-600 tracking-widest uppercase">Class Planner</span>
    </div>
  </div>
);

const PillButton: React.FC<{ label: string; active: boolean; onClick: () => void; icon?: React.ReactNode }> = ({ label, active, onClick, icon }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
      active 
        ? 'bg-orange-500 text-white shadow-md shadow-orange-200' 
        : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
    }`}
  >
    {icon}
    {label}
  </button>
);

const CourseCard: React.FC<{ 
    course: DTechCourse | CECourse; 
    onInfo: (course: DTechCourse | CECourse) => void;
    onAdd?: (course: DTechCourse | CECourse) => void;
    onRemove?: (id: string) => void;
    isPlanned?: boolean;
    isHonors?: boolean;
    onHonorsToggle?: (id: string) => void;
}> = ({ course, onInfo, onAdd, onRemove, isPlanned, isHonors, onHonorsToggle }) => {
  const isCE = 'crn' in course;
  
  // Find if this CE course is a common substitution
  const substitution = isCE ? COMMON_SUBSTITUTIONS.find(s => (course as CECourse).title.includes(s.ceKeyword)) : null;

  return (
    <div className={`group relative flex items-center justify-between p-3 mb-2 rounded-xl bg-white border border-slate-100 transition-all hover:border-orange-200 hover:shadow-sm ${isPlanned ? 'border-l-4 border-l-orange-500 shadow-sm shadow-orange-50' : ''}`}>
      <div className="flex flex-col gap-0.5 max-w-[75%]">
        <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-sm font-semibold truncate ${isCE ? 'italic text-slate-700' : 'text-slate-800'}`}>
                {course.title}
            </span>
            {isCE && (
                <span className="text-[9px] uppercase font-black text-orange-600 bg-orange-100 px-1.5 py-0.5 rounded tracking-tighter">CE</span>
            )}
            {substitution && (
                <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                    {substitution.label}
                </span>
            )}
        </div>
        <span className="text-xs text-slate-500 flex items-center gap-1">
          {isCE ? (course as CECourse).college : (course as DTechCourse).teacher}
          {!isCE && (course as DTechCourse).isHonorsOptional && (
            <label className="flex items-center gap-1 cursor-pointer ml-2 bg-slate-50 px-1.5 py-0.5 rounded hover:bg-orange-50 hover:text-orange-600 transition-colors border border-slate-100">
                <input 
                    type="checkbox" 
                    className="w-3 h-3 accent-orange-500" 
                    checked={isHonors} 
                    onChange={(e) => {
                        e.stopPropagation();
                        onHonorsToggle?.(course.id);
                    }} 
                />
                <span className="text-[9px] font-black uppercase tracking-tighter">Honors Plan</span>
            </label>
          )}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <button onClick={() => onInfo(course)} className="p-1.5 text-slate-400 hover:text-orange-500 transition-colors rounded-lg hover:bg-orange-50">
          <Info size={16} />
        </button>
        {onAdd && (
            <button onClick={() => onAdd(course)} className="p-1.5 text-slate-400 hover:text-emerald-500 transition-colors rounded-lg hover:bg-emerald-50">
                <Plus size={16} />
            </button>
        )}
        {onRemove && (
            <button onClick={() => onRemove(course.id)} className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors rounded-lg hover:bg-rose-50">
                <Trash2 size={16} />
            </button>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [year, setYear] = useState<Year>(Year.Junior);
  const [semester, setSemester] = useState<Semester>(Semester.Spring);
  const [status, setStatus] = useState<Status>(Status.Ongoing);
  const [major, setMajor] = useState<string>("Computer Science");
  const [plannedCourses, setPlannedCourses] = useState<(DTechCourse | CECourse)[]>([]);
  const [honorsMap, setHonorsMap] = useState<Record<string, boolean>>({});
  const [selectedCourse, setSelectedCourse] = useState<DTechCourse | CECourse | null>(null);
  const [ceSearch, setCeSearch] = useState('');
  const [ceResults, setCeResults] = useState<CECourse[]>([]);
  const [dtSearch, setDtSearch] = useState('');
  const [showTutorial, setShowTutorial] = useState(false);

  // Load defaults based on year
  useEffect(() => {
    const defaults = DTECH_COURSES.filter(c => c.year.includes(year));
    setPlannedCourses(defaults);
  }, [year]);

  // Fetch CE data
  useEffect(() => {
    const loadCE = async () => {
      const results = await fetchCECourses(ceSearch);
      setCeResults(results);
    };
    loadCE();
  }, [ceSearch]);

  const handleAddCourse = (course: DTechCourse | CECourse) => {
    if (plannedCourses.find(c => c.id === course.id)) return;
    setPlannedCourses([...plannedCourses, course]);
  };

  const handleRemoveCourse = (id: string) => {
    setPlannedCourses(plannedCourses.filter(c => c.id !== id));
  };

  const handleToggleHonors = (id: string) => {
    setHonorsMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const ceCount = useMemo(() => plannedCourses.filter(c => 'crn' in c).length, [plannedCourses]);

  const defaultSchedule = useMemo(() => DTECH_COURSES.filter(c => c.year.includes(year)), [year]);

  const filteredDtCourses = useMemo(() => 
    DTECH_COURSES.filter(c => c.title.toLowerCase().includes(dtSearch.toLowerCase())), 
  [dtSearch]);

  const ceSuggestions = useMemo(() => {
    // Prioritize commonly substituted classes and major matches
    const majorKeyword = major.toLowerCase().split(' ')[0];
    const suggestions = ceResults.filter(ce => {
        const titleMatch = ce.title.toLowerCase().includes(majorKeyword) || 
                          ce.tags.some(t => t.toLowerCase().includes(majorKeyword));
        const subMatch = COMMON_SUBSTITUTIONS.some(s => ce.title.includes(s.ceKeyword));
        return titleMatch || subMatch;
    });
    return suggestions.length > 0 ? suggestions.slice(0, 6) : ceResults.slice(0, 6);
  }, [ceResults, major]);

  return (
    <div className="min-h-screen flex flex-col selection:bg-orange-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200 px-8 py-4 flex items-center justify-between shadow-sm">
        <Logo />
        <div className="flex items-center gap-6">
          <nav className="flex items-center gap-8 text-sm font-bold text-slate-500">
            <a href="#" className="text-orange-600 relative after:absolute after:-bottom-5 after:left-0 after:right-0 after:h-1 after:bg-orange-500 after:rounded-full">Planner</a>
            <a href="#" className="hover:text-orange-600 transition-colors">Requirements</a>
            <a href="#" className="hover:text-orange-600 transition-colors">SMCCD Portal</a>
          </nav>
          <div className="h-6 w-px bg-slate-200" />
          <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-2xl text-sm font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95">
            <User size={18} className="text-orange-400" />
            Student Dashboard
          </button>
        </div>
      </header>

      <main className="flex-1 p-8 grid grid-cols-1 xl:grid-cols-[300px_1fr_340px] gap-8 max-w-[1700px] mx-auto w-full">
        
        {/* Left Column - Student Info */}
        <aside className="space-y-6">
          <div className="bg-white p-7 rounded-[2rem] border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-orange-500" />
            <h2 className="text-xl font-black text-slate-800 mb-8 flex items-center gap-2">
                <GraduationCap className="text-orange-500" size={24} />
                Student Info
            </h2>
            
            <div className="space-y-8">
              <section>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 block">Current Grade Year</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.values(Year).map(y => (
                    <PillButton key={y} label={y} active={year === y} onClick={() => setYear(y)} />
                  ))}
                </div>
              </section>

              <section>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 block">Active Semester</label>
                <div className="flex gap-2">
                  {Object.values(Semester).map(s => (
                    <PillButton key={s} label={s} active={semester === s} onClick={() => setSemester(s)} />
                  ))}
                </div>
              </section>

              <section>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 block">Planning State</label>
                <div className="flex gap-2">
                  {Object.values(Status).map(st => (
                    <PillButton key={st} label={st} active={status === st} onClick={() => setStatus(st)} />
                  ))}
                </div>
              </section>

              <section>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 block">Intended Major</label>
                <div className="relative">
                  <select 
                    value={major} 
                    onChange={(e) => setMajor(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all appearance-none cursor-pointer"
                  >
                    {MAJORS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                </div>
              </section>
            </div>
          </div>

          <div className={`p-6 rounded-[2rem] border transition-all duration-500 ${ceCount > 2 ? 'bg-rose-50 border-rose-100 animate-pulse' : 'bg-orange-50 border-orange-100'}`}>
            <h3 className={`text-sm font-black mb-2 flex items-center gap-2 ${ceCount > 2 ? 'text-rose-700' : 'text-orange-800'}`}>
                <AlertCircle size={18} />
                Workload Advisor
            </h3>
            <p className={`text-xs leading-relaxed font-medium ${ceCount > 2 ? 'text-rose-600' : 'text-orange-700/80'}`}>
              {ceCount > 2 
                ? `CRITICAL: You are taking ${ceCount} CE courses. D.tech policy requires counselor approval for more than 2 concurrent enrollments due to high school workload balance.`
                : `Balance Check: You currently have ${ceCount} CE course(s) planned. Adding more than 2 is not recommended for most students.`
              }
            </p>
          </div>
        </aside>

        {/* Center Column - Planning Workspace */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Default Schedule */}
            <div className="bg-slate-50/50 border border-slate-200 p-8 rounded-[2.5rem] relative">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Default Path</h3>
                        <p className="text-[10px] text-slate-400 font-bold">STANDARD D.TECH CURRICULUM</p>
                    </div>
                    <Calendar size={20} className="text-slate-400" />
                </div>
                <div className="space-y-1">
                    {defaultSchedule.map(course => (
                        <CourseCard 
                            key={course.id} 
                            course={course} 
                            onInfo={setSelectedCourse}
                            isHonors={honorsMap[course.id]}
                        />
                    ))}
                </div>
            </div>

            {/* User Plan */}
            <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-xl shadow-slate-100/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <CheckCircle2 size={120} />
                </div>
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-sm font-black text-orange-600 uppercase tracking-widest">My Personal Plan</h3>
                        <p className="text-[10px] text-slate-400 font-bold">CUSTOMIZED SEMESTER GOALS</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black bg-orange-100 text-orange-700 px-2 py-1 rounded-lg uppercase">{plannedCourses.length} Classes</span>
                    </div>
                </div>

                <div className="space-y-1 relative z-10">
                    {plannedCourses.map(course => (
                        <CourseCard 
                            key={course.id} 
                            course={course} 
                            onInfo={setSelectedCourse} 
                            onRemove={handleRemoveCourse}
                            isPlanned={true}
                            isHonors={honorsMap[course.id]}
                            onHonorsToggle={handleToggleHonors}
                        />
                    ))}
                    {plannedCourses.length === 0 && (
                        <div className="text-center py-20 bg-slate-50/50 rounded-[2rem] border-2 border-dashed border-slate-200">
                            <Plus className="mx-auto mb-4 text-slate-300" size={40} />
                            <p className="text-sm font-bold text-slate-400">Your plan is empty.<br/><span className="text-xs font-medium">Add classes from suggestions or search.</span></p>
                        </div>
                    )}
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* CE Suggestions */}
            <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Recommended CE</h3>
                        <p className="text-[10px] text-slate-400 font-bold">BASED ON MAJOR & GRAD REQS</p>
                    </div>
                    <Star size={20} className="text-orange-400 fill-orange-400" />
                </div>
                <div className="space-y-1">
                    {ceSuggestions.map(course => (
                        <CourseCard 
                            key={course.id} 
                            course={course} 
                            onInfo={setSelectedCourse} 
                            onAdd={handleAddCourse}
                        />
                    ))}
                </div>
            </div>

            {/* All d.tech Offerings */}
            <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm flex flex-col h-[480px]">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">D.tech Directory</h3>
                        <p className="text-[10px] text-slate-400 font-bold">SEARCH ALL CAMPUS OFFERINGS</p>
                    </div>
                    <Book size={20} className="text-slate-400" />
                </div>
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                        type="text" 
                        placeholder="Search d.tech catalog..." 
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-xs font-bold focus:ring-4 focus:ring-orange-500/10 transition-all"
                        value={dtSearch}
                        onChange={(e) => setDtSearch(e.target.value)}
                    />
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-1">
                    {filteredDtCourses.map(course => (
                        <CourseCard 
                            key={course.id} 
                            course={course} 
                            onInfo={setSelectedCourse} 
                            onAdd={handleAddCourse}
                            isHonors={honorsMap[course.id]}
                            onHonorsToggle={handleToggleHonors}
                        />
                    ))}
                </div>
            </div>
          </div>
        </section>

        {/* Right Column - Global Search & Filters */}
        <aside className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-slate-300 flex flex-col h-[800px]">
            <h2 className="text-xl font-black mb-8 flex items-center gap-3">
                <Search className="text-orange-500" size={24} />
                Global CE Finder
            </h2>

            <div className="space-y-8 flex-1 flex flex-col overflow-hidden">
                <section>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 block">SMCCD District Database</label>
                    <div className="relative group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={20} />
                        <input 
                            type="text" 
                            placeholder="Find Sky/CSM/Can classes..." 
                            className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/10 rounded-[1.5rem] text-sm font-bold text-white placeholder:text-slate-600 focus:bg-white/10 focus:border-orange-500/50 outline-none transition-all"
                            value={ceSearch}
                            onChange={(e) => setCeSearch(e.target.value)}
                        />
                    </div>
                </section>

                <section className="flex-1 overflow-y-auto custom-scrollbar pr-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 block">Results ({ceResults.length})</label>
                    <div className="space-y-1">
                        {ceResults.map(course => (
                            <div key={course.id} className="group relative bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl p-4 transition-all mb-2">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="text-xs font-black pr-8 text-slate-200">{course.title}</h4>
                                    <button onClick={() => setSelectedCourse(course)} className="text-slate-500 hover:text-orange-500"><Info size={14} /></button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-tighter">{course.college}</span>
                                        <div className="w-1 h-1 rounded-full bg-white/10" />
                                        <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-tighter">CRN {course.crn}</span>
                                    </div>
                                    <button 
                                        onClick={() => handleAddCourse(course)}
                                        className="p-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {ceResults.length === 0 && (
                            <div className="text-center py-12">
                                <p className="text-xs font-bold text-slate-600">No results found.</p>
                            </div>
                        )}
                    </div>
                </section>

                <section className="pt-8 border-t border-white/5">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-6 block">Advanced Filters</label>
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-[11px] font-bold text-slate-300">Max Textbook Cost</span>
                                <span className="text-xs font-black text-orange-500">$150</span>
                            </div>
                            <input type="range" min="0" max="300" className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-orange-500" />
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                            {['College of San Mateo', 'Cañada College', 'Skyline College'].map(col => (
                                <label key={col} className="flex items-center gap-3 cursor-pointer group p-3 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded-lg border-white/10 bg-white/5 text-orange-500 focus:ring-orange-500 accent-orange-500" />
                                    <span className="text-xs font-bold text-slate-400 group-hover:text-white transition-colors">{col}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
          </div>
          
          <button 
            onClick={() => setShowTutorial(true)}
            className="w-full flex items-center justify-center gap-3 py-5 text-sm font-black text-slate-500 hover:text-orange-600 transition-all bg-white rounded-[2rem] border border-slate-200 active:scale-95 shadow-sm"
          >
            <HelpCircle size={20} />
            Onboarding Tutorial
          </button>
        </aside>
      </main>

      {/* Info Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-500">
                <div className="bg-slate-900 p-10 text-white relative">
                    <button 
                        onClick={() => setSelectedCourse(null)} 
                        className="absolute top-8 right-8 p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors"
                    >
                        <Trash2 size={24} className="rotate-45" />
                    </button>
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-[10px] font-black bg-orange-500 text-white px-3 py-1.5 rounded-full uppercase tracking-widest">
                            {'crn' in selectedCourse ? 'College Course' : 'D.Tech Core'}
                        </span>
                        {'crn' in selectedCourse && (
                            <span className={`text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest ${(selectedCourse as CECourse).availableSeats > 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                                {(selectedCourse as CECourse).availableSeats > 0 ? 'Status: Open' : 'Status: Waitlist'}
                            </span>
                        )}
                    </div>
                    <h2 className="text-4xl font-black mb-2 leading-none tracking-tight">{selectedCourse.title}</h2>
                    <p className="text-slate-400 text-lg font-bold">
                        {'crn' in selectedCourse ? (selectedCourse as CECourse).college : 'Design Tech High School'}
                    </p>
                </div>

                <div className="p-10 grid grid-cols-2 gap-10 overflow-y-auto max-h-[55vh] custom-scrollbar">
                    <div className="space-y-10">
                        <section>
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Faculty Lead</label>
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200 shadow-sm">
                                    <User size={30} />
                                </div>
                                <div>
                                    <span className="text-lg font-black text-slate-800">{'crn' in selectedCourse ? (selectedCourse as CECourse).professor : (selectedCourse as DTechCourse).teacher}</span>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Lead Instructor</p>
                                </div>
                            </div>
                        </section>

                        {'crn' in selectedCourse && (
                            <section>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Registration Data</label>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">Course Reference (CRN)</span>
                                        <span className="text-sm font-black text-slate-800">{(selectedCourse as CECourse).crn}</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">Available Capacity</span>
                                        <span className={`text-sm font-black ${(selectedCourse as CECourse).availableSeats > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                            {(selectedCourse as CECourse).availableSeats} / {(selectedCourse as CECourse).totalSeats} SEATS
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">Material Costs</span>
                                        <span className="text-sm font-black text-orange-600">${(selectedCourse as CECourse).textbookCost}.00</span>
                                    </div>
                                </div>
                            </section>
                        )}

                        <section>
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">RMP Difficulty Rating</label>
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 bg-slate-900 text-white rounded-[1.25rem] flex items-center justify-center text-2xl font-black shadow-lg shadow-slate-200">
                                    {'crn' in selectedCourse ? (selectedCourse as CECourse).rmpDifficulty : '4.5'}
                                </div>
                                <div>
                                    <div className="flex text-orange-500 gap-0.5 mb-1">
                                        <Star size={14} fill="currentColor" />
                                        <Star size={14} fill="currentColor" />
                                        <Star size={14} fill="currentColor" />
                                        <Star size={14} fill="currentColor" />
                                        <Star size={14} />
                                    </div>
                                    <p className="text-[10px] font-black text-slate-400 tracking-wider">{'crn' in selectedCourse ? (selectedCourse as CECourse).reviewCount : '12'} VERIFIED REVIEWS</p>
                                </div>
                            </div>
                        </section>
                    </div>

                    <div className="space-y-10">
                        <section>
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Academic Value</label>
                            <div className="p-5 bg-slate-50 border border-slate-200 rounded-[2rem]">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 bg-orange-100 rounded-xl flex items-center justify-center">
                                        <GraduationCap size={18} className="text-orange-600" />
                                    </div>
                                    <span className="text-xs font-black text-slate-800 uppercase tracking-tight">
                                        {'crn' in selectedCourse ? 'Alternative Credential' : 'Core Requirement'}
                                    </span>
                                </div>
                                <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
                                    {'crn' in selectedCourse 
                                      ? 'This college-level course provides weighted d.tech credit and fulfills specific UC/CSU A-G requirements. Confirm eligibility with your counselor.'
                                      : 'Fulfills a standard high school graduation requirement for the Design Tech High School curriculum path.'
                                    }
                                </p>
                            </div>
                        </section>

                        <section>
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Enrollment Guide</label>
                            <div className="space-y-4">
                                {[
                                    'Secure "Concurrent Enrollment Form" from counselor.',
                                    'Create SMCCD student account via CCCApply.',
                                    'Submit signed high school permit to college portal.',
                                    'Register using CRN during open enrollment period.'
                                ].map((step, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <div className="w-5 h-5 rounded-full bg-orange-500 flex-shrink-0 mt-0.5 flex items-center justify-center text-[10px] font-black text-white">{idx + 1}</div>
                                        <p className="text-[11px] text-slate-700 font-bold leading-tight">{step}</p>
                                    </div>
                                ))}
                                <a href="https://smccd.edu/websmart" target="_blank" className="flex items-center justify-center gap-3 w-full py-4 mt-4 bg-slate-100 text-slate-800 rounded-2xl text-xs font-black hover:bg-slate-200 transition-all border border-slate-200">
                                    <ExternalLink size={16} />
                                    OPEN WEBSMART PORTAL
                                </a>
                            </div>
                        </section>
                    </div>
                </div>

                <div className="p-10 bg-slate-50 border-t border-slate-200 flex gap-4">
                    <button 
                        onClick={() => {
                            handleAddCourse(selectedCourse);
                            setSelectedCourse(null);
                        }}
                        className="flex-1 bg-orange-500 text-white text-lg font-black py-5 rounded-[1.5rem] hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 active:scale-[0.98]"
                    >
                        ADD TO SEMESTER PLAN
                    </button>
                    <button 
                        onClick={() => setSelectedCourse(null)}
                        className="px-10 bg-white text-slate-500 text-lg font-bold py-5 rounded-[1.5rem] border border-slate-200 hover:bg-slate-100 transition-all"
                    >
                        CLOSE
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* Tutorial Overlay */}
      {showTutorial && (
        <div className="fixed inset-0 z-[150] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-8 animate-in fade-in duration-500">
            <div className="bg-white max-w-2xl w-full rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-700">
                <div className="p-16 text-center">
                    <div className="w-24 h-24 bg-orange-100 rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-inner">
                        <BookOpen size={48} className="text-orange-500" />
                    </div>
                    <h2 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">Welcome to THUMP</h2>
                    <p className="text-slate-500 text-lg leading-relaxed mb-12 font-bold">
                        The definitive planning engine for Design Tech High School. Compare standard paths, find concurrent enrollment (CE) substitutes, and visualize your future.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-12">
                        <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 flex flex-col gap-4">
                            <div className="w-10 h-10 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                                <Plus size={20} />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-lg mb-1 tracking-tight">Plan with Purpose</h4>
                                <p className="text-xs text-slate-500 font-bold leading-relaxed">Add d.tech or SMCCD courses. If you add >2 CE classes, we'll flag it for counselor review.</p>
                            </div>
                        </div>
                        <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 flex flex-col gap-4">
                            <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center text-orange-500 shadow-lg shadow-slate-900/20">
                                <Search size={20} />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-lg mb-1 tracking-tight">Verified Database</h4>
                                <p className="text-xs text-slate-500 font-bold leading-relaxed">Browse live-mock data from Sky, CSM, and Can. Look for green "Substitute" tags.</p>
                            </div>
                        </div>
                    </div>

                    <button 
                        onClick={() => setShowTutorial(false)}
                        className="w-full bg-slate-900 text-white font-black py-6 rounded-[2rem] hover:bg-slate-800 transition-all flex items-center justify-center gap-3 text-xl shadow-2xl shadow-slate-300 active:scale-[0.98]"
                    >
                        START PLANNING NOW
                        <ArrowRight size={24} />
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
