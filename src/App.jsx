import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard, FileText, Palette, Target, BarChart2, Map,
  MessageSquare, Award, Sparkles, Moon, Sun, Menu, X, Plus, Trash2,
  CheckCircle, Printer, ChevronRight, Send, RefreshCw, Zap, TrendingUp, Brain, Globe
} from 'lucide-react';

const DEFAULT_RESUME = {
  fullName: "Alex Rivera",
  title: "Senior Full Stack Engineer",
  email: "alex.rivera@example.com",
  phone: "+1 (555) 234-5678",
  location: "San Francisco, CA",
  summary: "Results-driven Software Engineer with 6+ years building scalable web apps with React, Node.js, and Cloud APIs.",
  skills: ["JavaScript", "React.js", "TypeScript", "Node.js", "Tailwind CSS", "GraphQL", "AWS", "Docker"],
  education: [{ id: 1, institution: "UC Berkeley", degree: "B.S. Computer Science", year: "2015 - 2019" }],
  experience: [{ id: 1, company: "TechPulse", role: "Lead Frontend Engineer", duration: "2022 - Present", description: "Led 5 engineers. Boosted page speed by 42% and added AI search features for 100k+ active users." }],
  projects: [{ id: 1, name: "AI Summarizer", technologies: "React, Python, OpenAI API", description: "Distills 50+ page PDFs into actionable bullet points. 1.2k GitHub stars." }]
};

const DEFAULT_ROADMAP = [
  { id: 'js', name: 'JavaScript Deep Dive', category: 'Core', status: 'completed', duration: '2 wks' },
  { id: 'react', name: 'React Architecture', category: 'Frontend', status: 'completed', duration: '3 wks' },
  { id: 'ts', name: 'TypeScript Patterns', category: 'Language', status: 'in-progress', duration: '2 wks' },
  { id: 'node', name: 'Node.js Microservices', category: 'Backend', status: 'pending', duration: '3 wks' },
  { id: 'aws', name: 'AWS Cloud Deployment', category: 'DevOps', status: 'pending', duration: '4 wks' }
];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [isGenerating, setIsGenerating] = useState(false);

  const [resume, setResume] = useState(() => {
    const saved = localStorage.getItem('resumeseai_data');
    return saved ? JSON.parse(saved) : DEFAULT_RESUME;
  });

  const [roadmap, setRoadmap] = useState(() => {
    const saved = localStorage.getItem('resumeseai_roadmap');
    return saved ? JSON.parse(saved) : DEFAULT_ROADMAP;
  });

  useEffect(() => { localStorage.setItem('resumeseai_data', JSON.stringify(resume)); }, [resume]);
  useEffect(() => { localStorage.setItem('resumeseai_roadmap', JSON.stringify(roadmap)); }, [roadmap]);

  const triggerAiGenerator = (type) => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      if (type === 'summary') {
        setResume(p => ({ ...p, summary: `High-performing ${p.title || 'Engineer'} with proven expertise in scaling systems, driving key product metrics, and integrating AI to elevate user experience by 45%.` }));
      } else if (type === 'skills') {
        setResume(p => ({ ...p, skills: Array.from(new Set([...p.skills, "Next.js", "Jest", "CI/CD"])) }));
      }
    }, 800);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'builder', label: 'Resume Builder', icon: FileText },
    { id: 'templates', label: 'Templates', icon: Palette },
    { id: 'ats', label: 'ATS Analyzer', icon: Target },
    { id: 'skills', label: 'Skill Gap', icon: BarChart2 },
    { id: 'roadmap', label: 'Roadmap', icon: Map },
    { id: 'assistant', label: 'Career Assistant', icon: MessageSquare },
    { id: 'interview', label: 'Interview Prep', icon: Brain },
    { id: 'portfolio', label: 'Portfolio', icon: Globe },
  ];

  return (
    <div className={`min-h-screen font-sans ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Mobile Top Header */}
      <header className={`lg:hidden flex items-center justify-between p-4 border-b ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-500" />
          <span className="font-bold text-lg">ResumeAI Pro</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-lg bg-slate-800 text-amber-400">
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg bg-slate-800">
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`fixed inset-y-0 left-0 z-40 w-60 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-200 border-r ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} flex flex-col justify-between p-4`}>
          <div>
            <div className="hidden lg:flex items-center gap-2 pb-6 border-b border-slate-800 mb-4">
              <Sparkles className="w-6 h-6 text-blue-500" />
              <h1 className="font-bold text-xl tracking-tight">ResumeAI Pro</h1>
            </div>
            <nav className="space-y-1">
              {navItems.map(item => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button key={item.id} onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                      active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                    }`}>
                    <Icon className="w-4 h-4" /> {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs">
            <span>{resume.fullName || 'User'}</span>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-1.5 rounded-lg bg-slate-800 text-amber-400">
              {isDarkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 lg:ml-60 p-4 lg:p-8 max-w-6xl">
          {isGenerating && (
            <div className="mb-4 p-3 rounded-xl bg-blue-600/20 text-blue-300 border border-blue-500/30 text-xs flex items-center gap-2 animate-pulse">
              <RefreshCw className="w-4 h-4 animate-spin" /> AI generating content...
            </div>
          )}

          {}
          {activeTab === 'dashboard' && <Dashboard resume={resume} roadmap={roadmap} setActiveTab={setActiveTab} />}
          {activeTab === 'builder' && <Builder resume={resume} setResume={setResume} triggerAi={triggerAiGenerator} selectedTemplate={selectedTemplate} />}
          {activeTab === 'templates' && <Templates selectedTemplate={selectedTemplate} setSelectedTemplate={setSelectedTemplate} setActiveTab={setActiveTab} />}
          {activeTab === 'ats' && <Ats resume={resume} />}
          {activeTab === 'skills' && <Skills />}
          {activeTab === 'roadmap' && <Roadmap roadmap={roadmap} setRoadmap={setRoadmap} />}
          {activeTab === 'assistant' && <Assistant resume={resume} />}
          {activeTab === 'interview' && <Interview />}
          {activeTab === 'portfolio' && <Portfolio resume={resume} isDarkMode={isDarkMode} />}
        </main>
      </div>
    </div>
  );
}

function Dashboard({ resume, roadmap, setActiveTab }) {
  const completed = roadmap.filter(r => r.status === 'completed').length;
  const pct = Math.round((completed / roadmap.length) * 100);

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white space-y-2">
        <h2 className="text-2xl font-bold">Welcome back, {resume.fullName}!</h2>
        <p className="text-xs text-blue-100">Resume compatibility rate is in top 12% of software applicants.</p>
        <button onClick={() => setActiveTab('builder')} className="mt-2 px-4 py-1.5 bg-white text-blue-700 text-xs font-bold rounded-lg shadow">Edit Resume</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'ATS Score', val: '87%', icon: Target, color: 'text-emerald-400' },
          { label: 'Job Match', val: '82%', icon: CheckCircle, color: 'text-blue-400' },
          { label: 'Strength', val: '91%', icon: TrendingUp, color: 'text-purple-400' },
          { label: 'Completion', val: '95%', icon: Award, color: 'text-amber-400' }
        ].map((m, i) => (
          <div key={i} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="flex justify-between text-xs text-slate-400"><span>{m.label}</span><m.icon className={`w-4 h-4 ${m.color}`} /></div>
            <p className="text-xl font-bold">{m.val}</p>
          </div>
        ))}
      </div>

      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex justify-between text-xs font-semibold">
          <span>Roadmap Mastery</span>
          <span className="text-blue-400">{pct}%</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 rounded-full transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}

function Builder({ resume, setResume, triggerAi, selectedTemplate }) {
  const [subTab, setSubTab] = useState('personal');

  const updateRes = (f, v) => setResume(p => ({ ...p, [f]: v }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center p-4 bg-slate-900 border border-slate-800 rounded-xl">
        <h2 className="font-bold text-sm">Resume Builder</h2>
        <div className="flex gap-2">
          <button onClick={() => triggerAi('summary')} className="px-3 py-1.5 bg-purple-600/20 text-purple-300 border border-purple-500/30 text-xs font-semibold rounded-lg flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> AI Summary
          </button>
          <button onClick={() => window.print()} className="px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg flex items-center gap-1">
            <Printer className="w-3 h-3" /> Print PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl text-xs overflow-x-auto">
            {['personal', 'experience', 'projects', 'skills'].map(t => (
              <button key={t} onClick={() => setSubTab(t)} className={`px-3 py-1.5 rounded-lg capitalize ${subTab === t ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'}`}>{t}</button>
            ))}
          </div>

          {subTab === 'personal' && (
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3 text-xs">
              <input type="text" placeholder="Full Name" value={resume.fullName} onChange={e => updateRes('fullName', e.target.value)} className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100" />
              <input type="text" placeholder="Title" value={resume.title} onChange={e => updateRes('title', e.target.value)} className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100" />
              <input type="email" placeholder="Email" value={resume.email} onChange={e => updateRes('email', e.target.value)} className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100" />
              <textarea rows={3} placeholder="Summary" value={resume.summary} onChange={e => updateRes('summary', e.target.value)} className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100" />
            </div>
          )}

          {subTab === 'experience' && (
            <div className="space-y-3 text-xs">
              {resume.experience.map((exp, i) => (
                <div key={exp.id} className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
                  <input type="text" placeholder="Company" value={exp.company} onChange={e => {
                    const u = [...resume.experience]; u[i].company = e.target.value; setResume(p => ({ ...p, experience: u }));
                  }} className="w-full p-2 bg-slate-800 border border-slate-700 rounded" />
                  <textarea rows={2} placeholder="Description" value={exp.description} onChange={e => {
                    const u = [...resume.experience]; u[i].description = e.target.value; setResume(p => ({ ...p, experience: u }));
                  }} className="w-full p-2 bg-slate-800 border border-slate-700 rounded" />
                </div>
              ))}
            </div>
          )}

          {subTab === 'projects' && (
            <div className="space-y-3 text-xs">
              {resume.projects.map((proj, i) => (
                <div key={proj.id} className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
                  <input type="text" placeholder="Project Title" value={proj.name} onChange={e => {
                    const u = [...resume.projects]; u[i].name = e.target.value; setResume(p => ({ ...p, projects: u }));
                  }} className="w-full p-2 bg-slate-800 border border-slate-700 rounded" />
                  <textarea rows={2} placeholder="Description" value={proj.description} onChange={e => {
                    const u = [...resume.projects]; u[i].description = e.target.value; setResume(p => ({ ...p, projects: u }));
                  }} className="w-full p-2 bg-slate-800 border border-slate-700 rounded" />
                </div>
              ))}
            </div>
          )}

          {subTab === 'skills' && (
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3 text-xs">
              <button onClick={() => triggerAi('skills')} className="text-purple-400 font-bold flex items-center gap-1"><Sparkles className="w-3 h-3" /> Auto Suggest Skills</button>
              <div className="flex flex-wrap gap-1">
                {resume.skills.map((s, i) => (
                  <span key={i} className="px-2 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Live Preview Canvas */}
        <div className="lg:col-span-6">
          <div className={`p-6 rounded-xl border ${selectedTemplate === 'minimal' ? 'bg-white text-slate-900 border-slate-300' : 'bg-slate-900 text-slate-100 border-slate-800'} space-y-3 text-xs shadow-2xl`}>
            <div className="border-b border-slate-700 pb-2">
              <h1 className="text-xl font-bold">{resume.fullName}</h1>
              <p className="text-blue-400 font-medium">{resume.title}</p>
              <p className="text-[10px] text-slate-400">{resume.email} • {resume.phone} • {resume.location}</p>
            </div>
            <div><h3 className="font-bold uppercase text-[10px] text-blue-400">Summary</h3><p>{resume.summary}</p></div>
            <div>
              <h3 className="font-bold uppercase text-[10px] text-blue-400 mb-1">Experience</h3>
              {resume.experience.map(e => <div key={e.id} className="mb-2"><p className="font-bold">{e.role} — {e.company}</p><p className="text-[11px] opacity-80">{e.description}</p></div>)}
            </div>
            <div>
              <h3 className="font-bold uppercase text-[10px] text-blue-400 mb-1">Skills</h3>
              <div className="flex flex-wrap gap-1">{resume.skills.map((s, i) => <span key={i} className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-300 text-[10px]">{s}</span>)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Templates({ selectedTemplate, setSelectedTemplate, setActiveTab }) {
  const tpls = [
    { id: 'modern', name: 'Modern Minimal', tag: 'Popular', bg: 'bg-slate-900 text-slate-100' },
    { id: 'minimal', name: 'Classic White', tag: 'ATS Safe', bg: 'bg-white text-slate-900' },
    { id: 'executive', name: 'Executive Dark', tag: 'Executive', bg: 'bg-slate-950 text-slate-100' }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Resume Templates</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tpls.map(t => (
          <div key={t.id} onClick={() => setSelectedTemplate(t.id)} className={`p-4 rounded-xl border cursor-pointer ${selectedTemplate === t.id ? 'border-blue-500 bg-slate-900' : 'border-slate-800 bg-slate-900/40'} space-y-3`}>
            <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 font-bold">{t.tag}</span>
            <div className={`h-28 rounded p-2 border border-slate-700 ${t.bg}`}><p className="font-bold text-xs">Sample Resume Header</p></div>
            <h3 className="font-bold text-sm">{t.name}</h3>
            <button onClick={() => { setSelectedTemplate(t.id); setActiveTab('builder'); }} className="w-full py-1.5 bg-blue-600 text-white rounded text-xs font-semibold">Select Template</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Ats({ resume }) {
  const [jd, setJd] = useState("Looking for a Senior Full Stack React Developer skilled in JavaScript, TypeScript, Node.js, REST APIs, GraphQL, AWS, and Docker.");
  const [result, setResult] = useState(null);

  const runScan = () => {
    const keywords = ['react', 'typescript', 'javascript', 'node', 'aws', 'docker', 'graphql', 'rest'];
    const resText = JSON.stringify(resume).toLowerCase();
    const matched = keywords.filter(k => resText.includes(k));
    const missing = keywords.filter(k => !resText.includes(k));
    setResult({ score: Math.round((matched.length / keywords.length) * 100), matched, missing });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">ATS Resume Analyzer</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3 text-xs">
          <textarea rows={8} value={jd} onChange={e => setJd(e.target.value)} className="w-full p-2 bg-slate-800 border border-slate-700 rounded text-slate-100" />
          <button onClick={runScan} className="w-full py-2 bg-blue-600 text-white font-bold rounded">Run ATS Scan</button>
        </div>

        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-4 text-xs">
          {result ? (
            <>
              <div className="flex items-center gap-3"><span className="text-2xl font-bold text-blue-400">{result.score}%</span><span>ATS Match Score</span></div>
              <div><span className="font-bold block">Matched:</span><div className="flex flex-wrap gap-1">{result.matched.map((m, i) => <span key={i} className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">✓ {m}</span>)}</div></div>
              {result.missing.length > 0 && <div><span className="font-bold block">Missing:</span><div className="flex flex-wrap gap-1">{result.missing.map((m, i) => <span key={i} className="px-2 py-0.5 rounded bg-red-500/20 text-red-300">+ {m}</span>)}</div></div>}
            </>
          ) : <p className="text-slate-500">Click Run ATS Scan to test compatibility.</p>}
          <p className="text-[10px] text-slate-500 italic text-center border-t border-slate-800 pt-2">
            ATS score is an AI-generated compatibility estimate and is not a guaranteed employer ATS result.
          </p>
        </div>
      </div>
    </div>
  );
}

function Skills() {
  const list = [
    { skill: 'JavaScript', pct: 90 }, { skill: 'React.js', pct: 85 },
    { skill: 'TypeScript', pct: 60 }, { skill: 'Node.js', pct: 50 }, { skill: 'AWS Cloud', pct: 30 }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Skill Gap Analysis</h2>
      <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
        {list.map((s, i) => (
          <div key={i} className="space-y-1 text-xs">
            <div className="flex justify-between"><span>{s.skill}</span><span className="font-bold text-blue-400">{s.pct}%</span></div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${s.pct}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Roadmap({ roadmap, setRoadmap }) {
  const toggle = (id) => {
    setRoadmap(p => p.map(item => item.id === id ? { ...item, status: item.status === 'completed' ? 'pending' : 'completed' } : item));
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Learning Roadmap</h2>
      <div className="space-y-2">
        {roadmap.map((r, i) => (
          <div key={r.id} onClick={() => toggle(r.id)} className={`p-3 rounded-xl border cursor-pointer flex justify-between items-center text-xs ${r.status === 'completed' ? 'bg-slate-900/40 border-slate-800 opacity-60' : 'bg-slate-900 border-blue-500/30'}`}>
            <span className={r.status === 'completed' ? 'line-through' : 'font-bold'}>{i + 1}. {r.name} ({r.category})</span>
            <span className={`px-2 py-0.5 rounded-full font-bold ${r.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
              {r.status === 'completed' ? '✓ Completed' : '→ Pending'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Assistant({ resume }) {
  const [msg, setMsg] = useState([{ s: 'ai', text: `Hi ${resume.fullName}! Ask me any career or negotiation question.` }]);
  const [inp, setInp] = useState('');

  const send = (e) => {
    e.preventDefault();
    if (!inp.trim()) return;
    const txt = inp; setInp('');
    setMsg(p => [...p, { s: 'user', text: txt }]);
    setTimeout(() => {
      setMsg(p => [...p, { s: 'ai', text: "Focusing on quantifiable achievements and using the STAR framework will yield the best results for your interviews." }]);
    }, 500);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Career Assistant</h2>
      <div className="h-80 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between text-xs">
        <div className="overflow-y-auto space-y-2">
          {msg.map((m, i) => (
            <div key={i} className={`flex ${m.s === 'user' ? 'justify-end' : 'justify-start'}`}>
              <span className={`p-2.5 rounded-xl max-w-xs ${m.s === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-200'}`}>{m.text}</span>
            </div>
          ))}
        </div>
        <form onSubmit={send} className="flex gap-2 pt-2 border-t border-slate-800">
          <input type="text" value={inp} onChange={e => setInp(e.target.value)} placeholder="Type career question..." className="flex-1 p-2 bg-slate-800 border border-slate-700 rounded text-slate-100" />
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white font-bold rounded flex items-center gap-1"><Send className="w-3.5 h-3.5" /></button>
        </form>
      </div>
    </div>
  );
}

function Interview() {
  const [ans, setAns] = useState('');
  const [fb, setFb] = useState(null);

  return (
    <div className="space-y-4 text-xs">
      <h2 className="text-xl font-bold">Interview Practice</h2>
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
        <p className="font-bold text-sm text-blue-400">Question: "How do you optimize render performance in React?"</p>
        <textarea rows={4} value={ans} onChange={e => setAns(e.target.value)} placeholder="Type answer using STAR technique..." className="w-full p-2 bg-slate-800 border border-slate-700 rounded text-slate-100" />
        <button onClick={() => setFb({ score: 88, tip: "Great mention of key hooks (useMemo, React.memo). Add clear metric outcomes." })} className="px-4 py-2 bg-blue-600 text-white font-bold rounded">Evaluate</button>
        {fb && <div className="p-3 bg-slate-800/80 rounded border border-slate-700 space-y-1"><p className="font-bold text-emerald-400">Score: {fb.score}/100</p><p>{fb.tip}</p></div>}
      </div>
    </div>
  );
}

function Portfolio({ resume, isDarkMode }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Auto Portfolio Site</h2>
      <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-slate-900 text-slate-100 border-slate-800' : 'bg-white text-slate-900 border-slate-200'} space-y-4 text-xs shadow-xl`}>
        <div className="border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-bold">{resume.fullName}</h1>
          <p className="text-blue-400 font-semibold">{resume.title}</p>
          <p className="mt-1 opacity-80">{resume.summary}</p>
        </div>
        <div>
          <h3 className="font-bold text-blue-400 mb-2">Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {resume.projects.map(p => (
              <div key={p.id} className="p-3 bg-slate-950/40 border border-slate-800 rounded-lg">
                <p className="font-bold">{p.name}</p>
                <p className="opacity-80 mt-1">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}