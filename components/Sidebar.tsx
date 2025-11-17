
import React from 'react';
import { type User, type Page } from '../types';
import { DashboardIcon, ChartBarIcon, TrophyIcon, UserCircleIcon, LogoutIcon } from './Icons';

interface SidebarProps {
    currentPage: Page;
    setPage: (page: Page) => void;
    onLogout: () => void;
    user: User;
}

const NavItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        aria-label={label}
        className={`w-full flex items-center justify-center md:justify-start md:space-x-3 px-2 md:px-4 py-3 rounded-lg font-semibold transition-all duration-200 active:scale-[0.98] ${
            isActive
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'text-slate-500 hover:bg-slate-200 hover:text-slate-800'
        }`}
    >
        {icon}
        <span className="hidden md:inline">{label}</span>
    </button>
);

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setPage, onLogout, user }) => {
    const userInitial = user.fullName ? user.fullName.charAt(0).toUpperCase() : '?';

    return (
        <aside className="w-24 md:w-64 bg-white border-r border-slate-200 flex-shrink-0 flex flex-col p-4 h-screen sticky top-0">
            <div className="flex items-center justify-center md:justify-start mb-10 md:px-2">
                <div className="flex items-center gap-2">
                    <div className="bg-indigo-600 p-2 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                    </div>
                    <h1 className="hidden md:block text-xl font-bold text-slate-800">
                        Test<span className="text-indigo-600">Konstruktor</span>
                    </h1>
                </div>
            </div>
            
            <nav className="flex-grow space-y-2">
                <NavItem 
                    icon={<DashboardIcon className="w-5 h-5"/>} 
                    label="Boshqaruv paneli"
                    isActive={currentPage === 'dashboard'}
                    onClick={() => setPage('dashboard')}
                />
                <NavItem 
                    icon={<ChartBarIcon className="w-5 h-5"/>} 
                    label="Natijalar"
                    isActive={currentPage === 'results'}
                    onClick={() => setPage('results')}
                />
                <NavItem 
                    icon={<TrophyIcon className="w-5 h-5"/>} 
                    label="Reyting"
                    isActive={currentPage === 'leaderboard'}
                    onClick={() => setPage('leaderboard')}
                />
                <NavItem 
                    icon={<UserCircleIcon className="w-5 h-5"/>} 
                    label="Profil"
                    isActive={currentPage === 'profile'}
                    onClick={() => setPage('profile')}
                />
            </nav>

            <div className="mt-auto">
                <div className="p-1 md:p-3 bg-slate-100 rounded-lg mb-2 flex justify-center md:block">
                     <div className="hidden md:block">
                        <p className="font-bold text-sm text-slate-800 truncate">{user.fullName}</p>
                        <p className="text-xs text-slate-500 truncate">{user.login}</p>
                    </div>
                    <div className="md:hidden flex items-center justify-center h-12 w-12 bg-indigo-200 rounded-full text-indigo-700 font-bold text-lg">
                        {userInitial}
                    </div>
                </div>
                <button
                    onClick={onLogout}
                    className="w-full flex items-center justify-center md:justify-start md:space-x-3 px-4 py-3 rounded-lg font-semibold text-slate-500 hover:bg-red-100 hover:text-red-600 transition-all duration-200 active:scale-[0.98]"
                >
                    <LogoutIcon className="w-5 h-5" />
                    <span className="hidden md:inline">Chiqish</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;