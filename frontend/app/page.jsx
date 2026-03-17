import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="bg-dark-950 text-slate-200 font-sans antialiased overflow-x-hidden">
      

<nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-dark-950/80 backdrop-blur-md">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="flex justify-between h-16 items-center">
<div className="flex items-center gap-2">
<div className="w-8 h-8 gradient-bg rounded-custom flex items-center justify-center text-white font-bold text-sm">OB</div>
<span className="text-xl font-bold tracking-tight text-white">Onboarding Buddy</span>
</div>
<div className="hidden md:flex space-x-8 text-sm font-medium text-slate-400">
<a className="hover:text-primary transition-colors" href="#features">Features</a>
<a className="hover:text-primary transition-colors" href="#how-it-works">How it Works</a>
<a className="hover:text-primary transition-colors" href="#pricing">Pricing</a>
</div>
<div className="flex items-center gap-4">
<Link href="/login"><button className="text-sm font-semibold text-slate-300 hover:text-primary px-4 py-2 transition-colors">Log in</button></Link>
<Link href="/signup"><button className="text-sm font-semibold text-white gradient-bg px-5 py-2.5 rounded-custom hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">Get Started</button></Link>
</div>
</div>
</div>
</nav>


<section className="relative pt-20 pb-24 overflow-hidden">
<div className="blob-bg -top-24 -left-24"></div>
<div className="blob-bg top-1/2 -right-24"></div>
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="grid lg:grid-cols-2 gap-12 items-center">
<div data-purpose="hero-content">
<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
<span className="relative flex h-2 w-2">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
<span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
</span>
            Meet your new AI Teammate
          </div>
<h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6 text-white">
            Onboard Developers <span className="gradient-text">10x Faster</span> with AI
          </h1>
<p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
            Onboarding Buddy is an autonomous onboarding agent that guides new hires through your tech stack, codebase, and culture without bothering your senior engineers.
          </p>
<div className="flex flex-col sm:flex-row gap-4">
<Link href="/signup"><button className="bg-primary text-white font-bold py-4 px-8 rounded-custom hover:bg-opacity-90 transition-all shadow-xl shadow-primary/25">Get Started Free</button></Link>
<a href="https://www.youtube.com/watch?v=VekpyVRrZdw" target="_blank" rel="noopener noreferrer" className="bg-white/5 border border-white/10 text-slate-200 font-bold py-4 px-8 rounded-custom hover:bg-white/10 transition-all flex items-center justify-center gap-2">
<svg fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              View Demo
            </a>
</div>
</div>
<div className="relative" data-purpose="hero-mockup">

<div className="glass-card rounded-custom p-6 relative z-10">
<div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-4">
<div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white text-lg">🤖</div>
<div>
<h4 className="font-bold text-sm text-white">Onboarding Buddy AI Agent</h4>
<p className="text-xs text-slate-400">Online | Helping Alex Onboard</p>
</div>
</div>
<div className="space-y-4 h-[320px] overflow-y-auto pr-2">

<div className="flex gap-3">
<div className="flex-1 bg-white/5 p-3 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-sm border border-white/5">
                  Welcome to the Engineering team, Alex! 👋 I've detected your system is macOS. Shall we start by setting up your <strong>local Docker environment</strong>?
                </div>
</div>

<div className="flex gap-3 justify-end">
<div className="flex-1 bg-primary text-white p-3 rounded-tl-2xl rounded-bl-2xl rounded-br-2xl text-sm max-w-[80%]">
                  Yes please! I also need access to the 'payment-gateway' repo.
                </div>
</div>

<div className="flex gap-3">
<div className="flex-1 bg-white/5 p-3 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-sm border border-white/5">
                  I've sent a request to the DevOps team for repo access. While we wait, I've generated a custom <span className="underline decoration-primary">Learning Path</span> for our microservices architecture. Ready?
                </div>
</div>
</div>
<div className="mt-4 pt-4 border-t border-white/10 flex gap-2">
<div className="flex-1 bg-white/5 rounded-full px-4 py-2 text-sm text-slate-500 border border-white/10">Type a message...</div>
<div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white">
<svg fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="18" xmlns="http://www.w3.org/2000/svg"><line x1="22" x2="11" y1="2" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
</div>
</div>
</div>

<div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary/20 rounded-custom -z-0"></div>
</div>
</div>
</div>
</section>


<section className="py-12 border-y border-white/10 bg-dark-900">
<div className="max-w-7xl mx-auto px-4">
<p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-widest mb-8">Trusted by modern engineering teams</p>
<div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-30 grayscale invert hover:grayscale-0 hover:opacity-60 transition-all">
<img alt="Logo" className="h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmqv0J_inldWUAcUrKxadkXXRTRK1Am6zg9OVCgfBc6DLGGnhbDzsjJuel_LfaERvhup5k2OmOsSbeYLBfakGnEMPp9TzN-wgP_uaA2xfNgOMJoWs8EugMS2jG9wSO7epnTDz84cOYTu0N0y1SUOgu1BAmwZidbCqoAB6EyX8nZgXCu6F9tMCp9sEQqLvIyfby0xJDMzUe_jDysjdWyd6uLek5rbBtFGD0DneKzDaZlamlCM0__oAdjS2-f9nqWCxNcSHwHAzUZhw"/>
<img alt="Logo" className="h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApEkq4QoMHcmBB2ec0Kr5nuaZj8jaYWgYVYZ1uov7nXr7n-iSdRo9xCiZybFbjaElJ5zp9fWcLDJZgj738b8Brz_VMthPErWFuBUtKsmNkdVPG0ywEeTqwj-D2mJkXQ06ksfvMizsX2q_sTdyCJV6K-gJi8LX8ncSXYbknqK76oni75YyxuM8tWL80El8UgD9Xk5Ta0EZYnZspblnx44YXDqatOAAuSTbPS1WHp81ukT0tUG74OZfIDxUuCq771jOaT3ggbVgmf8w"/>
<img alt="Logo" className="h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCg98d5_4HfbY0vJtULivgIy3p38WUZ4Z9EEWlZotAQaT34I7bmSBcVzpLGFT1T4YPwPItWOiffUqpCpkow34M0R_vGdsiYoDbkQMF7RcEkanUM37Nee4jAH2L0VfsLPdxzSn_Oyu4-ggQxCTrib83kHD1QvibAe4_FcjEM5pAcrHA-c5WmHttfRmRneONtUJ8bteC09ccEEkTtdQcmE8-CU_uqzBe4mmH9WQ10GTYY_Idauo6wmO0ddILpkOyzZmx1V_RLalUG6Rw"/>
<img alt="Logo" className="h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCupTfUBAGH76DXacRmjJNaabTnyqpQ8YBVkAn15G1FCwZXRJ9-0r429pwKphpnGr3XGwnq2Iu94i3Ozjg-vfH5tpeDKb1lUjdUlhz_-oLgaAVb-ftJFJIhjYFbM3jD5oCav-7gEvem2JNZpVu2JKOao9EIQgvZ9AjiSB5_gjyWV8imHHzG_3LobKYLnuyrIN7ML9sgtV8gI5Udo8RwygJdnQb1F3Bt4gCQs1CN5WtpB6mEpKTQwDFgSW51owwWchDQIF8X1C5W4v8"/>
<img alt="Logo" className="h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEvmNr6x9t_kQJfxDexkiZDsBSSE9RKgqGBf6cN7fDucHSf7j505IIyXLPBGIkADrUoStkc4Tk9fqS4xmFo_S9f4Crf3slAuJTlULtueMx5VTKMgPBYMm-2FLEHDb73ObiSmJ9ebaiFcb6OXEn6XeyPBbMWU7pdbwBAf0-Hqt8L67vkckMrRs1P_LLvJBYUijGB5CbxiWt4Q37goMFr6dhkRxU2O3HAvwv10zgrP9TD3iI7F19RU5dQ95OZn7zv8a78ILAcwHowqI"/>
</div>
</div>
</section>


<section className="py-24 bg-dark-950" id="features">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="text-center mb-16">
<h2 className="text-3xl font-bold mb-4 text-white">Everything needed for 1-day onboarding</h2>
<p className="text-slate-400 max-w-2xl mx-auto">Stop wasting engineering cycles on repetitive questions. Onboarding Buddy handles the heavy lifting from day one.</p>
</div>
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

<div className="p-8 rounded-custom bg-white/5 border border-white/10 hover:border-primary/50 transition-all group">
<div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
</div>
<h3 className="text-xl font-bold mb-3 text-white">AI Chat Onboarding</h3>
<p className="text-slate-400 text-sm leading-relaxed">A conversational interface that answers "how do I..." questions instantly using your internal docs.</p>
</div>

<div className="p-8 rounded-custom bg-white/5 border border-white/10 hover:border-primary/50 transition-all group">
<div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
</div>
<h3 className="text-xl font-bold mb-3 text-white">Personalized Paths</h3>
<p className="text-slate-400 text-sm leading-relaxed">Dynamic learning curriculums tailored to the developer's role, seniority, and team tech stack.</p>
</div>

<div className="p-8 rounded-custom bg-white/5 border border-white/10 hover:border-primary/50 transition-all group">
<div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="24" xmlns="http://www.w3.org/2000/svg"><circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line></svg>
</div>
<h3 className="text-xl font-bold mb-3 text-white">Smart Retrieval</h3>
<p className="text-slate-400 text-sm leading-relaxed">Connects to Notion, Confluence, and GitHub to fetch the most up-to-date documentation automatically.</p>
</div>

<div className="p-8 rounded-custom bg-white/5 border border-white/10 hover:border-primary/50 transition-all group">
<div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
</div>
<h3 className="text-xl font-bold mb-3 text-white">Automated Checklists</h3>
<p className="text-slate-400 text-sm leading-relaxed">Interactive checklists that track environment setup progress and mandatory reading completion.</p>
</div>

<div className="p-8 rounded-custom bg-white/5 border border-white/10 hover:border-primary/50 transition-all group">
<div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" x2="8" y1="13" y2="13"></line><line x1="16" x2="8" y1="17" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
</div>
<h3 className="text-xl font-bold mb-3 text-white">HR Completion Reports</h3>
<p className="text-slate-400 text-sm leading-relaxed">Sync onboarding status back to HR platforms to ensure compliance and audit trails are maintained.</p>
</div>

<div className="p-8 rounded-custom bg-white/5 border border-white/10 hover:border-primary/50 transition-all group">
<div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
<svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="24" xmlns="http://www.w3.org/2000/svg"><path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path></svg>
</div>
<h3 className="text-xl font-bold mb-3 text-white">Native Integrations</h3>
<p className="text-slate-400 text-sm leading-relaxed">Works where you do. Native support for Slack, Microsoft Teams, GitHub, GitLab, and Jira.</p>
</div>
</div>
</div>
</section>


<section className="py-24 bg-dark-900 relative" id="how-it-works">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="text-center mb-20">
<h2 className="text-3xl font-bold mb-4 text-white">Five Steps to Full Productivity</h2>
<p className="text-slate-400">From first login to first PR, Onboarding Buddy has their back.</p>
</div>
<div className="relative">

<div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/5 -translate-x-1/2"></div>
<div className="space-y-16 lg:space-y-32">

<div className="relative flex flex-col lg:flex-row items-center gap-8 lg:gap-24">
<div className="flex-1 lg:text-right">
<h3 className="text-2xl font-bold mb-4 text-white">01. Developer Intro</h3>
<p className="text-slate-400">New hires are greeted by Onboarding Buddy via Slack or Web UI the moment they sign their contract.</p>
</div>
<div className="relative z-10 w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold shrink-0">1</div>
<div className="flex-1">
<div className="glass-card p-4 rounded-custom border border-white/10 shadow-sm inline-block">
<span className="text-primary font-mono text-xs">Waiting for trigger: employee_created</span>
</div>
</div>
</div>

<div className="relative flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-24">
<div className="flex-1 lg:text-left">
<h3 className="text-2xl font-bold mb-4 text-white">02. AI Role Detection</h3>
<p className="text-slate-400">Onboarding Buddy analyzes the developer's role and assigned team to build a tailored setup plan.</p>
</div>
<div className="relative z-10 w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold shrink-0">2</div>
<div className="flex-1 lg:text-right">
<div className="glass-card p-4 rounded-custom border border-white/10 shadow-sm inline-block">
<span className="text-primary font-mono text-xs">Scanning HRIS... Senior Frontend Engineer</span>
</div>
</div>
</div>

<div className="relative flex flex-col lg:flex-row items-center gap-8 lg:gap-24">
<div className="flex-1 lg:text-right">
<h3 className="text-2xl font-bold mb-4 text-white">03. Guided Setup</h3>
<p className="text-slate-400">Step-by-step technical setup guided by an intelligent agent.</p>
</div>
<div className="relative z-10 w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold shrink-0">3</div>
<div className="flex-1">
<div className="glass-card p-4 rounded-custom border border-white/10 shadow-sm inline-block">
<span className="text-primary font-mono text-xs">Execute: brew install docker colima</span>
</div>
</div>
</div>

<div className="relative flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-24">
<div className="flex-1 lg:text-left">
<h3 className="text-2xl font-bold mb-4 text-white">04. Checklist Tracking</h3>
<p className="text-slate-400">Onboarding Buddy verifies completion of tasks and provides resources when blockers are hit.</p>
</div>
<div className="relative z-10 w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold shrink-0">4</div>
<div className="flex-1 lg:text-right">
<div className="glass-card p-4 rounded-custom border border-white/10 shadow-sm inline-block">
<span className="text-green-400 font-mono text-xs">Success: First 'npm run dev' successful</span>
</div>
</div>
</div>

<div className="relative flex flex-col lg:flex-row items-center gap-8 lg:gap-24">
<div className="flex-1 lg:text-right">
<h3 className="text-2xl font-bold mb-4 text-white">05. HR Report</h3>
<p className="text-slate-400">Automated reports shared with HR and leadership once onboarding is finished.</p>
</div>
<div className="relative z-10 w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold shrink-0">5</div>
<div className="flex-1">
<button className="bg-primary/20 text-primary border border-primary/30 font-bold py-2 px-4 rounded-custom text-xs">Download Readiness Score (98%)</button>
</div>
</div>
</div>
</div>
</div>
</section>


<section className="py-24 bg-dark-950 text-white overflow-hidden">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="flex flex-col lg:flex-row gap-12 items-center">
<div className="lg:w-1/3">
<h2 className="text-3xl font-bold mb-6">The Dashboard of the Future</h2>
<p className="text-slate-400 mb-8 leading-relaxed">Gain absolute visibility into the onboarding pipeline. See where new hires are struggling and automate the fixes.</p>
<ul className="space-y-4">
<li className="flex items-center gap-3">
<div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-[10px]">✓</div>
<span className="text-slate-200">Real-time bottleneck detection</span>
</li>
<li className="flex items-center gap-3">
<div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-[10px]">✓</div>
<span className="text-slate-200">Resource usage analytics</span>
</li>
<li className="flex items-center gap-3">
<div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-[10px]">✓</div>
<span className="text-slate-200">Role-specific template engine</span>
</li>
</ul>
</div>
<div className="lg:w-2/3 w-full">

<div className="bg-dark-900 rounded-xl shadow-2xl border border-white/10 overflow-hidden flex flex-col h-[500px]">
<div className="bg-dark-800 p-4 border-b border-white/10 flex items-center justify-between">
<div className="flex gap-2">
<div className="w-3 h-3 rounded-full bg-red-500/50"></div>
<div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
<div className="w-3 h-3 rounded-full bg-green-500/50"></div>
</div>
<div className="text-xs text-slate-500 font-medium">Onboarding Buddy Admin Portal — Onboarding Tracker</div>
<div className="w-4"></div>
</div>
<div className="flex flex-1 overflow-hidden">
<aside className="w-48 border-r border-white/10 p-4 hidden sm:block bg-dark-950/50">
<div className="space-y-4">
<div className="h-2 w-full bg-slate-700 rounded opacity-50"></div>
<div className="h-2 w-3/4 bg-slate-700 rounded opacity-50"></div>
<div className="h-2 w-5/6 bg-slate-700 rounded opacity-50"></div>
<div className="h-8 w-full bg-primary/20 rounded-md border border-primary/30 mt-8"></div>
</div>
</aside>
<main className="flex-1 p-6 space-y-6">
<div className="grid grid-cols-2 gap-4">
<div className="bg-dark-800 p-4 rounded-lg border border-white/5">
<p className="text-xs text-slate-500 mb-1">Active Onboardings</p>
<p className="text-2xl font-bold">24</p>
</div>
<div className="bg-dark-800 p-4 rounded-lg border border-white/5">
<p className="text-xs text-slate-500 mb-1">Avg. Time to PR</p>
<p className="text-2xl font-bold text-primary">1.2 Days</p>
</div>
</div>
<div className="bg-dark-800/50 p-4 rounded-lg border border-white/10">
<div className="flex justify-between mb-2 items-end">
<span className="text-xs font-bold uppercase text-slate-300">John Doe — Frontend Lead</span>
<span className="text-xs text-primary">85% Complete</span>
</div>
<div className="w-full bg-dark-950 rounded-full h-2">
<div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
</div>
<div className="mt-4 grid grid-cols-1 gap-2">
<div className="flex items-center gap-2 text-xs text-slate-300">
<div className="w-3 h-3 bg-green-500 rounded-full"></div> VPN &amp; Credentials
                    </div>
<div className="flex items-center gap-2 text-xs text-slate-300">
<div className="w-3 h-3 bg-green-500 rounded-full"></div> Local DB Setup
                    </div>
<div className="flex items-center gap-2 text-xs text-slate-600">
<div className="w-3 h-3 border border-slate-700 rounded-full"></div> Architecture Deep Dive (Pending)
                    </div>
</div>
</div>
</main>
</div>
</div>
</div>
</div>
</div>
</section>


<section className="py-24 bg-dark-900 border-y border-white/10">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
<div className="text-center p-6">
<div className="text-4xl font-bold text-primary mb-2">90%</div>
<h4 className="font-bold mb-2 text-white">Faster Start</h4>
<p className="text-sm text-slate-400">Decrease the time from hiring to contributing code by nearly 90%.</p>
</div>
<div className="text-center p-6">
<div className="text-4xl font-bold text-primary mb-2">40h+</div>
<h4 className="font-bold mb-2 text-white">Time Saved</h4>
<p className="text-sm text-slate-400">Save senior engineers over 40 hours of repetitive mentoring per hire.</p>
</div>
<div className="text-center p-6">
<div className="text-4xl font-bold text-primary mb-2">100%</div>
<h4 className="font-bold mb-2 text-white">Consistent</h4>
<p className="text-sm text-slate-400">Every developer gets the same gold-standard onboarding experience.</p>
</div>
<div className="text-center p-6">
<div className="text-4xl font-bold text-primary mb-2">Real-time</div>
<h4 className="font-bold mb-2 text-white">Visibility</h4>
<p className="text-sm text-slate-400">Always know exactly where each new hire stands in the process.</p>
</div>
</div>
</div>
</section>


<section className="py-24 bg-dark-950" id="pricing">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="text-center mb-16">
<h2 className="text-3xl font-bold mb-4 text-white">Simple, transparent pricing</h2>
<p className="text-slate-400">Choose the plan that fits your engineering team's scale.</p>
</div>
<div className="grid md:grid-cols-3 gap-8">

<div className="bg-dark-900 p-8 rounded-custom border border-white/10 shadow-sm flex flex-col">
<h3 className="font-bold text-xl mb-2 text-white">Starter</h3>
<div className="text-3xl font-bold mb-6 text-white">$0 <span className="text-sm font-normal text-slate-500">/mo</span></div>
<p className="text-sm text-slate-400 mb-8">Perfect for small startups hiring their first few devs.</p>
<ul className="space-y-4 mb-10 flex-1">
<li className="flex items-center gap-2 text-sm text-slate-400"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg> Up to 2 active onboardings</li>
<li className="flex items-center gap-2 text-sm text-slate-400"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg> Basic AI Chat</li>
<li className="flex items-center gap-2 text-sm text-slate-400"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg> GitHub Integration</li>
</ul>
<button className="w-full py-3 border border-white/10 rounded-custom font-bold text-white hover:bg-white/5 transition-colors">Start for Free</button>
</div>

<div className="bg-dark-900 p-8 rounded-custom border-2 border-primary shadow-xl scale-105 relative flex flex-col z-10">
<div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold px-4 py-1 rounded-full uppercase">Most Popular</div>
<h3 className="font-bold text-xl mb-2 text-white">Pro</h3>
<div className="text-3xl font-bold mb-6 text-white">$499 <span className="text-sm font-normal text-slate-500">/mo</span></div>
<p className="text-sm text-slate-400 mb-8">For scaling teams that need deep automation and insights.</p>
<ul className="space-y-4 mb-10 flex-1">
<li className="flex items-center gap-2 text-sm text-slate-400"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg> Unlimited active onboardings</li>
<li className="flex items-center gap-2 text-sm text-slate-400"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg> Advanced Learning Paths</li>
<li className="flex items-center gap-2 text-sm text-slate-400"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg> Full HRIS Integrations</li>
<li className="flex items-center gap-2 text-sm text-slate-400"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg> Priority Slack Support</li>
</ul>
<button className="w-full py-3 bg-primary text-white rounded-custom font-bold hover:opacity-90 transition-opacity">Get Started</button>
</div>

<div className="bg-dark-900 p-8 rounded-custom border border-white/10 shadow-sm flex flex-col">
<h3 className="font-bold text-xl mb-2 text-white">Enterprise</h3>
<div className="text-3xl font-bold mb-6 text-white">Custom</div>
<p className="text-sm text-slate-400 mb-8">Maximum security and compliance for large organizations.</p>
<ul className="space-y-4 mb-10 flex-1">
<li className="flex items-center gap-2 text-sm text-slate-400"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg> Self-hosted AI options</li>
<li className="flex items-center gap-2 text-sm text-slate-400"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg> Dedicated account manager</li>
<li className="flex items-center gap-2 text-sm text-slate-400"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg> Custom SLA &amp; Security audit</li>
</ul>
<button className="w-full py-3 border border-white/10 rounded-custom font-bold text-white hover:bg-white/5 transition-colors">Contact Sales</button>
</div>
</div>
</div>
</section>


<section className="py-24 bg-dark-950">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="gradient-bg rounded-[32px] p-12 lg:p-20 text-center text-white relative overflow-hidden">
<div className="relative z-10 max-w-2xl mx-auto">
<h2 className="text-4xl lg:text-5xl font-bold mb-6">Start onboarding smarter today</h2>
<p className="text-white/80 text-lg mb-10 leading-relaxed">Join 200+ engineering teams using Onboarding Buddy to supercharge their hiring experience. No credit card required to start.</p>
<div className="flex flex-col sm:flex-row gap-4 justify-center">
<Link href="/signup"><button className="bg-white text-primary font-bold py-4 px-10 rounded-custom hover:shadow-xl transition-all">Try Onboarding Buddy Now</button></Link>
<button className="bg-white/10 border border-white/20 text-white font-bold py-4 px-10 rounded-custom hover:bg-white/20 transition-all">Schedule Demo</button>
</div>
</div>

<div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
<div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
</div>
</div>
</section>


<footer className="bg-dark-950 border-t border-white/10 py-16">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="grid md:grid-cols-4 gap-12 mb-16">
<div className="col-span-1 md:col-span-1">
<div className="flex items-center gap-2 mb-6">
<div className="w-8 h-8 gradient-bg rounded-custom flex items-center justify-center text-white font-bold text-sm">OB</div>
<span className="text-xl font-bold tracking-tight text-white">Onboarding Buddy</span>
</div>
<p className="text-slate-500 text-sm leading-relaxed">Autonomous developer onboarding for modern engineering organizations. Built for scale, designed for simplicity.</p>
</div>
<div>
<h5 className="font-bold text-sm uppercase tracking-wider mb-6 text-white">Product</h5>
<ul className="space-y-4 text-sm text-slate-500">
<li><a className="hover:text-primary transition-colors" href="#">Features</a></li>
<li><a className="hover:text-primary transition-colors" href="#">Security</a></li>
<li><a className="hover:text-primary transition-colors" href="#">Integrations</a></li>
<li><a className="hover:text-primary transition-colors" href="#">Changelog</a></li>
</ul>
</div>
<div>
<h5 className="font-bold text-sm uppercase tracking-wider mb-6 text-white">Company</h5>
<ul className="space-y-4 text-sm text-slate-500">
<li><a className="hover:text-primary transition-colors" href="#">About Us</a></li>
<li><a className="hover:text-primary transition-colors" href="#">Careers</a></li>
<li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
<li><a className="hover:text-primary transition-colors" href="#">Terms of Service</a></li>
</ul>
</div>
<div>
<h5 className="font-bold text-sm uppercase tracking-wider mb-6 text-white">Connect</h5>
<div className="flex gap-4">
<a className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-all" href="#">
<svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg>
</a>
<a className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-all" href="#">
<svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
</a>
</div>
</div>
</div>
<div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
<p className="text-xs text-slate-500">© 2024 Onboarding Buddy AI. All rights reserved.</p>
<p className="text-xs text-slate-500 flex items-center gap-1">Made with <span className="text-red-500 text-base">♥</span> by engineering leaders</p>
</div>
</div>
</footer>


    </div>
  );
}
