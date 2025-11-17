import React from 'react';
import { type Question } from '../types';
import { PlusIcon, TrashIcon, CheckCircleIcon } from './Icons';

interface QuestionCardProps {
    question: Question;
    index: number;
    updateQuestionText: (id: string, text: string) => void;
    deleteQuestion: (id: string) => void;
    addOption: (questionId: string) => void;
    updateOptionText: (questionId: string, optionId: string, text: string) => void;
    deleteOption: (questionId: string, optionId: string) => void;
    setCorrectOption: (questionId: string, optionId: string) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
    question,
    index,
    updateQuestionText,
    deleteQuestion,
    addOption,
    updateOptionText,
    deleteOption,
    setCorrectOption,
}) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 transition-shadow hover:shadow-lg">
            <div className="flex justify-between items-start mb-4">
                <div className="flex-grow">
                     <label className="text-sm font-semibold text-indigo-600 mb-2 block">Savol #{index + 1}</label>
                     <textarea
                        value={question.text}
                        onChange={(e) => updateQuestionText(question.id, e.target.value)}
                        placeholder="Savol matnini shu yerga yozing..."
                        className="w-full text-lg font-semibold text-slate-800 bg-slate-50 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
                        rows={2}
                    />
                </div>
                <button
                    onClick={() => deleteQuestion(question.id)}
                    className="ml-4 text-slate-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50 active:scale-95"
                    aria-label={`Savol ${index + 1} ni o'chirish`}
                >
                    <TrashIcon />
                </button>
            </div>
            
            <div className="space-y-3">
                {question.options.map((option, optionIndex) => (
                    <div key={option.id} className="flex items-center gap-3 group">
                        <button
                            onClick={() => setCorrectOption(question.id, option.id)}
                            className={`p-1 rounded-full transition-all duration-150 active:scale-95 ${question.correctOptionId === option.id ? 'text-green-500' : 'text-slate-300 group-hover:text-green-400'}`}
                            aria-label={`Variant ${optionIndex + 1} ni to'g'ri javob sifatida belgilash`}
                        >
                            <CheckCircleIcon isSolid={question.correctOptionId === option.id} />
                        </button>
                        <div className="flex-grow relative">
                             <span className="absolute -left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold select-none">{String.fromCharCode(65 + optionIndex)})</span>
                             <input
                                type="text"
                                value={option.text}
                                onChange={(e) => updateOptionText(question.id, option.id, e.target.value)}
                                placeholder={`Variant ${optionIndex + 1}`}
                                className="w-full bg-transparent border-b-2 border-slate-200 focus:border-indigo-500 focus:outline-none py-2 pl-3"
                            />
                        </div>
                        <button
                            onClick={() => deleteOption(question.id, option.id)}
                            className="text-slate-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 active:scale-95"
                             aria-label={`Variant ${optionIndex + 1} ni o'chirish`}
                        >
                           <TrashIcon className="w-5 h-5" />
                        </button>
                    </div>
                ))}
            </div>

            {question.options.length < 5 && (
                 <button
                    onClick={() => addOption(question.id)}
                    className="mt-4 flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors active:scale-95"
                >
                    <PlusIcon className="w-5 h-5" />
                    <span>Variant qo'shish</span>
                </button>
            )}
        </div>
    );
};

export default React.memo(QuestionCard);
