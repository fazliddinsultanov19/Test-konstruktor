import React, { useState } from 'react';
import Header from './components/Header';
import { type User } from './types';
import { UserCircleIcon } from './components/Icons';

interface ProfilePageProps {
    user: User;
    onUpdateUser: (user: User) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onUpdateUser }) => {
    const [fullName, setFullName] = useState(user.fullName);
    const [phone, setPhone] = useState(user.phone);
    const [login, setLogin] = useState(user.login);
    const [isSaved, setIsSaved] = useState(false);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdateUser({ ...user, fullName, phone, login });
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
    };

    return (
        <>
            <Header title="Shaxsiy Kabinet" subtitle="Shaxsiy ma'lumotlaringizni boshqaring." />
            
            <div className="bg-white p-8 rounded-xl shadow-md border border-slate-200">
                <div className="flex items-center space-x-4 mb-8">
                    <UserCircleIcon className="w-16 h-16 text-slate-400" />
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">{user.fullName}</h2>
                        <p className="text-slate-500">O'qituvchi</p>
                    </div>
                </div>
                
                <form onSubmit={handleSave} className="space-y-6">
                     <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1" htmlFor="fullName">Ism Familiya</label>
                        <input type="text" id="fullName" value={fullName} onChange={e => setFullName(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1" htmlFor="phone">Telefon raqam</label>
                        <input type="tel" id="phone" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1" htmlFor="login">Login (email)</label>
                        <input type="email" id="login" value={login} onChange={e => setLogin(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                    <div className="border-t border-slate-200 pt-6">
                        <button type="submit" className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all duration-200 active:scale-[0.98] shadow-md">
                           {isSaved ? "Saqlandi!" : "O'zgarishlarni saqlash"}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default ProfilePage;
