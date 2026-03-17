/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  Search, 
  Camera, 
  Settings, 
  Clock, 
  Calendar, 
  Heart, 
  Video, 
  Star, 
  ChevronRight,
  Stethoscope,
  Activity,
  Bone,
  Microscope,
  Zap,
  Brain
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface Specialty {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
}

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  price: number;
  rating: number;
  reviews: string;
  experience: string;
  patients: number;
  image: string;
  isFavorite: boolean;
  bio: string[];
}

interface ScheduleItem {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  image: string;
}

// --- Mock Data ---

const SPECIALTIES: Specialty[] = [
  { id: 'gp', name: 'GP', icon: <Stethoscope size={24} />, color: '#9CA3AF' },
  { id: 'cardiologist', name: 'Cardiologist', icon: <Activity size={24} />, color: '#EF4444' },
  { id: 'orthopedic', name: 'Orthopedic', icon: <Bone size={24} />, color: '#2563EB' },
  { id: 'oncologist', name: 'Oncologist', icon: <Microscope size={24} />, color: '#10B981' },
  { id: 'dentist', name: 'Dentist', icon: <Zap size={24} />, color: '#6B7280' },
  { id: 'neurologist', name: 'Neurologist', icon: <Zap size={24} />, color: '#8B5CF6' },
  { id: 'psychiatrists', name: 'Psychiatrists', icon: <Brain size={24} />, color: '#EC4899' },
];

const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Alexandra Boje',
    specialty: 'Orthopedic',
    price: 32,
    rating: 4.8,
    reviews: '4.2K',
    experience: '4 years',
    patients: 7500,
    image: 'https://picsum.photos/seed/doc1/400/400',
    isFavorite: false,
    bio: [
      "Dr. Alexandra Boje is a highly skilled Orthopedic surgeon with over 4 years of experience specializing in sports injuries and joint replacements.",
      "She is dedicated to providing personalized care and utilizing the latest surgical techniques to help her patients regain mobility and live pain-free lives."
    ]
  },
  {
    id: '2',
    name: 'Prof. Dr. Niall Horan',
    specialty: 'Orthopedic',
    price: 36,
    rating: 5.0,
    reviews: '6.09K',
    experience: '5 years',
    patients: 9845,
    image: 'https://picsum.photos/seed/doc2/400/400',
    isFavorite: true,
    bio: [
      "Prof. Dr. Niall Horan is a world-renowned expert in Orthopedic medicine, known for his pioneering work in minimally invasive spinal surgery.",
      "With a patient-centered approach, he has successfully treated thousands of complex cases, earning him a reputation for excellence and compassion in the medical community."
    ]
  },
  {
    id: '3',
    name: 'Dr. Harry Styles',
    specialty: 'Orthopedic',
    price: 40,
    rating: 4.9,
    reviews: '5.1K',
    experience: '6 years',
    patients: 8200,
    image: 'https://picsum.photos/seed/doc3/400/400',
    isFavorite: false,
    bio: [
      "Dr. Harry Styles specializes in pediatric orthopedics and reconstructive surgery. He is passionate about improving the lives of children with musculoskeletal conditions.",
      "His research in bone growth and development has been published in numerous medical journals, contributing significantly to the field of orthopedics."
    ]
  },
  {
    id: '4',
    name: 'Dr. Liam Payne',
    specialty: 'Orthopedic',
    price: 30,
    rating: 4.7,
    reviews: '3.8K',
    experience: '3 years',
    patients: 6100,
    image: 'https://picsum.photos/seed/doc4/400/400',
    isFavorite: false,
    bio: ["Expert in trauma surgery and fracture management."]
  },
  {
    id: '5',
    name: 'Dr. Louis Tomlinson',
    specialty: 'Orthopedic',
    price: 35,
    rating: 4.8,
    reviews: '4.5K',
    experience: '5 years',
    patients: 7900,
    image: 'https://picsum.photos/seed/doc5/400/400',
    isFavorite: false,
    bio: ["Specialist in hand and upper extremity surgery."]
  },
  {
    id: '6',
    name: 'Dr. Zayn Malik',
    specialty: 'Orthopedic',
    price: 38,
    rating: 4.9,
    reviews: '5.5K',
    experience: '7 years',
    patients: 9100,
    image: 'https://picsum.photos/seed/doc6/400/400',
    isFavorite: true,
    bio: ["Focused on foot and ankle surgery and sports medicine."]
  }
];

const SCHEDULE: ScheduleItem[] = [
  {
    id: 's1',
    doctorName: 'Dr. Alexandra Boje',
    specialty: 'Orthopedic',
    date: 'June 12, 2023',
    time: '9.00 AM - 10.00 AM',
    image: 'https://picsum.photos/seed/doc1/100/100'
  }
];

// --- Components ---

export default function App() {
  const [activeSpecialty, setActiveSpecialty] = useState('orthopedic');
  const [selectedDoctorId, setSelectedDoctorId] = useState('2');
  const [activeTab, setActiveTab] = useState('About');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDoctors = DOCTORS.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = activeSpecialty === 'all' || doc.specialty.toLowerCase() === activeSpecialty.toLowerCase();
    return matchesSearch && matchesSpecialty;
  });

  const selectedDoctor = DOCTORS.find(d => d.id === selectedDoctorId) || DOCTORS[1];

  return (
    <div className="flex h-screen w-full max-w-[960px] mx-auto overflow-hidden bg-app-bg shadow-2xl">
      {/* Left Sidebar */}
      <aside className="w-[52px] h-full bg-white border-r border-sidebar-border flex flex-col items-center py-4 shrink-0">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-blue to-price-blue flex items-center justify-center mb-8">
          <span className="text-white font-bold text-lg">O</span>
        </div>

        <nav className="flex flex-col gap-5 items-center w-full">
          <SidebarItem icon={<Home size={20} />} active />
          <SidebarItem icon={<Users size={20} />} />
          <SidebarItem icon={<Search size={20} />} />
          <SidebarItem icon={<Camera size={20} />} />
          <SidebarItem icon={<Settings size={20} />} />
          <SidebarItem icon={<Clock size={20} />} />
        </nav>

        <div className="mt-auto">
          <img 
            src="https://picsum.photos/seed/user/32/32" 
            alt="User" 
            className="w-8 h-8 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto no-scrollbar px-6 py-6">
        {/* Header */}
        <header className="flex justify-between items-start mb-6">
          <div className="flex-1 mr-4">
            <h1 className="text-[22px] font-bold text-header-title">Welcome, Audrey!</h1>
            <div className="relative mt-2 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-subtext" size={16} />
              <input 
                type="text" 
                placeholder="Search doctor or specialty..." 
                className="w-full pl-10 pr-4 py-2 bg-white border border-sidebar-border rounded-xl text-[13px] focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="bg-white rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 border border-black/5 shrink-0">
            <Calendar size={14} className="text-primary-blue" />
            <span className="text-[13px] font-medium text-gray-700">September 18, 2023</span>
          </div>
        </header>

        {/* Specialty Categories */}
        <section className="mb-6">
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {SPECIALTIES.map((spec) => (
              <SpecialtyCard 
                key={spec.id} 
                specialty={spec} 
                active={activeSpecialty === spec.id}
                onClick={() => setActiveSpecialty(spec.id)}
              />
            ))}
          </div>
        </section>

        {/* Recommended Section */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-1">
              <h2 className="text-[15px] font-bold text-header-title">Recommended Orthopedic</h2>
              <span className="text-[15px] text-primary-blue">(27)</span>
            </div>
            <button className="text-[12px] text-primary-blue font-semibold hover:underline">View All</button>
          </div>

          <div className="grid grid-cols-3 gap-4 pb-6">
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doc) => (
                <DoctorCard 
                  key={doc.id} 
                  doctor={doc} 
                  selected={selectedDoctorId === doc.id}
                  onClick={() => setSelectedDoctorId(doc.id)}
                />
              ))
            ) : (
              <div className="col-span-3 py-12 text-center">
                <p className="text-subtext">No doctors found matching your search.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Right Panel */}
      <aside className="w-[295px] h-full bg-white p-5 flex flex-col gap-6 shrink-0 border-l border-sidebar-border overflow-y-auto no-scrollbar">
        {/* Upcoming Schedule */}
        <section>
          <div className="flex items-center gap-1 mb-4">
            <h2 className="text-[15px] font-bold text-header-title">Upcoming Schedule</h2>
            <span className="text-[15px] text-primary-blue">(3)</span>
          </div>
          
          <div className="bg-[#F8FAFF] rounded-xl p-3 relative mb-3">
            <div className="flex items-center gap-3 mb-3">
              <img 
                src={SCHEDULE[0].image} 
                alt={SCHEDULE[0].doctorName} 
                className="w-11 h-11 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="text-[13px] font-bold text-header-title">{SCHEDULE[0].doctorName}</h3>
                <p className="text-[11px] text-subtext">{SCHEDULE[0].specialty}</p>
              </div>
              <button className="absolute top-3 right-3 w-[30px] h-[30px] bg-primary-blue rounded-full flex items-center justify-center text-white shadow-lg shadow-primary-blue/30">
                <Video size={14} />
              </button>
            </div>
            <div className="flex flex-col gap-2 border-t border-sidebar-border pt-3">
              <div className="flex items-center gap-2">
                <Calendar size={12} className="text-primary-blue" />
                <span className="text-[11px] text-gray-700">{SCHEDULE[0].date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={12} className="text-primary-blue" />
                <span className="text-[11px] text-gray-700">{SCHEDULE[0].time}</span>
              </div>
            </div>
          </div>
          
          <button className="w-full text-center text-[12px] text-primary-blue font-semibold flex items-center justify-center gap-1">
            Show All <ChevronRight size={14} />
          </button>
        </section>

        {/* Doctor Detail */}
        <section className="flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <img 
              src={selectedDoctor.image} 
              alt={selectedDoctor.name} 
              className="w-14 h-14 rounded-lg object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1">
              <h3 className="text-[14px] font-bold text-header-title">{selectedDoctor.name}</h3>
              <p className="text-[11px] text-subtext">{selectedDoctor.specialty}</p>
              <p className="text-[14px] font-bold text-price-blue mt-1">${selectedDoctor.price}/h</p>
            </div>
            <Heart size={18} className="text-liked-red fill-liked-red" />
          </div>

          {/* Stats */}
          <div className="flex justify-between items-center py-2 border-y border-sidebar-border">
            <StatBox icon="🏃" value={selectedDoctor.experience} label="Experience" iconBg="bg-orange-100" />
            <div className="w-[1px] h-8 bg-sidebar-border" />
            <StatBox icon="💊" value={selectedDoctor.patients.toLocaleString()} label="Total Patient" iconBg="bg-green-100" />
            <div className="w-[1px] h-8 bg-sidebar-border" />
            <StatBox icon="⭐" value={selectedDoctor.reviews} label="Reviews" iconBg="bg-yellow-100" />
          </div>

          {/* Tabs */}
          <div className="flex gap-5 border-b border-sidebar-border">
            {['About', 'Schedules', 'Experience', 'Review'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 text-[12px] transition-all relative ${
                  activeTab === tab 
                    ? 'text-header-title font-bold' 
                    : 'text-subtext'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary-blue"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex flex-col gap-3 min-h-[120px]">
            <AnimatePresence mode="wait">
              {activeTab === 'About' && (
                <motion.div 
                  key="about"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-3"
                >
                  {selectedDoctor.bio.map((p, i) => (
                    <p key={i} className="text-[11px] leading-[1.7] text-gray-600">
                      {p}
                    </p>
                  ))}
                </motion.div>
              )}
              {activeTab === 'Schedules' && (
                <motion.div 
                  key="schedules"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-2"
                >
                  <div className="p-2 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-[11px] font-semibold">Monday - Friday</p>
                    <p className="text-[10px] text-subtext">09:00 AM - 05:00 PM</p>
                  </div>
                  <div className="p-2 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-[11px] font-semibold">Saturday</p>
                    <p className="text-[10px] text-subtext">10:00 AM - 02:00 PM</p>
                  </div>
                </motion.div>
              )}
              {activeTab === 'Experience' && (
                <motion.div 
                  key="experience"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <ul className="text-[11px] text-gray-600 list-disc pl-4 flex flex-col gap-2">
                    <li>Senior Orthopedic Surgeon at City Hospital (2018-Present)</li>
                    <li>Medical Residency at St. Jude Medical Center (2014-2018)</li>
                    <li>Doctor of Medicine from Harvard Medical School</li>
                  </ul>
                </motion.div>
              )}
              {activeTab === 'Review' && (
                <motion.div 
                  key="review"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-3"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                    <span className="text-[11px] font-bold">{selectedDoctor.rating}</span>
                  </div>
                  <p className="text-[11px] italic text-gray-500">"Excellent doctor! Very professional and caring. Highly recommended for any orthopedic issues."</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CTA */}
          <button className="w-full h-12 bg-gradient-to-r from-primary-blue to-price-blue rounded-xl text-white font-bold text-[14px] shadow-lg shadow-primary-blue/40 mt-2 active:scale-95 transition-transform">
            Booking Appointment
          </button>
        </section>
      </aside>
    </div>
  );
}

// --- Sub-components ---

interface SidebarItemProps {
  icon: React.ReactNode;
  active?: boolean;
}

function SidebarItem({ icon, active = false }: SidebarItemProps) {
  return (
    <button className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all ${
      active ? 'bg-primary-blue text-white shadow-lg shadow-primary-blue/30' : 'text-subtext hover:bg-gray-100'
    }`}>
      {icon}
    </button>
  );
}

interface SpecialtyCardProps {
  key?: string | number;
  specialty: Specialty;
  active: boolean;
  onClick: () => void;
}

function SpecialtyCard({ specialty, active, onClick }: SpecialtyCardProps) {
  return (
    <button 
      onClick={onClick}
      className={`min-w-[80px] flex flex-col items-center p-3 rounded-xl transition-all border ${
        active 
          ? 'bg-[#EFF6FF] border-primary-blue shadow-sm' 
          : 'bg-white border-transparent shadow-sm hover:border-gray-200'
      }`}
    >
      <div className={`mb-2 ${active ? 'text-primary-blue' : 'text-subtext'}`}>
        {specialty.icon}
      </div>
      <span className={`text-[11px] text-center ${active ? 'text-primary-blue font-semibold' : 'text-subtext'}`}>
        {specialty.name}
      </span>
    </button>
  );
}

interface DoctorCardProps {
  key?: string | number;
  doctor: Doctor;
  selected: boolean;
  onClick: () => void;
}

function DoctorCard({ doctor, selected, onClick }: DoctorCardProps) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
      onClick={onClick}
      className={`bg-white rounded-xl overflow-hidden shadow-sm cursor-pointer transition-all border-2 ${
        selected ? 'border-primary-blue shadow-lg shadow-primary-blue/10' : 'border-transparent'
      }`}
    >
      <div className="h-[160px] bg-[#F1F5F9] relative overflow-hidden">
        <img 
          src={doctor.image} 
          alt={doctor.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-3 relative">
        <h3 className="text-[13px] font-bold text-header-title truncate">{doctor.name}</h3>
        <p className="text-[11px] text-subtext mt-0.5">{doctor.specialty}</p>
        <p className="text-[13px] font-bold text-price-blue mt-1">${doctor.price}/h</p>
        <div className="absolute top-3 right-3">
          {doctor.isFavorite || selected ? (
            <Heart size={16} className="text-liked-red fill-liked-red" />
          ) : (
            <Heart size={16} className="text-gray-300" />
          )}
        </div>
      </div>
    </motion.div>
  );
}

interface StatBoxProps {
  icon: string;
  value: string;
  label: string;
  iconBg: string;
}

function StatBox({ icon, value, label, iconBg }: StatBoxProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm mb-1 ${iconBg}`}>
        {icon}
      </div>
      <span className="text-[14px] font-bold text-header-title">{value}</span>
      <span className="text-[10px] text-subtext uppercase tracking-wider">{label}</span>
    </div>
  );
}
