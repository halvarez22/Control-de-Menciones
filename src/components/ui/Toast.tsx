
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
    message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
    if (!message) return null;

    return (
        <div className="fixed bottom-6 right-6 z-[100] animate-in slide-in-from-bottom-5 fade-in duration-300">
            <div className="bg-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-500/50">
                <CheckCircle2 size={24} />
                <span className="font-bold tracking-tight">{message}</span>
            </div>
        </div>
    );
};
