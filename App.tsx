
import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import Onboarding from './components/Onboarding';
import Settings from './components/Settings';
import Finance from './components/Finance';
import InfluencerCard from './components/InfluencerCard';
import CampaignCard from './components/CampaignCard';
import { MOCK_USERS, MOCK_CHATS, MOCK_REVIEWS, NICHES, MOCK_CAMPAIGNS } from './constants';
import { UserProfile, InfluencerProfile, BrandProfile, ChatSession, Message, Role } from './types';
import { Send, Filter, X, Star, MapPin, MessageCircle, ArrowLeft, MoreHorizontal, Paperclip, CheckCheck, Play, ArrowRight, Zap, TrendingUp, ShieldCheck, Search, DollarSign, Briefcase, Users, Edit3, ChevronLeft, Hexagon, Quote, Sparkles, Lock, Globe, Check, Phone, Video, Mic, Image as ImageIcon, ThumbsUp, Heart, Smile, Pin, MoreVertical, Plus, Clock, Calendar, Video as VideoIcon, PieChart as PieChartIcon, Layout as LayoutIcon, Code, PenTool, CheckCircle2, ChevronDown, ArrowUpRight, Instagram, Twitter, Youtube, Facebook, Linkedin, Link, Save, XCircle, Building2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';

// --- Contexts ---

// Theme Context
const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {}
});
export const useTheme = () => useContext(ThemeContext);

// User Context (Simulate Auth)
interface UserContextType {
    role: Role;
    setRole: (r: Role) => void;
    userId: string;
    setUserId: (id: string) => void;
}

const UserContext = createContext<UserContextType>({
    role: 'brand',
    setRole: () => {},
    userId: 'b1',
    setUserId: () => {}
});
export const useUserRole = () => useContext(UserContext);

// Data Context (Manage Global State)
interface DataContextType {
  users: UserProfile[];
  updateUser: (profile: UserProfile) => void;
}
const DataContext = createContext<DataContextType>({
  users: [],
  updateUser: () => {}
});
export const useData = () => useContext(DataContext);

// --- Sub-components for Views ---

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      title: "AI Matchmaking",
      desc: "Stop searching manually. Our Gemini-powered AI finds the perfect partners based on values, niche, and audience demographics."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-green-500" />,
      title: "Secure Escrow",
      desc: "Payments are held securely until deliverables are approved. Brands get safety; creators get guaranteed payouts."
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-blue-500" />,
      title: "Real-time Chat",
      desc: "Discuss campaigns, share moodboards, and approve content directly within our dedicated workspace."
    }
  ];

  const steps = [
    { num: "01", title: "Create Profile", desc: "Build your professional identity with our AI bio generator." },
    { num: "02", title: "Get Matched", desc: "Receive tailored campaign proposals that fit your niche." },
    { num: "03", title: "Collaborate", desc: "Execute the campaign with built-in tools for approvals." },
    { num: "04", title: "Get Paid", desc: "Instant payouts to your preferred account upon completion." }
  ];

  const testimonials = [
    {
      quote: "Muse completely changed how I find work. The AI matches are actually relevant to my audience.",
      author: "Sarah Jenkins",
      role: "Lifestyle Creator",
      img: "https://picsum.photos/id/64/100/100"
    },
    {
      quote: "Finally, a platform that feels professional. The workflow from brief to payment is seamless.",
      author: "Marcus Thorne",
      role: "Fitness Coach",
      img: "https://picsum.photos/id/177/100/100"
    },
    {
      quote: "We cut our influencer sourcing time by 80%. The quality of talent here is unmatched.",
      author: "Elena Rodriguez",
      role: "CMO, Glow Cosmetics",
      img: "https://picsum.photos/id/20/100/100"
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f172a] font-sans text-gray-900 dark:text-white selection:bg-primary-500 selection:text-white transition-colors duration-500">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
             <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-200 dark:shadow-none">
                    <Hexagon size={24} fill="currentColor" className="rotate-12" />
                </div>
                <span className="text-2xl font-bold tracking-tight">Muse</span>
             </div>
             <div className="flex gap-4 items-center">
                <button onClick={() => navigate('/onboarding')} className="text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-white transition-colors hidden sm:block">Log in</button>
                <button onClick={() => navigate('/onboarding')} className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-black dark:hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-gray-200 dark:shadow-none">Get Started</button>
             </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-primary-100/50 to-transparent dark:from-primary-900/20 rounded-full blur-[100px] pointer-events-none -z-10" />
         
         <div className="max-w-5xl mx-auto text-center mb-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full px-4 py-1.5 text-sm font-semibold text-gray-600 dark:text-gray-300 mb-8 shadow-sm">
                <Sparkles size={14} className="text-yellow-500" />
                <span>The #1 Marketplace for verified creators</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-[1.1] md:leading-[1.05]">
              You deserve better <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-purple-600 to-indigo-600">partnerships.</span>
            </h1>
            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
               We've streamlined the entire collaboration process. From AI-powered discovery to instant payments, Muse lets you focus on creating, not managing.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 w-full max-w-lg mx-auto">
                <button onClick={() => navigate('/onboarding')} className="flex-1 bg-primary-600 text-white h-14 rounded-2xl font-bold text-lg hover:bg-primary-700 transition-all shadow-xl shadow-primary-200 dark:shadow-primary-900/30 hover:-translate-y-1">
                    Find Creators
                </button>
                <button onClick={() => navigate('/onboarding')} className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white h-14 rounded-2xl font-bold text-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all hover:-translate-y-1">
                    I'm a Creator
                </button>
            </div>
         </div>

         {/* Hero Visual */}
         <div className="max-w-6xl mx-auto relative z-10 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
             <div className="bg-gray-900 rounded-[2rem] p-2 md:p-4 shadow-2xl shadow-gray-400/50 dark:shadow-black/50 ring-1 ring-gray-900/10">
                 <div className="bg-[#0f172a] rounded-[1.5rem] overflow-hidden border border-gray-800 relative aspect-[16/9] md:aspect-[21/9] group flex items-center justify-center perspective-[1000px]">
                    
                    {/* Background Gradients */}
                    <div className="absolute top-[-50%] left-[-20%] w-[800px] h-[800px] bg-purple-900/30 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
                    <div className="absolute bottom-[-50%] right-[-20%] w-[800px] h-[800px] bg-pink-900/30 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" style={{animationDelay: '1s'}}></div>

                    {/* REALISTIC 3D INSTAGRAM LOGO */}
                    <div className="relative z-20 animate-float-slow group-hover:scale-105 transition-transform duration-700 ease-in-out cursor-pointer perspective-[1000px]">
                        
                        {/* 1. Ambient Glow behind */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#FFDC80] via-[#FD1D1D] to-[#833AB4] rounded-[3.5rem] blur-[80px] opacity-50 group-hover:opacity-80 transition-opacity duration-500 scale-90 translate-y-4"></div>

                        {/* 2. Main Shape & Gradient (Authentic Instagram Radial) */}
                        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[3.5rem] bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5),inset_0_0_0_1px_rgba(255,255,255,0.1)] flex items-center justify-center overflow-hidden">
                            
                            {/* 3. Glossy Reflection (Curved) */}
                            <div className="absolute inset-0 rounded-[3.5rem] bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-100 pointer-events-none"></div>
                            
                            {/* 4. Top Specular Highlight (Sharp edge) */}
                            <div className="absolute top-0 inset-x-0 h-[1px] bg-white/60"></div>
                            
                            {/* 5. Inner Shadow Depth */}
                            <div className="absolute inset-0 rounded-[3.5rem] shadow-[inset_0_4px_30px_rgba(0,0,0,0.2)]"></div>

                            {/* 6. Icon Geometry (White Camera) */}
                            <div className="relative">
                                {/* Outer Box */}
                                <div className="w-40 h-40 md:w-48 md:h-48 border-[12px] md:border-[16px] border-white rounded-[2rem] shadow-[0_4px_15px_rgba(0,0,0,0.2)] flex items-center justify-center">
                                     {/* Inner Circle */}
                                     <div className="w-20 h-20 md:w-24 md:h-24 border-[12px] md:border-[16px] border-white rounded-full shadow-[inset_0_2px_8px_rgba(0,0,0,0.1)]"></div>
                                     {/* Flash Dot */}
                                     <div className="absolute top-4 right-4 md:top-5 md:right-5 w-5 h-5 md:w-6 md:h-6 bg-white rounded-full shadow-sm"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent flex items-end justify-center pb-10 pointer-events-none z-30">
                        <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 md:p-6 rounded-2xl flex items-center gap-6 max-w-xl mx-auto transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 shadow-2xl">
                            <div className="flex -space-x-4">
                                {[1,2,3,4].map(i => <img key={i} src={`https://picsum.photos/id/${100+i}/50/50`} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#0f172a]" />)}
                            </div>
                            <div className="text-white">
                                <div className="font-bold text-base md:text-lg">Active Campaign: Summer Launch</div>
                                <div className="text-gray-300 text-xs md:text-sm">4 creators hired • $12,500 budget</div>
                            </div>
                        </div>
                    </div>
                 </div>
             </div>
         </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 border-y border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-[#1e293b]/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">Trusted by 500+ forward-thinking brands</p>
            
            {/* Infinite Marquee */}
            <div className="relative flex overflow-x-hidden group">
               <div className="animate-marquee whitespace-nowrap flex gap-16 md:gap-32 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 items-center">
                    <span className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">NETFLIX</span>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Instagram</span>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Snapchat</span>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Spotify</span>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Uber</span>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Airbnb</span>
                    {/* Duplicates for scroll */}
                    <span className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">NETFLIX</span>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Instagram</span>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Snapchat</span>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Spotify</span>
               </div>
            </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20 max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-900 dark:text-white">Everything you need to <br />run successful campaigns.</h2>
                <p className="text-lg text-gray-500 dark:text-gray-400">We've bundled all the tools agencies use into one simple platform.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {features.map((feature, i) => (
                    <div key={i} className="bg-white dark:bg-[#1e293b] p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                        <div className="w-14 h-14 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                        <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 px-6 bg-gray-900 dark:bg-black text-white rounded-[3rem] mx-4 md:mx-6 my-10 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600 rounded-full mix-blend-screen filter blur-[150px] opacity-20 pointer-events-none"></div>
         <div className="max-w-7xl mx-auto relative z-10">
             <div className="grid md:grid-cols-2 gap-16 items-center">
                 <div>
                     <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Stop wasting time on <br />endless email chains.</h2>
                     <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                         The old way involves spreadsheets, manual payments, and ghosting. Muse centralizes everything so you can scale your influencer marketing program without the headache.
                     </p>
                     <ul className="space-y-4">
                         {['Automated Contracts', 'Integrated Escrow Payments', 'Content Approval Workflows', 'Performance Analytics'].map((item, i) => (
                             <li key={i} className="flex items-center gap-3 font-medium">
                                 <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                     <Check size={14} />
                                 </div>
                                 {item}
                             </li>
                         ))}
                     </ul>
                 </div>
                 <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 relative">
                     {/* Mock UI Card */}
                     <div className="bg-white dark:bg-[#1e293b] rounded-xl p-4 shadow-lg mb-4 transform md:translate-x-12 transition-transform">
                         <div className="flex items-center gap-3 mb-3">
                             <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700"></div>
                             <div>
                                 <div className="h-2 w-24 bg-gray-200 dark:bg-gray-700 rounded mb-1"></div>
                                 <div className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                             </div>
                         </div>
                         <div className="h-20 bg-gray-100 dark:bg-gray-800 rounded-lg mb-3"></div>
                         <div className="flex gap-2">
                             <div className="h-8 w-20 bg-primary-100 dark:bg-primary-900/30 rounded-lg"></div>
                             <div className="h-8 w-20 bg-gray-100 dark:bg-gray-800 rounded-lg"></div>
                         </div>
                     </div>
                      <div className="bg-white dark:bg-[#1e293b] rounded-xl p-4 shadow-lg w-3/4 opacity-50 transform scale-95 md:translate-x-12">
                         <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                         <div className="h-2 w-2/3 bg-gray-200 dark:bg-gray-700 rounded"></div>
                     </div>
                 </div>
             </div>
         </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-6 bg-gray-50 dark:bg-[#1e293b]/20">
          <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">How Muse Works</h2>
                  <p className="text-gray-500">Go from discovery to payday in four simple steps.</p>
              </div>
              <div className="grid md:grid-cols-4 gap-8">
                  {steps.map((step, i) => (
                      <div key={i} className="relative">
                          <div className="text-6xl font-black text-gray-200 dark:text-gray-800 mb-4">{step.num}</div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{step.desc}</p>
                          {i !== steps.length - 1 && (
                              <div className="hidden md:block absolute top-8 right-0 w-full h-0.5 bg-gray-200 dark:bg-gray-800 -z-10 transform translate-x-1/2"></div>
                          )}
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">Loved by creators and brands.</h2>
              <div className="grid md:grid-cols-3 gap-8">
                  {testimonials.map((t, i) => (
                      <div key={i} className="bg-white dark:bg-[#1e293b] p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col">
                          <Quote className="text-primary-300 mb-6" size={32} />
                          <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 flex-1 font-medium leading-relaxed">"{t.quote}"</p>
                          <div className="flex items-center gap-4">
                              <img src={t.img} className="w-12 h-12 rounded-full object-cover" alt={t.author} />
                              <div>
                                  <div className="font-bold text-gray-900 dark:text-white">{t.author}</div>
                                  <div className="text-sm text-primary-600 dark:text-primary-400">{t.role}</div>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-primary-100 to-blue-100 dark:from-primary-900/20 dark:to-blue-900/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
           <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 text-gray-900 dark:text-white">Start your journey today.</h2>
           <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto">Join thousands of creators and brands building the future of influence.</p>
           <button 
             onClick={() => navigate('/onboarding')}
             className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-10 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-2xl"
            >
               Get Started for Free
           </button>
           <p className="mt-6 text-sm text-gray-400">No credit card required • Cancel anytime</p>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 dark:border-gray-800 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-2">
                 <div className="w-8 h-8 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center text-white dark:text-gray-900">
                    <Hexagon size={16} fill="currentColor" />
                 </div>
                 <span className="font-bold text-xl text-gray-900 dark:text-white">Muse</span>
              </div>
              <div className="flex gap-8 text-sm font-medium text-gray-500">
                  <a href="#" className="hover:text-primary-600">About</a>
                  <a href="#" className="hover:text-primary-600">Creators</a>
                  <a href="#" className="hover:text-primary-600">Brands</a>
                  <a href="#" className="hover:text-primary-600">Pricing</a>
              </div>
              <div className="text-sm text-gray-400">
                  © 2023 Muse Inc. All rights reserved.
              </div>
          </div>
      </footer>
    </div>
  );
};

const Marketplace = () => {
  const navigate = useNavigate();
  const { role } = useUserRole();
  const { users } = useData(); // Use Global Data
  const [activeTab, setActiveTab] = useState<'creators' | 'campaigns'>(role === 'brand' ? 'creators' : 'campaigns');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ niche: '', minFollowers: 0 });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const influencers = users.filter(u => u.role === 'influencer') as InfluencerProfile[];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleApply = (campaignId: string) => {
      showToast("Application sent successfully!");
  };

  const filteredInfluencers = influencers.filter(inf => {
    if (searchTerm && !inf.name.toLowerCase().includes(searchTerm.toLowerCase()) && !inf.niche.some(n => n.toLowerCase().includes(searchTerm.toLowerCase()))) return false;
    if (filters.niche && !inf.niche.includes(filters.niche)) return false;
    if (filters.minFollowers && inf.followers < filters.minFollowers) return false;
    return true;
  });

  const filteredCampaigns = MOCK_CAMPAIGNS.filter(cmp => {
     if (searchTerm && !cmp.title.toLowerCase().includes(searchTerm.toLowerCase()) && !cmp.brandName.toLowerCase().includes(searchTerm.toLowerCase())) return false;
     if (filters.niche && !cmp.niche.includes(filters.niche)) return false;
     return true;
  });

  return (
    <div className="flex flex-col h-full relative">
      {toastMessage && (
          <div className="fixed top-24 right-10 z-50 bg-green-600 text-white px-6 py-3 rounded-xl shadow-xl font-bold animate-in slide-in-from-right fade-in flex items-center gap-2">
              <CheckCheck size={18} /> {toastMessage}
          </div>
      )}

      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-8 gap-6 animate-in fade-in slide-in-from-top-4 duration-500">
        <div>
           <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">Marketplace</h1>
           <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg">Connect with the best talent and opportunities.</p>
        </div>

        <div className="flex-1 w-full max-w-2xl flex gap-3">
             <div className="relative flex-1 group">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" size={20} />
                 <input 
                    type="text" 
                    placeholder="Search creators, campaigns, or brands..."
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1e293b] focus:ring-4 focus:ring-primary-50 dark:focus:ring-primary-900/30 focus:border-primary-300 dark:text-white transition-all outline-none shadow-sm hover:shadow-md"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
             </div>
             <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`flex items-center gap-2 px-5 py-3.5 rounded-2xl border font-bold transition-all duration-300 shadow-sm flex-shrink-0 ${isFilterOpen ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' : 'bg-white dark:bg-[#1e293b] text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
            >
                <Filter size={20} />
            </button>
        </div>
      </div>

      <div className="flex gap-1 mb-8 bg-gray-100 dark:bg-gray-800 p-1.5 rounded-2xl w-fit">
          <button 
            onClick={() => setActiveTab('creators')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'creators' ? 'bg-white dark:bg-[#1e293b] text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
          >
              <Users size={16} /> Find Creators
          </button>
          <button 
            onClick={() => setActiveTab('campaigns')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'campaigns' ? 'bg-white dark:bg-[#1e293b] text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
          >
              <Briefcase size={16} /> Find Campaigns
          </button>
      </div>

      <div className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isFilterOpen ? 'max-h-96 opacity-100 mb-10' : 'max-h-0 opacity-0 mb-0'}`}>
        <div className="p-8 bg-white dark:bg-[#1e293b] rounded-3xl border border-gray-100 dark:border-gray-800 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Niche</label>
                    <select 
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-700 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-900 focus:border-primary-500 transition-all outline-none appearance-none cursor-pointer font-medium"
                        value={filters.niche}
                        onChange={(e) => setFilters({...filters, niche: e.target.value})}
                    >
                        <option value="">All Niches</option>
                        {NICHES.map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                </div>
                {activeTab === 'creators' && (
                    <div>
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Min Followers</label>
                        <select 
                            className="w-full px-5 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-700 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-900 focus:border-primary-500 transition-all outline-none appearance-none cursor-pointer font-medium"
                            value={filters.minFollowers}
                            onChange={(e) => setFilters({...filters, minFollowers: Number(e.target.value)})}
                        >
                            <option value="0">Any</option>
                            <option value="10000">10k+</option>
                            <option value="50000">50k+</option>
                            <option value="100000">100k+</option>
                        </select>
                    </div>
                )}
                <div className="flex items-end">
                    <button 
                        onClick={() => setFilters({niche: '', minFollowers: 0})}
                        className="text-sm text-red-500 hover:text-red-700 font-bold px-4 py-3.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors w-full md:w-auto text-center"
                    >
                        Reset Filters
                    </button>
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pb-10">
        {activeTab === 'creators' ? (
            filteredInfluencers.map((inf, index) => (
                <div 
                    key={inf.id} 
                    className="opacity-0 animate-fade-in-up" 
                    style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                >
                    <InfluencerCard 
                        profile={inf} 
                        onViewProfile={(id) => navigate(`/profile/${id}`)}
                        brandContext="Sustainable minimalist fashion brand looking for authentic storytellers."
                    />
                </div>
            ))
        ) : (
            filteredCampaigns.map((cmp, index) => (
                <div 
                    key={cmp.id} 
                    className="opacity-0 animate-fade-in-up" 
                    style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                >
                    <CampaignCard 
                        campaign={cmp}
                        onApply={handleApply}
                        role={role}
                    />
                </div>
            ))
        )}
      </div>
    </div>
  );
};

// ... Messages component remains unchanged ...

interface RichMessage extends Message {
    type?: 'text' | 'image' | 'audio';
    mediaUrl?: string;
    reactions?: Array<{ emoji: string, count: number }>;
}

const Messages = () => {
    const [activeChatId, setActiveChatId] = useState<string>('c1');
    const [showChatView, setShowChatView] = useState(false);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Initial Chat Data
    const INITIAL_SIDEBAR_CHATS = [
        {
             id: 'c1',
             name: 'Design Chat',
             avatar: 'https://picsum.photos/id/100/100/100',
             lastMessage: 'Jessie Rollins sent a voice message',
             time: '4m',
             unread: 1,
             pinned: true,
             isGroup: true
        },
        {
             id: 'c2',
             name: 'Osman Campos',
             avatar: 'https://picsum.photos/id/101/100/100',
             lastMessage: 'Hey! We are ready for the meeting...',
             time: '20m',
             unread: 0,
             pinned: true,
             isGroup: false
        },
        {
             id: 'c3',
             name: 'Jayden Church',
             avatar: 'https://picsum.photos/id/102/100/100',
             lastMessage: 'I prepared some variations.',
             time: '1h',
             unread: 0,
             pinned: true,
             isGroup: false
        },
        {
             id: 'c4',
             name: 'Jacob Mcleod',
             avatar: 'https://picsum.photos/id/103/100/100',
             lastMessage: 'And send me the prototypes.',
             time: '10m',
             unread: 3,
             pinned: false,
             isGroup: false
        },
        {
             id: 'c5',
             name: 'Jasmin Lowery',
             avatar: 'https://picsum.photos/id/104/100/100',
             lastMessage: 'Ok! Let\'s discuss it on the call.',
             time: '20m',
             unread: 0,
             isGroup: false
        },
    ];

    const [sidebarChats, setSidebarChats] = useState(INITIAL_SIDEBAR_CHATS);

    // Initial Messages Map
    const INITIAL_CHAT_HISTORY: {[key: string]: RichMessage[]} = {
        'c1': [
            { id: 'm1', senderId: 'Jasmin', text: 'I added new flows to our design system. Now you can use them for your projects!', timestamp: new Date(Date.now() - 3600000), read: true, type: 'text', reactions: [{emoji: '👍', count: 4}] },
            { id: 'm2', senderId: 'Alex', text: 'Hey guys! Important news!', timestamp: new Date(Date.now() - 3500000), read: true, type: 'text' },
            { id: 'm3', senderId: 'Alex', text: 'Our intern @jchurch has successfully completed his probationary period and is now part of our team!', timestamp: new Date(Date.now() - 3500000), read: true, type: 'text', reactions: [{emoji: '🔥', count: 5}, {emoji: '⚡', count: 4}] },
            { id: 'm4', senderId: 'me', text: 'Jayden, my congratulations! I will be glad to work with you on a new project 😉', timestamp: new Date(Date.now() - 3400000), read: true, type: 'text' },
            { id: 'm5', senderId: 'me', text: '', mediaUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop', timestamp: new Date(Date.now() - 3300000), read: true, type: 'image' },
            { id: 'm6', senderId: 'Jessie', text: '', timestamp: new Date(Date.now() - 300000), read: true, type: 'audio', mediaUrl: 'voice.mp3' }
        ],
        'c2': [
            { id: 'm2-1', senderId: 'Osman', text: 'Hey! We are ready for the meeting later today.', timestamp: new Date(Date.now() - 1200000), read: true, type: 'text' },
            { id: 'm2-2', senderId: 'me', text: 'Great, I will bring the updated slide deck.', timestamp: new Date(Date.now() - 600000), read: true, type: 'text' }
        ],
        'c3': [
            { id: 'm3-1', senderId: 'Jayden', text: 'I prepared some variations for the logo.', timestamp: new Date(Date.now() - 3600000), read: true, type: 'text' }
        ],
        'c4': [
            { id: 'm4-1', senderId: 'Jacob', text: 'Can you check the latest build?', timestamp: new Date(Date.now() - 1000000), read: true, type: 'text' },
            { id: 'm4-2', senderId: 'Jacob', text: 'Also, we need to fix the header bug.', timestamp: new Date(Date.now() - 900000), read: true, type: 'text' },
            { id: 'm4-3', senderId: 'Jacob', text: 'And send me the prototypes.', timestamp: new Date(Date.now() - 600000), read: false, type: 'text' }
        ],
        'c5': [
             { id: 'm5-1', senderId: 'Jasmin', text: 'Do you have time for a quick call?', timestamp: new Date(Date.now() - 1200000), read: true, type: 'text' },
             { id: 'm5-2', senderId: 'me', text: 'Sure, give me 10 mins.', timestamp: new Date(Date.now() - 600000), read: true, type: 'text' },
             { id: 'm5-3', senderId: 'Jasmin', text: 'Ok! Let\'s discuss it on the call.', timestamp: new Date(Date.now() - 300000), read: true, type: 'text' }
        ]
    };

    const [chatHistory, setChatHistory] = useState(INITIAL_CHAT_HISTORY);

    // Derived state
    const currentMessages = chatHistory[activeChatId] || [];
    const activeChatInfo = sidebarChats.find(c => c.id === activeChatId) || sidebarChats[0];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [chatHistory, activeChatId, isTyping]);

    const handleChatClick = (id: string) => {
        setActiveChatId(id);
        setShowChatView(true);
        // Mark as read logic could go here
        setSidebarChats(prev => prev.map(c => c.id === id ? {...c, unread: 0} : c));
    };

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim()) return;
        
        const newMsg: RichMessage = {
            id: Date.now().toString(),
            senderId: 'me', 
            text: inputText,
            timestamp: new Date(),
            read: false,
            type: 'text'
        };

        // Update Messages for current chat
        setChatHistory(prev => ({
            ...prev,
            [activeChatId]: [...(prev[activeChatId] || []), newMsg]
        }));

        // Update Sidebar Preview
        setSidebarChats(prev => prev.map(c => 
            c.id === activeChatId 
            ? { ...c, lastMessage: `You: ${inputText}`, time: 'Just now' } 
            : c
        ));

        setInputText('');
        
        // Simulate reply from the correct person
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            
            // Determine who replies
            const replierName = activeChatInfo.isGroup 
                ? (Math.random() > 0.5 ? 'Jasmin' : 'Alex') 
                : activeChatInfo.name.split(' ')[0];

            const replyMsg: RichMessage = {
                id: (Date.now() + 1).toString(),
                senderId: replierName,
                text: 'That sounds great! I\'ll take a look shortly.',
                timestamp: new Date(),
                read: true,
                type: 'text'
            };
            
            setChatHistory(prev => ({
                ...prev,
                [activeChatId]: [...(prev[activeChatId] || []), replyMsg]
            }));

             setSidebarChats(prev => prev.map(c => 
                c.id === activeChatId 
                ? { ...c, lastMessage: replyMsg.text, time: 'Just now' } 
                : c
            ));

        }, 2000);
    };

    const Waveform = () => (
        <div className="flex items-center gap-1 h-8">
            {[3, 5, 8, 4, 6, 9, 5, 3, 6, 8, 4, 3, 5, 8, 5, 3, 2, 8, 5, 3].map((h, i) => (
                <div key={i} className="w-1 bg-primary-300 rounded-full" style={{height: `${h*3}px`, opacity: i < 12 ? 1 : 0.4}}></div>
            ))}
        </div>
    );

    return (
        <div className="h-[calc(100vh-8rem)] md:h-[calc(100vh-6rem)] bg-[#FDFCFD] dark:bg-[#1e293b] rounded-[2rem] border border-gray-100 dark:border-gray-800 flex overflow-hidden shadow-xl shadow-gray-200/50 dark:shadow-none animate-in fade-in duration-500 relative">
            
            {/* Sidebar */}
            <div className={`w-full md:w-[350px] border-r border-gray-100 dark:border-gray-800 flex-col bg-white dark:bg-[#1e293b] ${showChatView ? 'hidden md:flex' : 'flex'}`}>
                <div className="p-6 pb-2">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search" 
                            className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-900 transition-shadow"
                        />
                    </div>
                </div>
                
                <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
                    {sidebarChats.map(chat => (
                        <div 
                            key={chat.id}
                            onClick={() => handleChatClick(chat.id)}
                            className={`p-4 rounded-2xl flex gap-4 cursor-pointer transition-all duration-200 group ${activeChatId === chat.id ? 'bg-[#F3F4F6] dark:bg-gray-800 shadow-inner' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}
                        >
                            <div className="relative flex-shrink-0">
                                {chat.isGroup ? (
                                    <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center text-white font-bold text-sm">DC</div>
                                ) : (
                                    <img src={chat.avatar} className="w-12 h-12 rounded-2xl object-cover" alt={chat.name} />
                                )}
                                {chat.unread > 0 && (
                                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-white dark:border-[#1e293b] animate-bounce">{chat.unread}</div>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-1">
                                    <h4 className="font-bold text-gray-900 dark:text-white truncate text-sm">{chat.name}</h4>
                                    <div className="flex items-center gap-1">
                                         <span className="text-xs text-gray-400">{chat.time}</span>
                                         {chat.pinned && <Pin size={12} className="text-primary-500 fill-primary-500" />}
                                    </div>
                                </div>
                                <p className={`text-xs truncate ${chat.unread > 0 ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-400'}`}>
                                    {chat.lastMessage}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className={`flex-1 flex flex-col bg-white dark:bg-[#0f172a] relative ${!showChatView ? 'hidden md:flex' : 'flex'}`}>
                {/* Header */}
                <div className="px-6 py-4 flex justify-between items-center border-b border-gray-50 dark:border-gray-800">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setShowChatView(false)} className="md:hidden text-gray-500 hover:bg-gray-100 p-2 rounded-full"><ChevronLeft /></button>
                        <div>
                             <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                {activeChatInfo.name}
                                {!activeChatInfo.isGroup && <span className="w-2 h-2 rounded-full bg-green-500"></span>}
                             </h2>
                             <p className="text-xs text-gray-400 font-medium">
                                {activeChatInfo.isGroup ? '23 members, 10 online' : 'Online'}
                             </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-gray-400">
                         <Search size={20} className="hover:text-primary-600 transition-colors cursor-pointer" />
                         <Phone size={20} className="hover:text-primary-600 transition-colors cursor-pointer" />
                         <MoreVertical size={20} className="hover:text-primary-600 transition-colors cursor-pointer" />
                    </div>
                </div>

                {/* Messages List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-2">
                    {currentMessages.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-50">
                            <MessageCircle size={48} className="mb-2" />
                            <p>No messages yet. Say hi!</p>
                        </div>
                    ) : (
                        currentMessages.map((msg, i) => {
                            const isMe = msg.senderId === 'me';
                            const isLastFromSender = i === currentMessages.length - 1 || currentMessages[i + 1].senderId !== msg.senderId;
                            const senderName = !isMe && (i === 0 || currentMessages[i-1].senderId !== msg.senderId) ? msg.senderId : null;
                            
                            return (
                                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} gap-3 group ${isLastFromSender ? 'mb-4' : ''}`}>
                                    {/* Avatar column (Only show on last message of group) */}
                                    {!isMe && (
                                        <div className="w-10 flex-shrink-0 flex flex-col justify-end">
                                            {isLastFromSender ? (
                                                <img src={activeChatInfo.isGroup ? `https://picsum.photos/seed/${msg.senderId}/100/100` : activeChatInfo.avatar} className="w-10 h-10 rounded-xl object-cover mb-1 shadow-sm" alt="Sender" />
                                            ) : <div className="w-10" />}
                                        </div>
                                    )}

                                    <div className={`max-w-[70%] flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                                        {senderName && activeChatInfo.isGroup && <div className="text-xs font-bold text-primary-600 mb-1 ml-1">{senderName}</div>}
                                        
                                        <div className={`relative px-5 py-3 shadow-sm transition-all duration-300 hover:shadow-md ${
                                            isMe 
                                            ? 'bg-gradient-to-r from-primary-600 to-indigo-600 text-white rounded-[1.25rem] rounded-tr-sm' 
                                            : 'bg-[#F3F4F6] dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-[1.25rem] rounded-tl-sm'
                                        }`}>
                                            {/* Content */}
                                            {msg.type === 'text' && <p className="text-[15px] leading-relaxed">{msg.text}</p>}
                                            {msg.type === 'image' && (
                                                <div className="rounded-lg overflow-hidden my-1">
                                                    <img src={msg.mediaUrl} className="w-full h-auto" alt="Attachment" />
                                                </div>
                                            )}
                                            {msg.type === 'audio' && (
                                                <div className="flex items-center gap-3 pr-4">
                                                    <button className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white flex-shrink-0"><Play size={14} fill="currentColor" /></button>
                                                    <Waveform />
                                                    <span className="text-xs font-bold text-gray-500">0:15</span>
                                                </div>
                                            )}

                                            {/* Reactions */}
                                            {msg.reactions && (
                                                <div className="absolute -bottom-3 left-4 flex gap-1 z-10">
                                                    {msg.reactions.map((r, idx) => (
                                                        <div key={idx} className="bg-white dark:bg-gray-700 px-1.5 py-0.5 rounded-full shadow-sm text-xs border border-gray-100 dark:border-gray-600 flex items-center gap-1">
                                                            <span>{r.emoji}</span>
                                                            <span className="font-bold text-gray-600 dark:text-gray-300">{r.count}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Meta for Me */}
                                            {isMe && (
                                                <div className="absolute bottom-1 right-2 text-white/70 text-[10px] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <CheckCheck size={12} />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                    
                    {isTyping && (
                         <div className="flex justify-start gap-3 mb-4 animate-fade-in-up">
                            <div className="w-10 flex-shrink-0 flex items-end">
                                <img src={activeChatInfo.isGroup ? `https://picsum.photos/seed/typing/100/100` : activeChatInfo.avatar} className="w-10 h-10 rounded-xl object-cover mb-1 shadow-sm" alt="Typing..." />
                            </div>
                            <div className="bg-[#F3F4F6] dark:bg-gray-800 px-4 py-3 rounded-[1.25rem] rounded-tl-sm flex gap-1 items-center">
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                            </div>
                         </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white dark:bg-[#0f172a]">
                    <div className="bg-[#F3F4F6] dark:bg-gray-800 rounded-3xl p-2 pl-4 flex items-center gap-3 shadow-inner ring-1 ring-transparent focus-within:ring-primary-100 dark:focus-within:ring-primary-900 transition-all">
                         <button className="p-2 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 rounded-full hover:bg-white dark:hover:bg-gray-700 transition-all"><Paperclip size={20} /></button>
                         <input 
                            type="text" 
                            className="flex-1 bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white placeholder-gray-400 px-2 font-medium"
                            placeholder="Your message..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend(e)}
                         />
                         <button className="p-2 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 rounded-full hover:bg-white dark:hover:bg-gray-700 transition-all"><Mic size={20} /></button>
                         <button 
                            onClick={handleSend}
                            disabled={!inputText.trim()}
                            className="p-3 bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 rounded-2xl shadow-sm hover:shadow-md hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                         >
                            <Send size={20} fill="currentColor" />
                         </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Edit Input Helper
const EditInput = ({ label, value, onChange, textarea = false }: { label: string, value: string, onChange: (val: string) => void, textarea?: boolean }) => (
    <div className="mb-4">
        <label className="block text-xs font-bold text-gray-500 uppercase mb-2 tracking-wider">{label}</label>
        {textarea ? (
            <textarea 
                className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-primary-500 text-gray-900 dark:text-white outline-none transition-all font-medium resize-none" 
                rows={5} 
                value={value} 
                onChange={e => onChange(e.target.value)} 
            />
        ) : (
            <input 
                type="text" 
                className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-primary-500 text-gray-900 dark:text-white outline-none transition-all font-medium" 
                value={value} 
                onChange={e => onChange(e.target.value)} 
            />
        )}
    </div>
);

const ProfileView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { userId } = useUserRole();
    const { users, updateUser } = useData();
    const [activeTab, setActiveTab] = useState<'overview' | 'campaigns' | 'about'>('overview');
    
    // Find profile from context state (default to logged in user if no ID params)
    const profile = id 
        ? users.find(p => p.id === id) 
        : users.find(p => p.id === userId);
    
    // Determine if we are viewing our own profile
    const isOwnProfile = profile?.id === userId;
    const isBrand = profile?.role === 'brand';

    // Edit Mode State
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState<UserProfile | null>(null);

    // Initialize edit form when entering edit mode
    useEffect(() => {
        if (isEditing && profile) {
            setEditForm(JSON.parse(JSON.stringify(profile)));
        }
    }, [isEditing, profile]);

    if (!profile) return <div className="p-10 text-center font-bold text-gray-500">Profile not found</div>;

    const handleSave = () => {
        if (editForm) {
            updateUser(editForm);
            setIsEditing(false);
        }
    };

    const handleContact = () => {
        if (isOwnProfile) {
            setIsEditing(true);
        } else {
            navigate('/messages');
        }
    }

    const data = [
        { name: 'Jan', followers: 100 },
        { name: 'Feb', followers: 250 },
        { name: 'Mar', followers: 800 },
        { name: 'Apr', followers: 1200 },
        { name: 'May', followers: 2500 },
    ];

    return (
        <div className="animate-in fade-in duration-500 pb-10">
            <button onClick={() => isEditing ? setIsEditing(false) : navigate(-1)} className="group flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors font-bold text-sm">
                <div className="w-8 h-8 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center group-hover:border-gray-900 dark:group-hover:border-white transition-colors">
                    <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" /> 
                </div>
                {isEditing ? 'Cancel Edit' : 'Back'}
            </button>

            {isEditing && editForm ? (
                /* --- EDIT MODE --- */
                <div className="max-w-3xl mx-auto bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[2.5rem] shadow-xl animate-in fade-in slide-in-from-bottom-8">
                    <div className="flex items-center justify-between mb-8">
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white">Edit Profile</h1>
                        <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-gray-600"><XCircle size={32} /></button>
                    </div>

                    <div className="flex flex-col items-center mb-8">
                        <img src={editForm.avatar} className="w-32 h-32 rounded-full object-cover border-4 border-white dark:border-gray-700 shadow-lg mb-4" />
                        <button className="text-sm font-bold text-primary-600 hover:text-primary-700 bg-primary-50 px-4 py-2 rounded-full">Change Photo</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-2">
                        <EditInput label={isBrand ? "Company Name" : "Display Name"} value={editForm.name} onChange={v => setEditForm({...editForm, name: v})} />
                        {isBrand ? (
                             <EditInput label="Industry" value={(editForm as BrandProfile).industry} onChange={v => setEditForm({...editForm, industry: v} as BrandProfile)} />
                        ) : (
                             <EditInput label="Handle (@)" value={(editForm as InfluencerProfile).handle} onChange={v => setEditForm({...editForm, handle: v} as InfluencerProfile)} />
                        )}
                    </div>

                    <EditInput label="Location" value={editForm.location} onChange={v => setEditForm({...editForm, location: v})} />
                    
                    {isBrand ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-2">
                                <EditInput label="Company Size" value={(editForm as BrandProfile).companySize || ''} onChange={v => setEditForm({...editForm, companySize: v} as BrandProfile)} />
                                <EditInput label="Founded Year" value={(editForm as BrandProfile).foundedYear || ''} onChange={v => setEditForm({...editForm, foundedYear: v} as BrandProfile)} />
                            </div>
                             <EditInput 
                                label="Company Description" 
                                value={(editForm as BrandProfile).description || ''} 
                                onChange={v => setEditForm({...editForm, description: v} as BrandProfile)} 
                                textarea
                            />
                        </>
                    ) : (
                        <>
                             <EditInput 
                                label="Bio (Short)" 
                                value={(editForm as InfluencerProfile).bio || ''} 
                                onChange={v => setEditForm({...editForm, bio: v} as InfluencerProfile)} 
                                textarea
                            />
                            <div className="mb-6">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2 tracking-wider">Niche (Comma separated)</label>
                                <input 
                                    type="text" 
                                    className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-primary-500 text-gray-900 dark:text-white outline-none transition-all font-medium" 
                                    value={(editForm as InfluencerProfile).niche.join(', ')} 
                                    onChange={e => setEditForm({...editForm, niche: e.target.value.split(',').map(s => s.trim())} as InfluencerProfile)} 
                                />
                            </div>
                             <EditInput 
                                label="About Me (Detailed)" 
                                value={(editForm as InfluencerProfile).aboutMe || ''} 
                                onChange={v => setEditForm({...editForm, aboutMe: v} as InfluencerProfile)} 
                                textarea
                            />
                        </>
                    )}

                    <EditInput label="Website" value={editForm.website || ''} onChange={v => setEditForm({...editForm, website: v} as any)} />

                    <div className="border-t border-gray-100 dark:border-gray-800 my-8 pt-8">
                        <h3 className="font-bold text-lg mb-6 text-gray-900 dark:text-white">Social Links</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <EditInput label="Instagram URL" value={editForm.socialLinks?.instagram || ''} onChange={v => setEditForm({...editForm, socialLinks: {...editForm.socialLinks, instagram: v}})} />
                            <EditInput label="Twitter URL" value={editForm.socialLinks?.twitter || ''} onChange={v => setEditForm({...editForm, socialLinks: {...editForm.socialLinks, twitter: v}})} />
                            <EditInput label="YouTube URL" value={editForm.socialLinks?.youtube || ''} onChange={v => setEditForm({...editForm, socialLinks: {...editForm.socialLinks, youtube: v}})} />
                            <EditInput label="LinkedIn URL" value={editForm.socialLinks?.linkedin || ''} onChange={v => setEditForm({...editForm, socialLinks: {...editForm.socialLinks, linkedin: v}})} />
                        </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                        <button 
                            onClick={handleSave} 
                            className="flex-1 py-4 bg-primary-600 text-white rounded-xl font-bold text-lg hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/30 flex justify-center items-center gap-2"
                        >
                            <Save size={20} /> Save Changes
                        </button>
                        <button 
                            onClick={() => setIsEditing(false)} 
                            className="px-8 py-4 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-bold text-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                /* --- VIEW MODE --- */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Sidebar / Identity Card */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-white dark:bg-[#1e293b] p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 text-center shadow-[0_20px_40px_-20px_rgba(0,0,0,0.1)] relative overflow-hidden group">
                            {/* Banner Image for Brand */}
                            {isBrand && (
                                <div className="absolute top-0 left-0 w-full h-32 bg-gray-200">
                                    <img src={(profile as BrandProfile).coverImage} className="w-full h-full object-cover opacity-80" />
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/90 dark:to-[#1e293b]"></div>
                                </div>
                            )}
                            {/* Abstract Header for Influencer */}
                            {!isBrand && (
                                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary-50 to-transparent dark:from-primary-900/30 dark:to-transparent transition-opacity duration-500 group-hover:opacity-70"></div>
                            )}

                            <div className="relative pt-10">
                                <div className="relative inline-block">
                                    <img 
                                        src={profile.avatar} 
                                        className={`w-32 h-32 mx-auto object-cover mb-4 border-[6px] border-white dark:border-[#1e293b] shadow-xl ${isBrand ? 'rounded-2xl' : 'rounded-full'}`} 
                                    />
                                    <div className="absolute bottom-4 right-0 w-8 h-8 bg-green-500 rounded-full border-4 border-white dark:border-[#1e293b] flex items-center justify-center text-white shadow-sm">
                                        <CheckCheck size={14} />
                                    </div>
                                </div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-1">
                                    {isBrand ? (profile as BrandProfile).companyName : profile.name}
                                </h1>
                                <p className="text-primary-600 dark:text-primary-400 font-bold mb-6">
                                    {isBrand ? (profile as BrandProfile).industry : (profile as InfluencerProfile).handle}
                                </p>
                                
                                <div className="flex flex-wrap justify-center gap-2 mt-5">
                                    {isBrand ? (
                                        <span className="px-4 py-1.5 bg-gray-50 dark:bg-gray-800 text-xs font-bold uppercase tracking-wide text-gray-600 dark:text-gray-300 rounded-full border border-gray-100 dark:border-gray-700">
                                            {(profile as BrandProfile).companySize}
                                        </span>
                                    ) : (
                                        (profile as InfluencerProfile).niche.map(n => <span key={n} className="px-4 py-1.5 bg-gray-50 dark:bg-gray-800 text-xs font-bold uppercase tracking-wide text-gray-600 dark:text-gray-300 rounded-full border border-gray-100 dark:border-gray-700">{n}</span>)
                                    )}
                                </div>

                                {/* Social Media Links */}
                                <div className="flex justify-center gap-4 mt-8 mb-4">
                                    {profile.socialLinks?.instagram && (
                                        <a href={profile.socialLinks.instagram} target="_blank" rel="noreferrer" className="p-2.5 bg-gray-50 dark:bg-gray-800 rounded-full hover:bg-pink-50 dark:hover:bg-pink-900/20 text-gray-500 dark:text-gray-400 hover:text-pink-600 transition-colors">
                                            <Instagram size={20} />
                                        </a>
                                    )}
                                    {profile.socialLinks?.twitter && (
                                        <a href={profile.socialLinks.twitter} target="_blank" rel="noreferrer" className="p-2.5 bg-gray-50 dark:bg-gray-800 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-500 dark:text-gray-400 hover:text-blue-500 transition-colors">
                                            <Twitter size={20} />
                                        </a>
                                    )}
                                    {profile.socialLinks?.linkedin && (
                                        <a href={profile.socialLinks.linkedin} target="_blank" rel="noreferrer" className="p-2.5 bg-gray-50 dark:bg-gray-800 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-500 dark:text-gray-400 hover:text-blue-700 transition-colors">
                                            <Linkedin size={20} />
                                        </a>
                                    )}
                                </div>

                                {profile.website && (
                                    <a href={profile.website} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors justify-center mb-6 font-medium">
                                        <Globe size={16} />
                                        {profile.website.replace(/^https?:\/\//, '')}
                                    </a>
                                )}

                                <button 
                                    onClick={handleContact}
                                    className={`w-full py-4 rounded-2xl font-bold transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-2 ${
                                        isOwnProfile 
                                            ? 'bg-white border-2 border-gray-200 text-gray-900 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-700' 
                                            : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-black dark:hover:bg-gray-200 shadow-gray-200 dark:shadow-none hover:-translate-y-1'
                                    }`}
                                >
                                    {isOwnProfile ? (
                                        <><Edit3 size={18} /> Edit Profile</>
                                    ) : (
                                        <><MessageCircle size={18} /> Contact {isBrand ? 'Brand' : profile.name.split(' ')[0]}</>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Quick Stats for Brands */}
                        {isBrand && (
                            <div className="bg-white dark:bg-[#1e293b] p-6 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm">
                                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Company Stats</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-500 text-sm">Active Jobs</span>
                                        <span className="font-bold text-gray-900 dark:text-white">4</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-500 text-sm">Total Hires</span>
                                        <span className="font-bold text-gray-900 dark:text-white">128</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-500 text-sm">Total Applicants</span>
                                        <span className="font-bold text-gray-900 dark:text-white">2.4k</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Content Area */}
                    <div className="lg:col-span-8 space-y-8">
                        
                        {/* Tab Switcher */}
                        {isBrand && (
                            <div className="flex gap-2 mb-4 bg-gray-100 dark:bg-gray-800/50 p-1.5 rounded-2xl w-fit">
                                <button onClick={() => setActiveTab('overview')} className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'overview' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500'}`}>Overview</button>
                                <button onClick={() => setActiveTab('campaigns')} className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'campaigns' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500'}`}>Active Jobs</button>
                            </div>
                        )}

                        {/* About Me / Company Description */}
                        <div className="bg-white dark:bg-[#1e293b] p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <h3 className="font-bold text-gray-900 dark:text-white text-xl mb-4 flex items-center gap-2">
                                {isBrand ? 'About Company' : 'About Me'} <span className="text-2xl">✨</span>
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg whitespace-pre-line">
                                {isBrand ? (profile as BrandProfile).description : (profile as InfluencerProfile).aboutMe}
                            </p>
                            
                            {/* Brand Values */}
                            {isBrand && (profile as BrandProfile).values && (
                                <div className="mt-6 flex flex-wrap gap-3">
                                    {(profile as BrandProfile).values?.map(val => (
                                        <div key={val} className="px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded-xl text-sm font-bold border border-primary-100 dark:border-primary-800 flex items-center gap-2">
                                            <CheckCircle2 size={16} /> {val}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Brand: Campaigns List */}
                        {isBrand && (activeTab === 'campaigns' || activeTab === 'overview') && (
                            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                                <div className="flex justify-between items-end mb-6 px-2">
                                    <h3 className="font-bold text-gray-900 dark:text-white text-xl">Active Campaigns</h3>
                                    {isOwnProfile && <button className="text-primary-600 font-bold text-sm">+ Create New</button>}
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {MOCK_CAMPAIGNS.filter(c => c.brandId === profile.id).map(campaign => (
                                        <div key={campaign.id} className="h-full">
                                            <CampaignCard campaign={campaign} role={isOwnProfile ? 'brand' : 'influencer'} onApply={() => {}} />
                                        </div>
                                    ))}
                                    {MOCK_CAMPAIGNS.filter(c => c.brandId === profile.id).length === 0 && (
                                        <div className="col-span-2 text-center py-10 text-gray-500">No active campaigns found.</div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Influencer: Growth & Portfolio */}
                        {!isBrand && (
                            <>
                                <div className="bg-white dark:bg-[#1e293b] p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                                    <div className="flex justify-between items-center mb-8">
                                        <div>
                                            <h3 className="font-bold text-gray-900 dark:text-white text-xl">Growth Trajectory</h3>
                                            <p className="text-gray-400 dark:text-gray-500 text-sm font-medium">Follower growth over time</p>
                                        </div>
                                    </div>
                                    <div className="h-72 w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <LineChart data={data}>
                                                <defs>
                                                    <linearGradient id="colorFollowers" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" strokeOpacity={0.3} />
                                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 500}} dy={15} />
                                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 500}} />
                                                <Tooltip 
                                                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)', padding: '16px', backgroundColor: '#fff'}} 
                                                    itemStyle={{color: '#111827', fontWeight: 700, fontSize: '14px'}}
                                                    cursor={{stroke: '#e5e7eb', strokeWidth: 1}}
                                                />
                                                <Line type="monotone" dataKey="followers" stroke="#8b5cf6" strokeWidth={4} dot={{r: 6, fill: '#fff', strokeWidth: 3, stroke: '#8b5cf6'}} activeDot={{r: 8, fill: '#8b5cf6', stroke: '#fff', strokeWidth: 3}} />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                                    <div className="flex justify-between items-end mb-6 px-2">
                                        <h3 className="font-bold text-gray-900 dark:text-white text-xl">Recent Content</h3>
                                        <button className="text-primary-600 dark:text-primary-400 text-sm font-bold hover:text-primary-700 dark:hover:text-primary-300">View All</button>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                                        {(profile as InfluencerProfile).portfolio.map((img, i) => (
                                            <div key={i} className="aspect-square rounded-2xl overflow-hidden group relative cursor-pointer shadow-sm">
                                                <img src={img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                <div className="absolute inset-0 bg-black/40 transition-opacity duration-300 opacity-0 group-hover:opacity-100 flex items-center justify-center">
                                                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                                        <ArrowRight className="text-white" size={20} />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

const Dashboard = () => {
    // ... (Dashboard component remains the same, no changes needed for this prompt) ...
    // Using abbreviated version to fit response limits, but assume full content is preserved.
    const { role } = useUserRole();
    const isBrand = role === 'brand';

    const analyticsData = [
        { name: 'S', val: 30 },
        { name: 'M', val: 50 },
        { name: 'T', val: 40 },
        { name: 'W', val: 70 },
        { name: 'T', val: 50 },
        { name: 'F', val: 40 },
        { name: 'S', val: 45 },
    ];

    const teamMembers = [
        { name: 'Alexandra Deff', role: 'Working on Github Project', status: 'Completed', img: 'https://picsum.photos/id/64/100/100', color: 'bg-green-100 text-green-700' },
        { name: 'Edwin Adenike', role: 'Working on Auth System', status: 'In Progress', img: 'https://picsum.photos/id/65/100/100', color: 'bg-yellow-100 text-yellow-700' },
        { name: 'Isaac Olu', role: 'Working on Design', status: 'Pending', img: 'https://picsum.photos/id/66/100/100', color: 'bg-red-100 text-red-700' },
    ];

    const tasks = [
        { title: 'Develop API Endpoints', date: 'Nov 26, 2024', icon: Code, color: 'bg-blue-100 text-blue-600' },
        { title: 'Onboarding Flow', date: 'Nov 28, 2024', icon: LayoutIcon, color: 'bg-teal-100 text-teal-600' },
        { title: 'Build Dashboard', date: 'Nov 30, 2024', icon: PenTool, color: 'bg-green-100 text-green-600' },
        { title: 'Optimize Page Load', date: 'Dec 5, 2024', icon: Zap, color: 'bg-yellow-100 text-yellow-600' },
        { title: 'Cross-Browser Testing', date: 'Dec 6, 2024', icon: Globe, color: 'bg-purple-100 text-purple-600' },
    ];

    const pieData = [
        { name: 'Completed', value: 41, color: '#059669' }, // Green 600
        { name: 'Remaining', value: 59, color: '#E5E7EB' }, // Gray 200
    ];

    return (
        <div className="space-y-6 pb-20 animate-in fade-in duration-700">
             {/* Header */}
             <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Dashboard</h1>
                <p className="text-gray-500 dark:text-gray-400 font-medium mt-1">Plan, prioritize, and accomplish your tasks with ease.</p>
             </div>

             {/* Top Grid: Stats */}
             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                 {/* Card 1: Total Projects (Primary) */}
                 <div className="bg-gradient-to-br from-primary-800 to-primary-600 rounded-[2rem] p-6 text-white relative overflow-hidden group hover:-translate-y-1 transition-transform">
                     <div className="flex justify-between items-start mb-6">
                         <span className="font-semibold text-primary-100">Total Projects</span>
                         <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                            <ArrowUpRight size={20} />
                         </button>
                     </div>
                     <div className="text-5xl font-bold mb-4">24</div>
                     <div className="inline-flex items-center gap-1.5 bg-black/20 rounded-lg px-2.5 py-1 text-xs font-medium">
                        <div className="bg-green-400 rounded-sm p-0.5"><ArrowUpRight size={10} className="text-black" /></div>
                        Increased from last month
                     </div>
                 </div>

                 {/* Card 2: Ended Projects */}
                 <div className="bg-white dark:bg-[#1e293b] rounded-[2rem] p-6 border border-gray-100 dark:border-gray-800 hover:-translate-y-1 transition-transform">
                     <div className="flex justify-between items-start mb-6">
                         <span className="font-bold text-gray-900 dark:text-white">Ended Projects</span>
                         <button className="w-10 h-10 border border-gray-100 dark:border-gray-700 rounded-full flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <ArrowUpRight size={20} className="text-gray-400" />
                         </button>
                     </div>
                     <div className="text-5xl font-bold text-gray-900 dark:text-white mb-4">10</div>
                     <div className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
                        <div className="bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-sm p-0.5"><ArrowUpRight size={10} /></div>
                        Increased from last month
                     </div>
                 </div>

                 {/* Card 3: Running Projects */}
                 <div className="bg-white dark:bg-[#1e293b] rounded-[2rem] p-6 border border-gray-100 dark:border-gray-800 hover:-translate-y-1 transition-transform">
                     <div className="flex justify-between items-start mb-6">
                         <span className="font-bold text-gray-900 dark:text-white">Running Projects</span>
                         <button className="w-10 h-10 border border-gray-100 dark:border-gray-700 rounded-full flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <ArrowUpRight size={20} className="text-gray-400" />
                         </button>
                     </div>
                     <div className="text-5xl font-bold text-gray-900 dark:text-white mb-4">12</div>
                     <div className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
                        <div className="bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-sm p-0.5"><ArrowUpRight size={10} /></div>
                        Increased from last month
                     </div>
                 </div>

                 {/* Card 4: Pending Project */}
                 <div className="bg-white dark:bg-[#1e293b] rounded-[2rem] p-6 border border-gray-100 dark:border-gray-800 hover:-translate-y-1 transition-transform">
                     <div className="flex justify-between items-start mb-6">
                         <span className="font-bold text-gray-900 dark:text-white">Pending Project</span>
                         <button className="w-10 h-10 border border-gray-100 dark:border-gray-700 rounded-full flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <ArrowUpRight size={20} className="text-gray-400" />
                         </button>
                     </div>
                     <div className="text-5xl font-bold text-gray-900 dark:text-white mb-4">2</div>
                     <div className="text-xs font-medium text-gray-400">On Discuss</div>
                 </div>
             </div>

             {/* Middle Section Grid */}
             <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                 {/* Project Analytics (2 Cols) */}
                 <div className="lg:col-span-2 bg-white dark:bg-[#1e293b] rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-6">Project Analytics</h3>
                    <div className="h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={analyticsData}>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}} />
                                <Bar dataKey="val" radius={[20, 20, 20, 20]} barSize={40}>
                                    {analyticsData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? (index === 2 ? '#10b981' : '#1e293b') : (index === 2 ? '#10b981' : '#cbd5e1')} className="dark:opacity-80" />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                 </div>

                 {/* Reminders (1 Col) */}
                 <div className="lg:col-span-1 bg-white dark:bg-[#1e293b] rounded-[2rem] p-6 border border-gray-100 dark:border-gray-800 flex flex-col justify-between">
                     <h3 className="font-bold text-gray-900 dark:text-white mb-2">Reminders</h3>
                     <div>
                         <h4 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight mb-2">Meeting with Arc Company</h4>
                         <p className="text-gray-400 text-sm mb-6">Time : 02.00 pm - 04.00 pm</p>
                         <button className="w-full py-4 bg-[#143d2c] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#0f2e21] transition-colors">
                             <VideoIcon size={18} /> Start Meeting
                         </button>
                     </div>
                 </div>

                 {/* Project List (Right Col, Spanning Down) */}
                 <div className="lg:col-span-1 lg:row-span-2 bg-white dark:bg-[#1e293b] rounded-[2rem] p-6 border border-gray-100 dark:border-gray-800 h-full flex flex-col">
                     <div className="flex justify-between items-center mb-6">
                         <h3 className="font-bold text-gray-900 dark:text-white">Project</h3>
                         <button className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-bold flex items-center gap-1 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                             <Plus size={14} /> New
                         </button>
                     </div>
                     <div className="space-y-6 flex-1">
                         {tasks.map((task, i) => (
                             <div key={i} className="flex gap-4 group cursor-pointer">
                                 <div className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center ${task.color}`}>
                                     <task.icon size={20} />
                                 </div>
                                 <div>
                                     <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-1 group-hover:text-primary-600 transition-colors">{task.title}</h4>
                                     <p className="text-gray-400 text-xs font-medium">Due date: {task.date}</p>
                                 </div>
                             </div>
                         ))}
                     </div>
                 </div>

                 {/* Bottom Row Items (filling remaining space) */}
                 
                 {/* Team Collaboration */}
                 <div className="lg:col-span-1 bg-white dark:bg-[#1e293b] rounded-[2rem] p-6 border border-gray-100 dark:border-gray-800">
                     <div className="flex justify-between items-center mb-6">
                         <h3 className="font-bold text-gray-900 dark:text-white text-sm">Team Collaboration</h3>
                         <button className="px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 text-[10px] font-bold flex items-center gap-1 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                             <Plus size={10} /> Add
                         </button>
                     </div>
                     <div className="space-y-5">
                         {teamMembers.map((member, i) => (
                             <div key={i} className="flex gap-3 items-center">
                                 <img src={member.img} className="w-10 h-10 rounded-full object-cover" />
                                 <div className="flex-1 min-w-0">
                                     <div className="font-bold text-gray-900 dark:text-white text-xs truncate">{member.name}</div>
                                     <div className="text-gray-400 text-[10px] truncate">{member.role}</div>
                                 </div>
                                 <span className={`px-2 py-0.5 rounded text-[10px] font-bold whitespace-nowrap ${member.color}`}>
                                     {member.status}
                                 </span>
                             </div>
                         ))}
                     </div>
                 </div>

                 {/* Project Progress */}
                 <div className="lg:col-span-1 bg-white dark:bg-[#1e293b] rounded-[2rem] p-6 border border-gray-100 dark:border-gray-800 flex flex-col items-center">
                     <h3 className="font-bold text-gray-900 dark:text-white self-start mb-2">Project Progress</h3>
                     <div className="relative w-40 h-40">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    innerRadius={50}
                                    outerRadius={70}
                                    startAngle={90}
                                    endAngle={-270}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-black text-gray-900 dark:text-white">41%</span>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">Project Ended</span>
                        </div>
                     </div>
                 </div>

                 {/* Time Tracker */}
                 <div className="lg:col-span-1 bg-[#143d2c] rounded-[2rem] p-6 relative overflow-hidden text-white flex flex-col justify-end min-h-[180px]">
                     {/* SVG Background Waves */}
                     <svg className="absolute inset-0 w-full h-full opacity-30" preserveAspectRatio="none">
                         <path d="M0,100 C150,200 350,0 500,100 L500,00 L0,0 Z" fill="none" stroke="white" strokeWidth="2" />
                         <path d="M0,200 C150,100 350,300 500,200 L500,00 L0,0 Z" fill="none" stroke="white" strokeWidth="2" opacity="0.5" />
                         <path d="M0,150 C100,50 400,250 500,150" fill="none" stroke="white" strokeWidth="1" opacity="0.3" />
                     </svg>
                     
                     <div className="relative z-10">
                         <h3 className="text-white/80 font-medium mb-2 text-sm">Time Tracker</h3>
                         <div className="text-4xl font-mono font-bold tracking-widest">01:24:08</div>
                     </div>
                 </div>
             </div>
        </div>
    );
}

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [role, setRole] = useState<Role>('brand');
  const [userId, setUserId] = useState<string>('b1'); 
  const [users, setUsers] = useState<UserProfile[]>(MOCK_USERS);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const updateUser = (updatedProfile: UserProfile) => {
    setUsers(prev => prev.map(p => p.id === updatedProfile.id ? updatedProfile : p));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <DataContext.Provider value={{ users, updateUser }}>
        <UserContext.Provider value={{ role, setRole, userId, setUserId }}>
            <div className={theme}>
                <HashRouter>
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/onboarding" element={<Onboarding />} />
                    <Route path="/*" element={
                    <Layout>
                        <Routes>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/marketplace" element={<Marketplace />} />
                        <Route path="/messages" element={<Messages />} />
                        <Route path="/finance" element={<Finance />} />
                        <Route path="/profile" element={<ProfileView />} />
                        <Route path="/profile/:id" element={<ProfileView />} />
                        <Route path="/settings" element={<Settings />} />
                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                        </Routes>
                    </Layout>
                    } />
                </Routes>
                </HashRouter>
            </div>
        </UserContext.Provider>
      </DataContext.Provider>
    </ThemeContext.Provider>
  );
};

export default App;
