
import React from 'react';
import { LogoIcon } from '../ui/Icons';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-100 border-t border-slate-200">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="flex flex-col gap-4">
                       <div className="flex items-center gap-2 text-xl font-bold text-slate-800">
                            <LogoIcon className="h-7 w-7 text-blue-600" />
                            <span>Atom.ai</span>
                        </div>
                        <p className="text-slate-500 text-sm">Inteligentna analiza dokumentów prawnych.</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-800 mb-4">Produkt</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-slate-500 hover:text-blue-600">Jak to działa</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-blue-600">Cennik</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-blue-600">Funkcje</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-800 mb-4">Firma</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-slate-500 hover:text-blue-600">O nas</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-blue-600">Kontakt</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-800 mb-4">Prawo</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-slate-500 hover:text-blue-600">Regulamin</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-blue-600">Polityka Prywatności</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-slate-200 pt-8 text-center text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} Atom.ai. Wszelkie prawa zastrzeżone.</p>
                </div>
            </div>
        </footer>
    );
};
