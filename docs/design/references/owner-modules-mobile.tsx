import React from 'react';
import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Lock,
  Search,
  User,
  Home,
  ShieldAlert,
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

const ModulesIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#334AFA" : "#626A7E"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 12 12 17 22 12" />
    <polyline points="2 17 12 22 22 17" />
  </svg>
);

export default function MyModulesMobile() {
  const futureSemesters = [
    { num: 2, id: 'S2', color: '#29CC57', bg: '#EAF9EE', text: '#167A39' },
    { num: 3, id: 'S3', color: '#FFC107', bg: '#FFF7DE', text: '#735500' },
    { num: 4, id: 'S4', color: '#9C51FA', bg: '#F3EBFF', text: '#6034AA' },
    { num: 5, id: 'S5', color: '#FF7139', bg: '#FFF0E9', text: '#934321' },
    { num: 6, id: 'S6', color: '#00BCD4', bg: '#E4F9FB', text: '#006F7C' },
    { num: 7, id: 'S7', color: '#EC4899', bg: '#FCEAF3', text: '#9F265D' },
    { num: 8, id: 'S8', color: '#5C32FF', bg: '#F0EBFF', text: '#4930A9' },
  ];

  // Modules updated to use the clean SVGs with soft background colors
  const currentModules = [
    { title: 'Mechanics', qs: 'Papers & practice', icon: <Lightbulb size={20} className="text-yellow-600" />, bg: 'bg-yellow-50' },
    { title: 'Computer Science', qs: 'Papers & practice', icon: <Code size={20} className="text-purple-600" />, bg: 'bg-purple-50' },
    { title: 'Electrical', qs: 'Papers & practice', icon: <Zap size={20} className="text-orange-500" />, bg: 'bg-orange-50' },
    { title: 'Fluid Dynamics', qs: 'Papers & practice', icon: <Waves size={20} className="text-blue-500" />, bg: 'bg-blue-50' },
    { title: 'Material Science', qs: 'Papers & practice', icon: <Box size={20} className="text-emerald-500" />, bg: 'bg-emerald-50' },
    { title: 'Mathematics', qs: 'Papers & practice', icon: <FunctionSquare size={20} className="text-pink-600" />, bg: 'bg-pink-50' },
  ];

  return (
    <div className="bg-[#FAFBFC] min-h-screen font-sans flex justify-center">
      <div className="w-full max-w-[430px] bg-white min-h-screen relative pb-28 shadow-xl">

        {/* Top Navbar */}
        <header className="flex justify-between items-center px-5 py-4 bg-white sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="4" width="4" height="16" rx="1" fill="#17191F"/>
              <rect x="10" y="8" width="4" height="12" rx="1" fill="#17191F"/>
              <rect x="17" y="6" width="4" height="14" rx="1" fill="#17191F"/>
            </svg>
            <span className="text-xl font-bold tracking-wider text-gray-900">MORA</span>
          </div>
          <div className="flex items-center gap-4">
            <Search size={22} className="text-gray-800" />
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center overflow-hidden border border-purple-200">
              <User size={16} className="text-purple-600" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="w-full pt-4">

          {/* Header Section */}
          <div className="px-6 mb-12">
            <h1 className="text-[28px] font-bold text-[#17191F] tracking-tight leading-tight">
              My Modules
            </h1>
            <p className="text-[15px] text-[#626A7E] mt-1">
              Your semesters and enrolled modules.
            </p>
          </div>

          {/* Semester 1 Expanded Card */}
          <div className="mx-4 bg-white rounded-[24px] border border-[#E3E7EF] shadow-[0_4px_20px_rgba(30,45,75,0.035)] mb-12">

            <div className="px-5 py-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <LayerIcon color="#334AFA" size={30} />
                  <span className="text-[24px] font-bold text-[#334AFA]">S1</span>
                </div>
                <div className="w-px h-10 bg-[#E3E7EF]"></div>
                <div className="flex flex-col justify-center">
                  <h2 className="text-[17px] text-[#17191F] font-medium leading-tight">Semester 1</h2>
                  <p className="text-[13px] text-[#626A7E] mt-0.5">6 modules · 151+ questions</p>
                </div>
              </div>
              <button className="w-9 h-9 rounded-full bg-[#F1F4FA] flex items-center justify-center text-[#252A39]">
                <ChevronUp size={20} />
              </button>
            </div>

            <div className="px-4 pb-6 grid grid-cols-2 gap-3">
              {currentModules.map((mod, idx) => (
                <div
                  key={idx}
                  className="flex items-center p-3 rounded-[18px] border border-[#E3E7EF] bg-white active:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className={`w-10 h-10 rounded-[12px] flex-shrink-0 flex items-center justify-center mr-3 ${mod.bg}`}>
                    {mod.icon}
                  </div>

                  <div className="flex-1 min-w-0 pr-1">
                    <h3 className="text-[13.5px] font-semibold text-[#17191F] leading-tight truncate whitespace-normal line-clamp-2">
                      {mod.title}
                    </h3>
                    <p className="text-[11px] text-[#687087] mt-0.5">
                      {mod.qs}
                    </p>
                  </div>

                  <ChevronRight size={16} className="text-[#A0AABF] flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Future Semesters List */}
          <div className="px-4 flex flex-col space-y-6">
            {futureSemesters.map((sem) => (
              <div
                key={sem.id}
                className="bg-white rounded-[24px] border border-[#E3E7EF] shadow-[0_2px_12px_rgba(30,45,75,0.02)] px-5 py-7 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 min-w-[56px]">
                    <LayerIcon color={sem.color} size={28} />
                    <span className="text-[22px] font-bold" style={{ color: sem.color }}>{sem.id}</span>
                  </div>
                  <div className="w-px h-9 bg-[#E3E7EF]"></div>
                  <span className="text-[16px] text-[#17191F] font-medium">Semester {sem.num}</span>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                    style={{ backgroundColor: sem.bg, color: sem.text }}
                  >
                    <Lock size={12} strokeWidth={2.5} />
                    <span className="text-[11px] font-semibold tracking-wide">Coming Soon</span>
                  </div>
                  <ChevronDown size={20} className="text-[#A0AABF]" />
                </div>
              </div>
            ))}
          </div>

        </main>

        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-[84px] bg-white border-t border-[#EEF0F4] flex justify-between items-center px-6 pb-2 z-20">
          <button className="flex flex-col items-center gap-1.5 min-w-[64px]">
            <Home size={24} className="text-[#626A7E]" strokeWidth={2} />
            <span className="text-[11px] font-medium text-[#626A7E]">Home</span>
          </button>
          <button className="flex flex-col items-center justify-center min-w-[80px] h-[56px] bg-[#EEF2FF] rounded-[20px]">
            <ModulesIcon active={true} />
            <span className="text-[11px] font-semibold text-[#334AFA] mt-1">Modules</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 min-w-[64px]">
            <User size={24} className="text-[#626A7E]" strokeWidth={2} />
            <span className="text-[11px] font-medium text-[#626A7E]">You</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 min-w-[64px]">
            <ShieldAlert size={24} className="text-[#626A7E]" strokeWidth={2} />
            <span className="text-[11px] font-medium text-[#626A7E]">Admin</span>
          </button>
        </div>
      </div>
    </div>
  );
}
