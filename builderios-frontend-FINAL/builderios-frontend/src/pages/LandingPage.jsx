import { useState } from 'react';
import { Link } from 'react-router-dom';

/* ── Design tokens ───────────────────────────────────────────────────── */
const C = {
  cyan: '#00cfff', purple: '#7c3aed', green: '#00e87a',
  amber: '#f59e0b', pink: '#e040fb',
  bg0: '#05050b', bg1: '#08080f', bg2: '#0f0f1a', bg3: '#141424',
  border: '#1e1e30', border2: '#252540',
};

/* ── Reusable atoms ──────────────────────────────────────────────────── */
const Chip = ({ children, color = C.cyan }) => (
  <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full border"
    style={{ color, background: `${color}12`, borderColor: `${color}30` }}>{children}</span>
);

const Divider = () => <div className="border-t border-[#1e1e30] max-w-6xl mx-auto" />;

const GradText = ({ children }) => (
  <span style={{ background: `linear-gradient(135deg, ${C.cyan}, ${C.purple})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
    {children}
  </span>
);

/* ── Nav ─────────────────────────────────────────────────────────────── */
const Nav = () => (
  <nav className="sticky top-0 z-50 border-b border-[#1e1e30]"
    style={{ background: 'rgba(5,5,11,.92)', backdropFilter: 'blur(12px)' }}>
    <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-black font-bold text-sm" style={{ background: C.cyan }}>B</div>
        <span className="font-bold text-base text-slate-100 tracking-tight">BuilderOS</span>
        <Chip>BETA</Chip>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
        {[['#features','Features'],['#how','How it works'],['#pricing','Pricing'],['#faq','FAQ']].map(([h,l]) => (
          <a key={h} href={h} className="hover:text-slate-100 transition-colors">{l}</a>
        ))}
      </div>
      <div className="flex gap-2 items-center">
        <Link to="/login" className="px-3 py-1.5 rounded text-sm text-slate-400 hover:text-slate-100 transition-colors hidden sm:block">Log in</Link>
        <Link to="/signup" className="px-4 py-1.5 rounded-lg text-sm font-bold text-black transition-all hover:brightness-110"
          style={{ background: C.cyan }}>Start Free →</Link>
      </div>
    </div>
  </nav>
);

/* ── Hero ────────────────────────────────────────────────────────────── */
const Hero = () => (
  <section className="relative overflow-hidden text-center px-6 pt-24 pb-20"
    style={{ backgroundImage: 'radial-gradient(#1e1e30 1px,transparent 1px)', backgroundSize: '24px 24px' }}>
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(ellipse, rgba(0,207,255,.07) 0%, rgba(124,58,237,.05) 50%, transparent 70%)' }} />
    </div>
    <div className="relative max-w-3xl mx-auto">
      <div className="mb-6"><Chip>◉ AI-POWERED LIFE OPERATING SYSTEM</Chip></div>
      <h1 className="text-5xl sm:text-6xl font-bold leading-[1.05] mb-6" style={{ letterSpacing: '-1.5px' }}>
        Stop juggling tools.<br /><GradText>Run your life like a startup.</GradText>
      </h1>
      <p className="text-lg text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">
        BuilderOS connects your goals, tasks, habits, and decisions into one intelligent system. One score. Total clarity.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center mb-4">
        <Link to="/signup" className="px-8 py-4 rounded-xl text-base font-bold text-black transition-all hover:scale-[1.03] hover:brightness-105"
          style={{ background: `linear-gradient(135deg, ${C.cyan}, ${C.purple}33)`, boxShadow: `0 0 30px ${C.cyan}30` }}>
          Start Free — 2 min setup →
        </Link>
        <Link to="/login" className="px-8 py-4 rounded-xl text-base font-semibold text-slate-300 border border-[#252540] hover:border-[#3a3a5c] transition-colors">
          See Live Demo
        </Link>
      </div>
      <p className="text-xs text-slate-600 mb-14">No credit card · Free forever plan · Cancel anytime</p>

      {/* Stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 rounded-xl overflow-hidden border border-[#1e1e30]" style={{ background: C.bg1 }}>
        {[['12,400+','Active Users'],['94%','Report Higher Output'],['4.9 ★','Average Rating'],['3×','Goal Achievement Rate']].map(([v,l],i) => (
          <div key={i} className="py-5 text-center border-r border-[#1e1e30] last:border-0 sm:odd:border-b-0 border-b border-b-[#1e1e30]">
            <div className="text-xl font-bold font-mono" style={{ color: C.cyan }}>{v}</div>
            <div className="text-xs text-slate-500 mt-0.5">{l}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── App screenshot mockup ───────────────────────────────────────────── */
const AppPreview = () => (
  <section className="px-6 py-12 overflow-hidden">
    <div className="max-w-5xl mx-auto">
      <div className="relative rounded-2xl overflow-hidden border border-[#1e1e30]"
        style={{ background: C.bg1, boxShadow: `0 40px 80px rgba(0,0,0,.6), 0 0 0 1px #1e1e30, 0 0 60px ${C.cyan}08` }}>
        {/* Fake browser chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1e1e30]" style={{ background: C.bg0 }}>
          <div className="flex gap-1.5">{['#ff5f57','#febc2e','#28c840'].map(c => <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />)}</div>
          <div className="flex-1 mx-3 h-6 rounded-md flex items-center px-3" style={{ background: C.bg2 }}>
            <span className="text-xs text-slate-600 font-mono">app.builderios.com/dashboard</span>
          </div>
        </div>
        {/* Fake dashboard */}
        <div className="p-5">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="h-5 w-48 rounded mb-1.5" style={{ background: C.bg3 }} />
              <div className="h-3 w-32 rounded" style={{ background: C.bg3 }} />
            </div>
            <div className="flex gap-2">
              {[C.cyan, C.purple, C.green, C.amber].map((c,i) => (
                <div key={i} className="rounded-lg px-3 py-2 text-xs font-mono font-bold" style={{ background: `${c}15`, color: c, border: `1px solid ${c}25` }}>
                  {['82','4','8/10','12d'][i]} <span className="opacity-60 font-normal text-[10px]">{'Score Goals Tasks Streak'.split(' ')[i]}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Widget row */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Active Goals', items: ['Launch SaaS Product','Fitness & Health','Read 24 Books'], color: C.purple },
              { label: 'Today\'s Tasks', items: ['Write product spec','Design onboarding','Reply to investors'], color: C.cyan },
              { label: 'Habit Streaks', items: ['Deep Work 🔥12d','Morning Run 🔥8d','Read 30min 🔥21d'], color: C.green },
            ].map((w) => (
              <div key={w.label} className="rounded-xl p-4 border border-[#1e1e30]" style={{ background: C.bg2 }}>
                <div className="text-[10px] font-semibold uppercase tracking-wider mb-3" style={{ color: w.color }}>{w.label}</div>
                {w.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: w.color, opacity: 1 - i * 0.2 }} />
                    <span className="text-xs text-slate-400 truncate">{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ── Features ────────────────────────────────────────────────────────── */
const FEATURES = [
  { icon:'◎', color: C.purple, title:'Hierarchical Goals',   desc:'Break any life goal into milestones. Goals link to tasks and habits automatically.' },
  { icon:'▦', color: C.amber,  title:'Smart Task Engine',    desc:'Prioritize by energy, urgency, and goal alignment. Never lose what matters.' },
  { icon:'◈', color: C.green,  title:'Habit Intelligence',   desc:'28-day heatmaps, streak tracking, adaptive scheduling. See what sticks.' },
  { icon:'⟁', color: C.cyan,   title:'AI Decision Engine',   desc:'Enter any decision. Get risk scoring, predicted outcomes, and a step-by-step action plan.' },
  { icon:'◉', color: C.pink,   title:'Activity Tracker',     desc:'Browser-based focus sessions. Distraction alerts. See where your time actually goes.' },
  { icon:'▲', color: C.amber,  title:'Productivity Score',   desc:'One live score built from your real behavior — tasks, habits, goals, and decisions.' },
];

const Features = () => (
  <section id="features" className="px-6 py-16 max-w-6xl mx-auto">
    <div className="text-center mb-12">
      <Chip>◈ SIX MODULES. ONE SYSTEM.</Chip>
      <h2 className="text-4xl font-bold mt-4 mb-3 tracking-tight">Everything connected.<br /><GradText>Nothing siloed.</GradText></h2>
      <p className="text-slate-400 text-sm max-w-md mx-auto">Your goals drive your tasks. Your tasks reinforce your habits. Your score reflects all of it.</p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {FEATURES.map((f) => (
        <div key={f.title} className="group p-5 rounded-xl border transition-all duration-200 hover:-translate-y-1 cursor-default"
          style={{ background: C.bg1, borderColor: C.border }}
          onMouseEnter={e => e.currentTarget.style.borderColor = f.color + '55'}
          onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
          <div className="text-2xl mb-3" style={{ color: f.color }}>{f.icon}</div>
          <h3 className="text-sm font-semibold text-slate-100 mb-1.5">{f.title}</h3>
          <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

/* ── How it works ────────────────────────────────────────────────────── */
const HowItWorks = () => (
  <section id="how" className="px-6 py-16 border-t border-[#1e1e30]">
    <div className="max-w-4xl mx-auto text-center">
      <Chip>▦ THREE STEPS</Chip>
      <h2 className="text-4xl font-bold mt-4 mb-12 tracking-tight">Up and running in minutes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { n:'01', color: C.cyan,   icon:'◎', title:'Set your goals',   desc:'Add your top 3 goals. Break them into milestones. Takes 5 minutes.' },
          { n:'02', color: C.purple, icon:'◈', title:'Build your system', desc:'Link tasks and habits to goals. BuilderOS shows you what to do each day.' },
          { n:'03', color: C.green,  icon:'▲', title:'Track your OS score',desc:'Your score updates daily based on what you actually do. No self-grading.' },
        ].map((s) => (
          <div key={s.n} className="relative p-6 rounded-xl border text-left" style={{ background: C.bg1, borderColor: C.border }}>
            <div className="text-4xl font-bold font-mono mb-4 opacity-20" style={{ color: s.color }}>{s.n}</div>
            <div className="text-xl mb-3" style={{ color: s.color }}>{s.icon}</div>
            <h3 className="text-sm font-semibold text-slate-100 mb-2">{s.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── OS Score explainer ──────────────────────────────────────────────── */
const OSScore = () => (
  <section className="px-6 py-16 border-t border-[#1e1e30]">
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div>
        <Chip color={C.cyan}>◉ OS SCORE</Chip>
        <h2 className="text-3xl font-bold mt-4 mb-4 tracking-tight">One number that tells the truth</h2>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">Not a mood tracker. Not a checklist. BuilderOS calculates your score from actual behavior — tasks completed, habits kept, goals progressing, decisions made.</p>
        <div className="flex flex-col gap-3">
          {[['Tasks completed','30%',C.cyan],['Habit consistency','30%',C.green],['Goal progress','25%',C.purple],['Decision activity','15%',C.amber]].map(([l,w,c]) => (
            <div key={l} className="flex items-center gap-3">
              <span className="text-xs text-slate-400 w-36 flex-shrink-0">{l}</span>
              <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: C.bg3 }}>
                <div className="h-full rounded-full transition-all" style={{ width: w, background: c }} />
              </div>
              <span className="text-xs font-mono flex-shrink-0" style={{ color: c }}>{w}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center">
        <div className="relative w-48 h-48">
          <svg viewBox="0 0 192 192" className="w-full h-full" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="96" cy="96" r="80" fill="none" stroke={C.bg3} strokeWidth="10" />
            <circle cx="96" cy="96" r="80" fill="none" stroke="url(#sg)" strokeWidth="10" strokeLinecap="round" strokeDasharray="402 502" />
            <defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={C.cyan}/><stop offset="100%" stopColor={C.purple}/></linearGradient></defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold font-mono" style={{ color: C.cyan }}>82</span>
            <span className="text-xs text-slate-500 mt-0.5">/ 100</span>
            <span className="text-xs font-semibold mt-1" style={{ color: C.green }}>Excellent</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ── Testimonials ────────────────────────────────────────────────────── */
const TESTIMONIALS = [
  { name:'Sarah K.', role:'Founder, early-stage SaaS', avatar:'S', color: C.cyan,
    quote:"I used to live in Notion, ClickUp, and a habit app — all disconnected. BuilderOS replaced all three in one week. The OS score alone changed how I work." },
  { name:'Marcus T.', role:'Product Manager', avatar:'M', color: C.purple,
    quote:"The AI Decision Engine is unlike anything I've seen. I fed it our pivot decision and got back a risk analysis that was more rigorous than our team's 2-hour meeting." },
  { name:'Priya N.', role:'Graduate student', avatar:'P', color: C.green,
    quote:"I'm juggling a thesis, side projects, and fitness goals. BuilderOS is the first tool that actually connects all of them. My habit streak is now at 21 days." },
  { name:'James R.', role:'Indie hacker', avatar:'J', color: C.amber,
    quote:"The activity tracker showed me I was spending 90 minutes a day in distraction apps. That one insight paid for a lifetime subscription in week one." },
];

const Testimonials = () => (
  <section className="px-6 py-16 border-t border-[#1e1e30]">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <Chip color={C.purple}>◇ LOVED BY BUILDERS</Chip>
        <h2 className="text-4xl font-bold mt-4 tracking-tight">What our users say</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {TESTIMONIALS.map((t) => (
          <div key={t.name} className="p-6 rounded-xl border" style={{ background: C.bg1, borderColor: C.border }}>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">"{t.quote}"</p>
            <div className="flex items-center gap-3 border-t border-[#1e1e30] pt-4">
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                style={{ background: `${t.color}18`, border: `1px solid ${t.color}35`, color: t.color }}>{t.avatar}</div>
              <div>
                <p className="text-xs font-semibold text-slate-200">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </div>
              <div className="ml-auto text-xs text-amber-400 font-mono">★★★★★</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Compare ──────────────────────────────────────────────────────────── */
const COMPARE = [
  ['AI Decision Engine',       '✗','✗','✗','✓'],
  ['Goal ↔ Task ↔ Habit link', '✗','Manual','✗','✓ Auto'],
  ['Productivity Score',       '✗','Limited','✗','✓'],
  ['Activity Tracking',        '✗','Limited','✗','✓'],
  ['Life OS Model',            '✗','✗','✗','✓'],
  ['Free plan',                '✓','✓','✓','✓'],
];

const Compare = () => (
  <section className="px-6 py-16 border-t border-[#1e1e30]">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <Chip color={C.amber}>▲ COMPARISON</Chip>
        <h2 className="text-4xl font-bold mt-4 tracking-tight">Why BuilderOS wins</h2>
      </div>
      <div className="rounded-xl overflow-hidden border border-[#1e1e30]">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: C.bg0 }}>
              {['Feature','Notion','ClickUp','Todoist','BuilderOS ✦'].map((h,i)=>(
                <th key={h} className="py-3 px-4 text-left font-semibold"
                  style={{ color: i===4 ? C.cyan : '#6e6e9a', borderBottom: `1px solid ${C.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE.map(([feat,...vals],ri)=>(
              <tr key={ri} style={{ borderBottom: `1px solid ${C.border}`, background: ri%2 ? C.bg0 : 'transparent' }}>
                <td className="py-3 px-4 text-slate-300 font-medium text-xs">{feat}</td>
                {vals.map((v,vi)=>(
                  <td key={vi} className="py-3 px-4 text-center text-xs font-mono"
                    style={{ color: v==='✓'||v==='✓ Auto' ? C.green : v==='✗' ? '#3a3a5c' : vi===3 ? C.cyan : '#6e6e9a', fontWeight: vi===3?700:400 }}>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

/* ── Pricing ─────────────────────────────────────────────────────────── */
const Pricing = () => {
  const [annual, setAnnual] = useState(true);
  return (
    <section id="pricing" className="px-6 py-16 border-t border-[#1e1e30]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <Chip color={C.green}>◇ PRICING</Chip>
          <h2 className="text-4xl font-bold mt-4 mb-4 tracking-tight">Simple pricing</h2>
          <div className="inline-flex rounded-lg p-1 gap-1" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
            {[['Monthly', false],['Annual — save 40%', true]].map(([l,v]) => (
              <button key={l} onClick={() => setAnnual(v)}
                className="px-4 py-1.5 rounded text-xs font-semibold transition-all"
                style={{ background: annual === v ? C.cyan : 'transparent', color: annual === v ? '#000' : '#6e6e9a' }}>{l}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            { name:'Free', price:0, color:'#6e6e9a', features:['3 Goals','10 Tasks','5 Habits','Basic Analytics','Community'], cta:'Start Free', popular:false },
            { name:'Pro', price: annual?9:15, color: C.cyan, popular:true, features:['Unlimited Everything','AI Decision Engine ⟁','Activity Tracker','Advanced Analytics','Priority Support'], cta:'Start Pro Trial' },
          ].map(p=>(
            <div key={p.name} className="p-6 rounded-xl border transition-all hover:-translate-y-1 duration-200"
              style={{ background: C.bg1, borderColor: p.popular ? C.cyan : C.border,
                boxShadow: p.popular ? `0 0 30px ${C.cyan}15` : 'none' }}>
              {p.popular && <div className="text-[10px] font-bold text-black px-2.5 py-0.5 rounded-full mb-3 inline-block" style={{ background: C.cyan }}>MOST POPULAR</div>}
              <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: p.color }}>{p.name}</div>
              <div className="text-4xl font-bold font-mono mb-1">${p.price}<span className="text-sm text-slate-500 font-sans font-normal">/mo</span></div>
              {p.popular && annual && <p className="text-xs text-slate-500 mb-3">Billed annually · save $72/yr</p>}
              <div className="flex flex-col gap-2 my-5">
                {p.features.map(f=><div key={f} className="flex gap-2 text-xs text-slate-400"><span style={{ color: p.color }}>✓</span>{f}</div>)}
              </div>
              <Link to="/signup" className="block w-full py-2.5 rounded-lg text-sm font-bold text-center transition-all"
                style={{ background: p.popular ? C.cyan : C.bg3, color: p.popular ? '#000' : '#e2e8f0', border: p.popular ? 'none' : `1px solid ${C.border2}` }}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── Founder story ───────────────────────────────────────────────────── */
const Founder = () => (
  <section className="px-6 py-16 border-t border-[#1e1e30]">
    <div className="max-w-2xl mx-auto text-center">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-5"
        style={{ background: `linear-gradient(135deg, ${C.cyan}30, ${C.purple}30)`, border: `1px solid ${C.cyan}35`, color: C.cyan }}>D</div>
      <p className="text-lg text-slate-200 leading-relaxed mb-5 italic">
        "I had 8 tabs open — Notion, Todoist, a habit tracker, a decision journal, and a spreadsheet for goals. I was so busy managing my productivity system that I never had time to actually be productive."
      </p>
      <p className="text-sm text-slate-400 leading-relaxed mb-6">
        BuilderOS started as my personal experiment to connect everything. After sharing it with a few founder friends and watching their faces when they saw the OS Score update live for the first time — I knew it needed to exist.
      </p>
      <div className="flex flex-col items-center gap-0.5">
        <span className="text-sm font-semibold text-slate-200">Dev Mehta</span>
        <span className="text-xs text-slate-500">Founder, BuilderOS · Previously Product @ Stripe</span>
      </div>
    </div>
  </section>
);

/* ── FAQ ──────────────────────────────────────────────────────────────── */
const FAQS = [
  ['Is BuilderOS really free?', 'Yes. The Free plan is free forever — 3 goals, 10 tasks, 5 habits. No credit card required to start.'],
  ['How is this different from Notion or ClickUp?', 'Those tools are flexible workspaces. BuilderOS is an opinionated productivity OS. It tells you what to do, scores your behavior, and connects your goals to your daily actions automatically.'],
  ['What does the AI Decision Engine actually do?', 'You describe a decision you need to make. BuilderOS returns: a recommendation, the reasoning behind it, a risk level (low/medium/high), and a step-by-step action plan. It\'s structured analysis, not a chatbot.'],
  ['How is the Productivity Score calculated?', 'It\'s a weighted composite: task completion (30%), habit consistency (30%), goal progress (25%), and decision activity (15%). It updates daily based on your actual behavior.'],
  ['Is my data private?', 'Yes. Your data is stored securely on MongoDB Atlas with encrypted JWT sessions. We don\'t sell data or serve ads. See our privacy policy for full details.'],
  ['Can I import from Notion or Todoist?', 'Import isn\'t available in the current version, but it\'s on our roadmap. For now, most users spend about 10 minutes setting up their initial goals and habits.'],
];

const FAQ = () => {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="px-6 py-16 border-t border-[#1e1e30]">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <Chip>◈ FAQ</Chip>
          <h2 className="text-4xl font-bold mt-4 tracking-tight">Common questions</h2>
        </div>
        <div className="flex flex-col gap-2">
          {FAQS.map(([q,a],i) => (
            <div key={i} className="rounded-xl border overflow-hidden transition-all"
              style={{ borderColor: open===i ? C.cyan+'50' : C.border, background: C.bg1 }}>
              <button className="w-full text-left flex items-center justify-between p-4 gap-3"
                onClick={() => setOpen(open===i ? null : i)}>
                <span className="text-sm font-medium text-slate-200">{q}</span>
                <span className="text-slate-500 text-lg flex-shrink-0 transition-transform duration-200"
                  style={{ transform: open===i ? 'rotate(45deg)' : 'none', color: open===i ? C.cyan : undefined }}>+</span>
              </button>
              {open===i && <p className="px-4 pb-4 text-xs text-slate-400 leading-relaxed border-t border-[#1e1e30] pt-3">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── Final CTA ───────────────────────────────────────────────────────── */
const FinalCTA = () => (
  <section className="px-6 py-20 border-t border-[#1e1e30] text-center relative overflow-hidden">
    <div className="absolute inset-0 pointer-events-none"
      style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,207,255,.05) 0%, transparent 70%)' }} />
    <div className="relative max-w-xl mx-auto">
      <h2 className="text-4xl font-bold tracking-tight mb-4">Ready to build your best self?</h2>
      <p className="text-slate-400 text-sm mb-8 leading-relaxed">Join 12,400+ founders, students, and professionals who run their life on BuilderOS.</p>
      <Link to="/signup" className="inline-block px-10 py-4 rounded-xl text-base font-bold text-black transition-all hover:scale-105 hover:brightness-105"
        style={{ background: `linear-gradient(135deg, ${C.cyan}, ${C.cyan}cc)`, boxShadow: `0 0 40px ${C.cyan}30` }}>
        Start for Free — No Card Required →
      </Link>
      <p className="text-xs text-slate-600 mt-5">© {new Date().getFullYear()} BuilderOS, Inc. · Privacy · Terms</p>
    </div>
  </section>
);

/* ── Root ────────────────────────────────────────────────────────────── */
const LandingPage = () => (
  <div className="min-h-screen bg-[#05050b] text-slate-100">
    <Nav />
    <Hero />
    <AppPreview />
    <Features />
    <Divider />
    <HowItWorks />
    <OSScore />
    <Testimonials />
    <Compare />
    <Pricing />
    <Founder />
    <FAQ />
    <FinalCTA />
  </div>
);

export default LandingPage;
