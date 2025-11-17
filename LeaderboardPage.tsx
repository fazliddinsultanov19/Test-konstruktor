
import React from 'react';
import Header from './components/Header';
import { type LeaderboardEntry } from './types';
import { TrophyIcon } from './components/Icons';

interface LeaderboardPageProps {
    leaderboardData: LeaderboardEntry[];
}

const LeaderboardPage: React.FC<LeaderboardPageProps> = ({ leaderboardData }) => {
    const getRankColor = (rank: number) => {
        if (rank === 1) return 'border-amber-400 bg-amber-50';
        if (rank === 2) return 'border-slate-400 bg-slate-50';
        if (rank === 3) return 'border-orange-400 bg-orange-50';
        return 'border-slate-200 bg-white';
    };

    const sortedLeaderboard = [...leaderboardData].sort((a, b) => {
        if (b.averageScore !== a.averageScore) {
            return b.averageScore - a.averageScore;
        }
        return b.testsCreated - a.testsCreated;
    }).map((entry, index) => ({ ...entry, rank: index + 1 }));

    return (
        <>
            <Header title="Umumiy Reyting" subtitle="Eng faol va samarali o'qituvchilar ro'yxati." />
            
            <div className="space-y-4">
                {sortedLeaderboard.map(entry => (
                    <div key={entry.teacherName} className={`p-4 rounded-xl shadow-sm border-2 transition-all flex items-center space-x-4 ${getRankColor(entry.rank)}`}>
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 font-bold text-xl">
                           {entry.rank === 1 ? <TrophyIcon className="text-amber-500 w-8 h-8"/> : entry.rank}
                        </div>
                        <div className="flex-grow">
                            <h3 className="font-bold text-lg text-slate-800">{entry.teacherName}</h3>
                            <p className="text-sm text-slate-500">Yaratilgan testlar: {entry.testsCreated}</p>
                        </div>
                        <div className="text-right">
                            <p className="font-semibold text-slate-700">O'rtacha ball</p>
                            <p className="text-2xl font-bold text-indigo-600">{entry.averageScore}%</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default LeaderboardPage;
