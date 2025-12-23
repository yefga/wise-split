import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@store';
import { Ghost, Home as HomeIcon, Map } from 'lucide-react';

export default function NotFound() {
    const { isDark } = useAppStore();
    const navigate = useNavigate();

    return (
        <div className={`relative z-10 min-h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden`}>
            {/* Decorative background elements */}
            <div className={`absolute top-1/4 left-1/4 w-64 h-64 rounded-full filter blur-3xl opacity-20 animate-pulse ${isDark ? 'bg-purple-600' : 'bg-purple-400'}`} />
            <div className={`absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full filter blur-3xl opacity-20 animate-pulse delay-700 ${isDark ? 'bg-indigo-600' : 'bg-indigo-400'}`} />

            <div className="relative mb-10 group">
                <div className={`absolute inset-0 rounded-full blur-2xl opacity-20 scale-150 transition-all duration-500 group-hover:opacity-40 ${isDark ? 'bg-indigo-500' : 'bg-indigo-400'}`}></div>
                <div className="relative transform hover:-translate-y-2 transition-transform duration-300">
                    <div className={`p-6 rounded-3xl backdrop-blur-sm border ${isDark ? 'bg-slate-900/30 border-slate-700/50' : 'bg-white/30 border-slate-200/50'} shadow-xl`}>
                        <Ghost size={80} className={`animate-bounce ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} strokeWidth={1.5} />
                    </div>

                    {/* Floating elements */}
                    <Map size={30} className={`absolute -top-4 -right-4 animate-bounce delay-100 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} strokeWidth={2} />
                    <div className={`absolute -bottom-2 -left-2 w-4 h-4 rounded-full ${isDark ? 'bg-pink-500' : 'bg-pink-400'} animate-ping opacity-75`}></div>
                </div>
            </div>

            <h1 className="text-8xl md:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mb-2 tracking-tighter">
                404
            </h1>

            <h2 className={`text-2xl md:text-3xl font-bold mb-4 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                Lost in Space?
            </h2>

            <p className={`max-w-md mx-auto mb-10 text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'} leading-relaxed`}>
                The page you are looking for has drifted away or never existed in this universe.
            </p>

            <button
                onClick={() => navigate('/')}
                className={`
          group relative px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]
          ${isDark
                        ? 'bg-slate-800 text-white hover:bg-slate-700'
                        : 'bg-white text-slate-900 hover:bg-slate-50'}
           shadow-xl hover:shadow-2xl border ${isDark ? 'border-slate-700' : 'border-slate-200'}
        `}
            >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <div className="flex items-center gap-3 relative z-10">
                    <HomeIcon size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span>Return to Dashboard</span>
                </div>
            </button>

            <div className={`absolute bottom-8 text-xs font-medium tracking-widest uppercase opacity-40 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                Error Code: NOT_FOUND
            </div>
        </div>
    );
}
