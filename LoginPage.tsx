import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { type User } from './types';

interface LoginPageProps {
    onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!fullName || !phone || !login || !password) {
            setError('Iltimos, barcha maydonlarni to\'ldiring.');
            return;
        }
        setError('');
        // In a real app, this would be an API call.
        // Here, we'll just create a user object and pass it up.
        onLogin({
            id: uuidv4(),
            fullName,
            phone,
            login,
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center bg-indigo-600 p-3 rounded-xl mb-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        Test<span className="text-indigo-600">Konstruktor</span>
                    </h1>
                    <p className="text-slate-500 mt-1">O'qituvchilar uchun zamonaviy platforma</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                    <h2 className="text-2xl font-bold text-slate-700 mb-6 text-center">Tizimga kirish</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1" htmlFor="fullName">Ism Familiya</label>
                            <input type="text" id="fullName" value={fullName} onChange={e => setFullName(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="John Doe" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1" htmlFor="phone">Telefon raqam</label>
                            <input type="tel" id="phone" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="+998 90 123 45 67" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1" htmlFor="login">Login (email)</label>
                            <input type="email" id="login" value={login} onChange={e => setLogin(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="siz@example.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1" htmlFor="password">Parol</label>
                            <input type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="••••••••" />
                        </div>
                        {error && <p className="text-red-500 text-sm">{error}</p>}
                        <button type="submit" className="w-full mt-4 bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition-all duration-200 active:scale-[0.98] shadow-md">
                            Kirish / Ro'yxatdan o'tish
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
