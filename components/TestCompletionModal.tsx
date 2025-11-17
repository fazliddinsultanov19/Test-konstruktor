
import React from 'react';
import { type TestResult } from '../types';
import { TrophyIcon } from './Icons';

interface TestCompletionModalProps {
    result: TestResult;
    onClose: () => void;
    onViewResults: () => void;
}

const ResultCircle: React.FC<{ score: number }> = ({ score }) => {
    const sqSize = 120;
    const strokeWidth = 10;
    const radius = (sqSize - strokeWidth) / 2;
    const viewBox = `0 0 ${sqSize} ${sqSize}`;
    const dashArray = radius * Math.PI * 2;
    const dashOffset = dashArray - (dashArray * (score || 0)) / 100;

    const scoreColorClass = score >= 90 ? 'text-green-500' : score >= 70 ? 'text-yellow-500' : 'text-red-500';
    const trackColorClass = score >= 90 ? 'stroke-green-100' : score >= 70 ? 'stroke-yellow-100' : 'stroke-red-100';
    const progressColorClass = score >= 90 ? 'stroke-green-500' : score >= 70 ? 'stroke-yellow-500' : 'stroke-red-500';

    return (
        <div className="relative flex items-center justify-center" style={{ width: sqSize, height: sqSize }}>
            <svg width={sqSize} height={sqSize} viewBox={viewBox}>
                <circle
                    className={trackColorClass}
                    cx={sqSize / 2}
                    cy={sqSize / 2}
                    r={radius}
                    strokeWidth={`${strokeWidth}px`}
                    fill="none"
                />
                <circle
                    className={`transition-all duration-1000 ease-in-out ${progressColorClass}`}
                    cx={sqSize / 2}
                    cy={sqSize / 2}
                    r={radius}
                    strokeWidth={`${strokeWidth}px`}
                    transform={`rotate(-90 ${sqSize / 2} ${sqSize / 2})`}
                    style={{
                        strokeDasharray: dashArray,
                        strokeDashoffset: dashOffset,
                        strokeLinecap: 'round',
                    }}
                    fill="none"
                />
            </svg>
            <div className={`absolute text-3xl font-bold ${scoreColorClass}`}>
                {score || 0}<span className="text-xl">%</span>
            </div>
        </div>
    );
};


const TestCompletionModal: React.FC<TestCompletionModalProps> = ({ result, onClose, onViewResults }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md transform transition-all" onClick={(e) => e.stopPropagation()}>
                <div className="text-center">
                    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                       <TrophyIcon className="h-10 w-10 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-800">Tabriklaymiz!</h2>
                    <p className="text-slate-500 mt-2">"{result.studentName}" testi muvaffaqiyatli yakunladi.</p>
                </div>
                
                <div className="my-8 flex flex-col items-center justify-center">
                    <ResultCircle score={result.score} />
                    <p className="mt-4 text-xl font-semibold text-slate-700">
                        {result.correctAnswers} / {result.totalQuestions}
                    </p>
                    <p className="text-slate-500">To'g'ri javoblar</p>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row-reverse gap-4">
                     <button
                        onClick={onViewResults}
                        className="w-full py-3 px-4 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 font-semibold transition-transform duration-150 active:scale-[0.98]"
                    >
                        Barcha Natijalarni ko'rish
                    </button>
                    <button
                        onClick={onClose}
                        className="w-full py-3 px-4 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold transition-transform duration-150 active:scale-[0.98]"
                    >
                        Yopish
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TestCompletionModal;
