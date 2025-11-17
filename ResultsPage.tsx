import React from 'react';
import Header from './components/Header';
import { type TestResult } from './types';

interface ResultsPageProps {
    results: TestResult[];
}

const ResultsPage: React.FC<ResultsPageProps> = ({ results }) => {

    const getScoreBadgeClass = (score: number) => {
        if (score >= 90) return 'bg-green-100 text-green-700';
        if (score >= 70) return 'bg-yellow-100 text-yellow-700';
        return 'bg-red-100 text-red-700';
    };

    const getInitials = (name: string): string => {
        if (!name) return '?';
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    const nameToColor = (name: string): string => {
        const colors = [
            'bg-red-100 text-red-700',
            'bg-yellow-100 text-yellow-700',
            'bg-green-100 text-green-700',
            'bg-blue-100 text-blue-700',
            'bg-indigo-100 text-indigo-700',
            'bg-purple-100 text-purple-700',
            'bg-pink-100 text-pink-700',
            'bg-teal-100 text-teal-700',
            'bg-orange-100 text-orange-700',
        ];
        if (!name) return colors[0];
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        const index = Math.abs(hash % colors.length);
        return colors[index];
    };

    const sortedResults = [...results].sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime());

    return (
        <>
            <Header title="Natijalar" subtitle="O'quvchilarning test natijalarini kuzatib boring." />
            
            <div className="bg-white p-4 md:p-6 rounded-xl shadow-md border border-slate-200">
                <h3 className="text-lg font-semibold mb-4">"O'zbekiston Tarixi" testi natijalari</h3>

                {/* Table for medium screens and up */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b-2 border-slate-200 text-sm text-slate-500">
                            <tr>
                                <th className="p-3 font-normal">O'quvchi</th>
                                <th className="p-3 text-center font-normal">Natija (%)</th>
                                <th className="p-3 text-center font-normal">To'g'ri javoblar</th>
                                <th className="p-3 font-normal">Topshirilgan vaqt</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedResults.map(result => (
                                <tr key={result.id} className="border-b border-slate-100 hover:bg-slate-50">
                                    <td className="p-3">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs ${nameToColor(result.studentName)}`}>
                                                {getInitials(result.studentName)}
                                            </div>
                                            <span className="font-medium">{result.studentName}</span>
                                        </div>
                                    </td>
                                    <td className="p-3 text-center">
                                        <span className={`font-semibold px-2 py-1 rounded-full text-sm ${getScoreBadgeClass(result.score)}`}>
                                            {result.score}%
                                        </span>
                                    </td>
                                    <td className="p-3 text-center text-slate-600">
                                        {result.correctAnswers} / {result.totalQuestions}
                                    </td>
                                    <td className="p-3 text-slate-500 text-sm">
                                        {result.submittedAt.toLocaleString('uz-UZ')}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Cards for small screens */}
                <div className="block md:hidden space-y-3">
                    {sortedResults.map(result => (
                        <div key={result.id} className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                            <div className="flex justify-between items-center gap-4">
                               <div className="flex items-center gap-3 overflow-hidden">
                                    <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-sm ${nameToColor(result.studentName)}`}>
                                        {getInitials(result.studentName)}
                                    </div>
                                    <div className="truncate">
                                        <p className="font-bold text-slate-800 truncate">{result.studentName}</p>
                                        <p className="text-sm text-slate-500">
                                            {result.submittedAt.toLocaleString('uz-UZ', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                               </div>
                                <span className={`font-semibold px-2.5 py-1 rounded-full text-sm whitespace-nowrap ${getScoreBadgeClass(result.score)}`}>
                                    {result.score}%
                                </span>
                            </div>
                            <div className="mt-3 pt-3 border-t border-slate-200">
                                <p className="text-sm text-slate-600">
                                    To'g'ri javoblar: <span className="font-semibold text-slate-800">{result.correctAnswers} / {result.totalQuestions}</span>
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </>
    );
};

export default ResultsPage;