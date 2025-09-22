
import React from 'react';
import { MicIcon } from '../ui/Icons';

interface Step2ContextProps {
    context: string;
    setContext: React.Dispatch<React.SetStateAction<string>>;
    onBack: () => void;
    onNext: () => void;
}

const Step2Context: React.FC<Step2ContextProps> = ({ context, setContext, onBack, onNext }) => {
    return (
        <div className="flex flex-col items-center">
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">Opisz swoją sytuację</h2>
            <p className="text-slate-500 mb-6 text-center max-w-lg">Opisz krótko, czego dotyczy sprawa i jakie są Twoje oczekiwania. Im więcej szczegółów, tym trafniejsza będzie nasza analiza.</p>
            
            <div className="w-full">
                <textarea
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    rows={8}
                    className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="Np. 'Nie zgadzam się z tym pismem, ponieważ...', 'Otrzymałem to wezwanie i nie wiem, co robić dalej...', 'Chciałbym się odwołać od tej decyzji.'"
                />
            </div>

            <div className="w-full flex justify-center items-center my-4">
                 <div className="flex-grow border-t border-slate-200"></div>
                 <span className="flex-shrink mx-4 text-slate-500 text-sm">LUB</span>
                 <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <button className="w-full flex items-center justify-center gap-3 bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-lg font-semibold transition-colors">
                <MicIcon className="w-5 h-5"/>
                <span>Nagraj opis głosowy (do 2 minut)</span>
            </button>
            <p className="text-xs text-slate-400 mt-2">Funkcja nagrywania głosu będzie dostępna wkrótce.</p>

            <div className="flex gap-4 mt-8">
                <button
                    onClick={onBack}
                    className="bg-slate-200 text-slate-700 px-8 py-3 rounded-lg font-semibold hover:bg-slate-300 transition-all"
                >
                    Wróć
                </button>
                <button
                    onClick={onNext}
                    disabled={!context}
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
                >
                    Dalej
                </button>
            </div>
        </div>
    );
};

export default Step2Context;
