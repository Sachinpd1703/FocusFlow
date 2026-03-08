'use client'
import SectionTitle from "../components/SectionTitle";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { featuresData } from "../data/features";
import type { IFeature } from "../types";

const scheduleData = [
    {
        subject: "Data Structure – Arrays",
        time: "9:00 AM – 11:00 AM",
        bgColor: "bg-blue-100",
        textColor: "text-blue-900",
        borderColor: "border-l-blue-600"
    },
    {
        subject: "Physics – Mechanics",
        time: "2:00 PM – 4:00 PM",
        bgColor: "bg-purple-100",
        textColor: "text-purple-900",
        borderColor: "border-l-purple-600"
    },
    {
        subject: "Chemistry – Organic",
        time: "6:00 PM – 7:30 PM",
        bgColor: "bg-green-100",
        textColor: "text-green-900",
        borderColor: "border-l-green-600"
    }
];

export default function FeaturesSection() {
    return (
        <div id="features" className="px-4 md:px-16 lg:px-24 xl:px-32">
            <SectionTitle text1="Features" text2="What you get" text3="Everything you need to ace your exam. Smart tool for students , by students." />
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-4 mt-16 px-6">
                {featuresData.map((feature: IFeature, index: number) => (
                    <motion.div key={index} className={`${index === 1 ? 'p-px rounded-[13px] bg-linear-to-br from-purple-600 to-slate-800' : ''}`}
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <div className={`p-6 rounded-xl space-y-4 border max-w-80 w-full ${
                            index === 0 
                                ? 'border-slate-800/50 bg-gradient-to-br from-slate-900 to-slate-950' 
                                : 'border-slate-800 bg-slate-950'
                        }`}>
                            {feature.icon}
                            <h3 className="text-base font-medium text-white">
                                {feature.title}
                            </h3>
                            <p className="text-slate-400 line-clamp-2 pb-4">
                                {feature.description}
                            </p>
                            
                            {index === 0 && (
                                <div className="space-y-3 pt-2">
                                    <div className="flex gap-4 text-xs text-slate-400 font-medium mb-2">
                                        <span>Mon</span>
                                        <span>Tue</span>
                                        <span>Wed</span>
                                    </div>
                                    {scheduleData.map((schedule, idx) => (
                                        <motion.div 
                                            key={idx} 
                                            className={`rounded-lg border-l-4 p-3 ${schedule.bgColor} ${schedule.textColor} ${schedule.borderColor}`}
                                            initial={{ x: -20, opacity: 0 }}
                                            whileInView={{ x: 0, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ 
                                                delay: 0.3 + idx * 0.1, 
                                                type: "spring", 
                                                stiffness: 300, 
                                                damping: 20 
                                            }}
                                            whileHover={{ 
                                                x: 5, 
                                                scale: 1.02,
                                                transition: { duration: 0.2 }
                                            }}
                                        >
                                            <h4 className="text-sm font-semibold">{schedule.subject}</h4>
                                            <p className="text-xs font-medium mt-1">{schedule.time}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                            
                            {index === 1 && (
                                <div className="space-y-6 pt-4">
                                    <motion.div 
                                        className="flex items-center justify-center"
                                        initial={{ scale: 0, opacity: 0 }}
                                        whileInView={{ scale: 1, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ 
                                            delay: 0.3, 
                                            type: "spring", 
                                            stiffness: 200, 
                                            damping: 15 
                                        }}
                                    >
                                        <div className="relative w-32 h-32">
                                            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                                                <circle cx="60" cy="60" r="54" fill="none" stroke="#1e293b" strokeWidth="8" />
                                                <motion.circle 
                                                    cx="60" 
                                                    cy="60" 
                                                    r="54" 
                                                    fill="none" 
                                                    stroke="url(#timerGradient)" 
                                                    strokeWidth="8" 
                                                    strokeDasharray="339.292" 
                                                    strokeLinecap="round"
                                                    initial={{ strokeDashoffset: 339.292 }}
                                                    whileInView={{ strokeDashoffset: 85 }}
                                                    viewport={{ once: true }}
                                                    transition={{ 
                                                        delay: 0.5, 
                                                        duration: 1.2, 
                                                        ease: "easeOut" 
                                                    }}
                                                />
                                                <defs>
                                                    <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                        <stop offset="0%" stopColor="#a855f7" />
                                                        <stop offset="100%" stopColor="#ec4899" />
                                                    </linearGradient>
                                                </defs>
                                            </svg>
                                            <motion.div 
                                                className="absolute inset-0 flex items-center justify-center"
                                                initial={{ opacity: 0 }}
                                                whileInView={{ opacity: 1 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.8 }}
                                            >
                                                <span className="text-2xl font-bold text-white">25:00</span>
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                    <motion.div 
                                        className="flex items-center justify-between bg-slate-900/50 rounded-lg p-3 border border-slate-800"
                                        initial={{ y: 20, opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                                        whileHover={{ scale: 1.02 }}
                                    >
                                        <span className="text-sm font-medium text-slate-300">Block Distractions</span>
                                        <div className="relative inline-block w-11 h-6">
                                            <div className="w-11 h-6 bg-purple-600 rounded-full shadow-inner"></div>
                                            <div className="absolute top-0.5 right-0.5 w-5 h-5 bg-white rounded-full shadow transform transition-transform"></div>
                                        </div>
                                    </motion.div>
                                </div>
                            )}
                            
                            {index === 2 && (
                                <div className="space-y-4 pt-4">
                                    <motion.div 
                                        className="bg-gradient-to-br from-purple-200/10 via-purple-300/20 to-purple-400/30 rounded-xl p-4 h-32 relative overflow-hidden"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                                    >
                                        <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                                            <motion.path 
                                                d="M 0,80 Q 50,60 100,50 T 200,40 T 300,20" 
                                                fill="none" 
                                                stroke="url(#chartGradient)" 
                                                strokeWidth="3" 
                                                strokeLinecap="round"
                                                initial={{ pathLength: 0 }}
                                                whileInView={{ pathLength: 1 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.5, duration: 1.5, ease: "easeInOut" }}
                                            />
                                            <motion.path 
                                                d="M 0,80 Q 50,60 100,50 T 200,40 T 300,20 L 300,100 L 0,100 Z" 
                                                fill="url(#chartFill)" 
                                                opacity="0.3"
                                                initial={{ opacity: 0 }}
                                                whileInView={{ opacity: 0.3 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 1, duration: 0.8 }}
                                            />
                                            <defs>
                                                <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                    <stop offset="0%" stopColor="#a855f7" />
                                                    <stop offset="100%" stopColor="#d946ef" />
                                                </linearGradient>
                                                <linearGradient id="chartFill" x1="0%" y1="0%" x2="100%" y2="0%">
                                                    <stop offset="0%" stopColor="#a855f7" />
                                                    <stop offset="100%" stopColor="#d946ef" />
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                    </motion.div>
                                    <div className="grid grid-cols-3 gap-3">
                                        <motion.div
                                            initial={{ y: 20, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                                            whileHover={{ y: -3, transition: { duration: 0.2 } }}
                                        >
                                            <div className="text-xl font-bold text-white">24.5h</div>
                                            <div className="text-xs text-slate-400">This Week</div>
                                        </motion.div>
                                        <motion.div
                                            initial={{ y: 20, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                                            whileHover={{ y: -3, transition: { duration: 0.2 } }}
                                        >
                                            <div className="text-xl font-bold text-green-500">+18%</div>
                                            <div className="text-xs text-slate-400">vs Last Week</div>
                                        </motion.div>
                                        <motion.div
                                            initial={{ y: 20, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                                            whileHover={{ y: -3, transition: { duration: 0.2 } }}
                                        >
                                            <div className="text-xl font-bold text-purple-500">94%</div>
                                            <div className="text-xs text-slate-400">Goal Progress</div>
                                        </motion.div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
            <div className="mt-40 relative mx-auto max-w-6xl">
                <motion.h2 
                    className="text-4xl md:text-5xl font-bold text-center mb-20"
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    From Chaos to Clarity in 3 Steps.
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-4">
                    <motion.div 
                        className="flex flex-col items-center text-center"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                    >
                        <div className="relative">
                            <motion.div 
                                className="w-28 h-28 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center mb-4"
                                initial={{ scale: 0, rotate: -180 }}
                                whileInView={{ scale: 1, rotate: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                            >
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect x="3" y="6" width="18" height="12" rx="2" stroke="white" strokeWidth="2"/>
                                    <path d="M7 10h2M11 10h2M15 10h2M7 14h2M11 14h2M15 14h2" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                                </svg>
                            </motion.div>
                            <motion.div 
                                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center border-2 border-slate-700"
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
                            >
                                <span className="text-2xl font-bold text-purple-400">1</span>
                            </motion.div>
                        </div>
                        <h3 className="text-2xl font-bold text-white mt-8 mb-4">Dump Your Tasks</h3>
                        <p className="text-slate-400 text-base leading-relaxed">Just type your syllabus or to-do list in natural language.</p>
                    </motion.div>

                    <motion.div 
                        className="flex flex-col items-center text-center relative"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                    >
                        <div className="absolute top-14 -left-8 text-purple-500 text-4xl hidden md:block">›</div>
                        <div className="relative">
                            <motion.div 
                                className="w-28 h-28 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center mb-4"
                                initial={{ scale: 0, rotate: -180 }}
                                whileInView={{ scale: 1, rotate: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                            >
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 3C7.5817 3 4 6.58172 4 11C4 13.3879 5.05279 15.5344 6.70711 17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                                    <path d="M12 3C16.4183 3 20 6.58172 20 11C20 13.3879 18.9472 15.5344 17.2929 17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                                    <circle cx="9" cy="10" r="1.5" fill="white"/>
                                    <circle cx="15" cy="10" r="1.5" fill="white"/>
                                    <path d="M9 14C9.5 15 10.5 16 12 16C13.5 16 14.5 15 15 14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                                    <path d="M12 17V21M9 21H15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                                </svg>
                            </motion.div>
                            <motion.div 
                                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center border-2 border-slate-700"
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
                            >
                                <span className="text-2xl font-bold text-purple-400">2</span>
                            </motion.div>
                        </div>
                        <h3 className="text-2xl font-bold text-white mt-8 mb-4">AI Processing</h3>
                        <p className="text-slate-400 text-base leading-relaxed">Our engine analyzes deadlines, difficulty, and your energy levels.</p>
                        <div className="absolute top-14 -right-8 text-purple-500 text-4xl hidden md:block">›</div>
                    </motion.div>

                    <motion.div 
                        className="flex flex-col items-center text-center"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                    >
                        <div className="relative">
                            <motion.div 
                                className="w-28 h-28 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center mb-4"
                                initial={{ scale: 0, rotate: -180 }}
                                whileInView={{ scale: 1, rotate: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4, type: "spring", stiffness: 200, damping: 15 }}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                            >
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect x="4" y="4" width="16" height="16" rx="2" stroke="white" strokeWidth="2"/>
                                    <path d="M4 9h16M9 4v16" stroke="white" strokeWidth="2"/>
                                    <path d="M14 13l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </motion.div>
                            <motion.div 
                                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center border-2 border-slate-700"
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.6, type: "spring", stiffness: 300 }}
                            >
                                <span className="text-2xl font-bold text-purple-400">3</span>
                            </motion.div>
                        </div>
                        <h3 className="text-2xl font-bold text-white mt-8 mb-4">Get Your Flow</h3>
                        <p className="text-slate-400 text-base leading-relaxed">Receive a perfectly balanced study schedule instantly.</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}