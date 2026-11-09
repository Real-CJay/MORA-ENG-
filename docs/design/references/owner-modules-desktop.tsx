import React from 'react';
import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Lock,
  User,
  Layers,
  Lightbulb,
  Code,
  Zap,
  Waves,
  Box,
  FunctionSquare
} from 'lucide-react';

const LayerIcon = ({ color, size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" fill={`${color}20`} />
    <polyline points="2 12 12 17 22 12" />
    <polyline points="2 17 12 22 22 17" />
  </svg>
);

const Navbar = () => (
  <nav className="flex items-center justify-between px-8 h-16 bg-white border-b border-gray-200">
    <div className="flex items-center gap-12">
      <div className="flex items-center gap-2">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="4" width="4" height="16" rx="1" fill="#17191F"/>
          <rect x="10" y="8" width="4" height="12" rx="1" fill="#17191F"/>
          <rect x="17" y="6" width="4" height="14" rx="1" fill="#17191F"/>
        </svg>
        <span className="text-xl font-semibold tracking-wider text-gray-900">MORA</span>
      </div>
      <div className="flex items-center gap-8 text-[15px]">
        <button className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          Home
        </button>
        <button className="flex items-center gap-2 text-gray-900 font-semibold border-b-2 border-black pb-[18px] translate-y-[10px]">
          <Layers size={18} />
          Modules
        </button>
        <button className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors">
          <User size={18} />
          You
        </button>
        <button className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          Admin
        </button>
      </div>
    </div>

    <div className="flex items-center gap-4">
      <button className="px-4 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
        Install
      </button>
      <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1.5 rounded-full pr-3 transition-colors">
        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-sm">
          <User size={16} />
        </div>
        <span className="text-sm font-medium text-gray-700">CJ</span>
        <ChevronDown size={14} className="text-gray-400" />
      </div>
    </div>
  </nav>
);

export default function MyModulesDesktop() {
  const futureSemesters = [
    { num: 2, id: 'S2', color: '#29CC57', bg: '#EAF9EE', text: '#167A39' },
    { num: 3, id: 'S3', color: '#FFC107', bg: '#FFF7DE', text: '#735500' },
    { num: 4, id: 'S4', color: '#9C51FA', bg: '#F3EBFF', text: '#6034AA' },
    { num: 5, id: 'S5', color: '#FF7139', bg: '#FFF0E9', text: '#934321' },
    { num: 6, id: 'S6', color: '#00BCD4', bg: '#E4F9FB', text: '#006F7C' },
    { num: 7, id: 'S7', color: '#EC4899', bg: '#FCEAF3', text: '#9F265D' },
    { num: 8, id: 'S8', color: '#5C32FF', bg: '#F0EBFF', text: '#4930A9' },
  ];

  const currentModules = [
    { title: 'Mechanics', qs: '48 questions', icon: <Lightbulb size={24} className="text-yellow-600" />, bg: 'bg-yellow-50' },
    { title: 'Computer Science', qs: '36 questions', icon: <Code size={24} className="text-purple-600" />, bg: 'bg-purple-50' },
    { title: 'Electrical', qs: '52 questions', icon: <Zap size={24} className="text-orange-500" />, bg: 'bg-orange-50' },
    { title: 'Fluid Dynamics', qs: '39 questions', icon: <Waves size={24} className="text-blue-500" />, bg: 'bg-blue-50' },
    { title: 'Material Science', qs: '46 questions', icon: <Box size={24} className="text-emerald-500" />, bg: 'bg-emerald-50' },
    { title: 'Mathematics', qs: '151 questions', icon: <FunctionSquare size={24} className="text-pink-600" />, bg: 'bg-pink-50' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFBFC]" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif' }}>
      <Navbar />

      <main className="max-w-[1040px] mx-auto w-full pt-16 pb-32 px-8">

        {/* Header Section: Massive mb-20 spacing applied here */}
        <div className="mb-20">
          <h1 className="text-[32px] font-bold text-[#17191F] tracking-tight mb-1.5">
            My Modules
          </h1>
          <p className="text-[16px] text-[#626A7E]">
            Continue learning from your enrolled semester and modules.
          </p>
        </div>

        {/* Semester 1 Expanded Card */}
        <div className="bg-white rounded-[28px] border border-[#E3E7EF] shadow-[0_4px_24px_rgba(30,45,75,0.03)] mb-12">

          {/* S1 Header */}
          <div className="p-8 pb-6 flex items-center justify-between border-b border-transparent">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 min-w-[70px]">
                <LayerIcon color="#334AFA" size={36} />
                <span className="text-[28px] font-bold text-[#334AFA]">S1</span>
              </div>
              <div className="w-px h-[46px] bg-[#E3E7EF]"></div>
              <div>
                <h2 className="text-[19px] text-[#17191F] font-medium leading-snug">Semester 1</h2>
                <p className="text-[14px] text-[#626A7E] mt-0.5">6 modules · 151+ questions</p>
              </div>
            </div>
            <button className="w-10 h-10 rounded-full bg-[#F1F4FA] flex items-center justify-center hover:bg-[#E2E6EF] transition-colors">
              <ChevronUp size={22} className="text-[#252A39]" />
            </button>
          </div>

          {/* Module Grid: 2 columns */}
          <div className="px-8 pb-8 pt-2 grid grid-cols-2 gap-x-6 gap-y-4">
            {currentModules.map((mod, idx) => (
              <div key={idx} className="group flex items-center justify-between p-5 rounded-[20px] border border-[#E3E7EF] bg-white cursor-pointer hover:border-gray-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.03)] transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${mod.bg}`}>
                    {mod.icon}
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#17191F] leading-tight mb-1">{mod.title}</h3>
                    <p className="text-[13px] text-[#687087]">{mod.qs}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-[#838B9B] group-hover:text-gray-900 transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Future Semesters List */}
        {/* Huge vertical gap space-y-8 */}
        <div className="flex flex-col space-y-8">
          {futureSemesters.map((sem) => (
            <div
              key={sem.id}
              /* Huge vertical padding py-10 for tall breathable cards */
              className="bg-white rounded-[28px] border border-[#E3E7EF] shadow-[0_2px_12px_rgba(30,45,75,0.02)] px-8 py-10 flex items-center justify-between hover:shadow-[0_4px_16px_rgba(30,45,75,0.04)] transition-shadow"
            >
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 min-w-[70px]">
                  <LayerIcon color={sem.color} size={32} />
                  <span className="text-[24px] font-bold" style={{ color: sem.color }}>{sem.id}</span>
                </div>
                <div className="w-px h-[40px] bg-[#E3E7EF]"></div>
                <span className="text-[18px] text-[#17191F] font-medium">Semester {sem.num}</span>
              </div>

              <div className="flex items-center gap-6">
                <div
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full"
                  style={{ backgroundColor: sem.bg, color: sem.text }}
                >
                  <Lock size={14} strokeWidth={2.5} />
                  <span className="text-[12.5px] font-semibold tracking-wide">Coming Soon</span>
                </div>
                <ChevronDown size={22} className="text-[#A0AABF]" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
