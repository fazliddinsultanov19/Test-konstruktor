import React, { useState, useEffect } from 'react';
import { CopyIcon, CheckIcon, LinkIcon } from './Icons';

interface ShareModalProps {
    testTitle: string;
    questionCount: number;
    onClose: () => void;
}

const ShareModal: React.FC<ShareModalProps> = ({ testTitle, questionCount, onClose }) => {
    const [testUrl, setTestUrl] = useState('');
    const [testCode, setTestCode] = useState('');
    const [isCopiedUrl, setIsCopiedUrl] = useState(false);
    const [isCopiedCode, setIsCopiedCode] = useState(false);

    useEffect(() => {
        // Generate a pseudo-random URL and code for demonstration
        const randomId = Math.random().toString(36).substring(2, 10);
        setTestUrl(`https://testkonstruktor.uz/test/${randomId}`);
        setTestCode(randomId.substring(0, 6).toUpperCase());
    }, []);

    const copyToClipboard = (text: string, type: 'url' | 'code') => {
        navigator.clipboard.writeText(text);
        if (type === 'url') {
            setIsCopiedUrl(true);
            setTimeout(() => setIsCopiedUrl(false), 2000);
        } else {
            setIsCopiedCode(true);
            setTimeout(() => setIsCopiedCode(false), 2000);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-lg transform transition-all" onClick={(e) => e.stopPropagation()}>
                <div className="text-center">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                       <LinkIcon className="h-6 w-6 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold mt-4 text-slate-800">Test Tayyor!</h2>
                    <p className="text-slate-500 mt-2">Ushbu havolani o'quvchilaringiz bilan ulashing.</p>
                </div>
                
                <div className="mt-6 bg-slate-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-slate-700">{testTitle}</h3>
                    <p className="text-sm text-slate-500">{questionCount} ta savol</p>
                </div>

                <div className="mt-4 space-y-4">
                    <div>
                        <label className="text-sm font-medium text-slate-600 block mb-1">Test havolasi</label>
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                readOnly
                                value={testUrl}
                                className="w-full bg-slate-100 border border-slate-200 rounded-lg px-3 py-2 text-slate-700 focus:outline-none"
                            />
                            <button
                                onClick={() => copyToClipboard(testUrl, 'url')}
                                className="p-2 bg-slate-200 text-slate-600 hover:bg-slate-300 rounded-lg transition-colors active:scale-95"
                            >
                                {isCopiedUrl ? <CheckIcon /> : <CopyIcon />}
                            </button>
                        </div>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-slate-600 block mb-1">Kirish kodi</label>
                        <div className="flex items-center gap-2">
                             <input
                                type="text"
                                readOnly
                                value={testCode}
                                className="w-full tracking-widest font-mono bg-slate-100 border border-slate-200 rounded-lg px-3 py-2 text-slate-700 focus:outline-none"
                            />
                             <button
                                onClick={() => copyToClipboard(testCode, 'code')}
                                className="p-2 bg-slate-200 text-slate-600 hover:bg-slate-300 rounded-lg transition-colors active:scale-95"
                            >
                                {isCopiedCode ? <CheckIcon /> : <CopyIcon />}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <button
                        onClick={onClose}
                        className="w-full py-3 px-4 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 font-semibold transition-transform duration-150 active:scale-[0.98]"
                    >
                        Yopish
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ShareModal;
