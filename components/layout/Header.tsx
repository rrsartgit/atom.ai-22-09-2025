
import React from 'react';
import type { Page } from '../../App';
import { LogoIcon } from '../ui/Icons';

interface HeaderProps {
    onNavigate: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-xl font-bold text-slate-800">
                        <LogoIcon className="h-7 w-7 text-blue-600" />
                        <span>Atom.ai</span>
                    </button>
                    <nav className="hidden md:flex items-center gap-6">
                        <button onClick={() => onNavigate('home')} className="text-slate-600 hover:text-blue-600 transition-colors">Jak to działa?</button>
                        <button onClick={() => onNavigate('home')} className="text-slate-600 hover:text-blue-600 transition-colors">Cennik</button>
                        <button onClick={() => onNavigate('dashboard')} className="text-slate-600 hover:text-blue-600 transition-colors">Moje sprawy</button>
                    </nav>
                    <div className="flex items-center gap-4">
                         <button onClick={() => onNavigate('dashboard')} className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Zaloguj się</button>
                         <button 
                            onClick={() => onNavigate('order')}
                            className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-700 transition-all shadow-sm hover:shadow-md text-sm"
                        >
                            Zamów analizę
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};
