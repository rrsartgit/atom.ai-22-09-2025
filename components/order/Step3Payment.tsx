
import React, { useState } from 'react';
import type { AnalysisPackage } from '../../types';
import { CheckCircleIcon } from '../ui/Icons';

interface Step3PaymentProps {
    selectedPackage: AnalysisPackage | null;
    setSelectedPackage: React.Dispatch<React.SetStateAction<AnalysisPackage | null>>;
    onBack: () => void;
    onComplete: () => void;
}

const packages: AnalysisPackage[] = [
    { id: 'std', name: 'Standard', price: '49 zł', deliveryTime: "do 24h", features: ['Analiza AI', 'Podsumowanie', 'Sugestie pism'] },
    { id: 'prio', name: 'Priorytet', price: '99 zł', deliveryTime: "do 3h", features: ['Wszystko ze Standard', 'Weryfikacja przez operatora', 'Rabat 10% na pisma'], recommended: true },
    { id: 'prem', name: 'Premium', price: '199 zł', deliveryTime: "do 1h", features: ['Wszystko z Priorytet', 'Konsultacja telefoniczna', 'Rabat 25% na pisma'] },
];

const Step3Payment: React.FC<Step3PaymentProps> = ({ selectedPackage, setSelectedPackage, onBack, onComplete }) => {
    const [agreements, setAgreements] = useState({ terms: false, privacy: false });

    const handleSelectPackage = (pkg: AnalysisPackage) => {
        setSelectedPackage(pkg);
    };

    const handleAgreementChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAgreements(prev => ({ ...prev, [e.target.name]: e.target.checked }));
    };
    
    const canComplete = selectedPackage && agreements.terms && agreements.privacy;

    return (
        <div className="flex flex-col items-center">
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">Wybierz opcję analizy</h2>
            <p className="text-slate-500 mb-6 text-center">Wybierz pakiet, który najlepiej odpowiada Twoim potrzebom.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-8">
                {packages.map(pkg => (
                    <button 
                        key={pkg.id} 
                        onClick={() => handleSelectPackage(pkg)}
                        className={`p-6 border-2 rounded-lg text-left transition-all relative ${selectedPackage?.id === pkg.id ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-slate-400'}`}
                    >
                         {pkg.recommended && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">POLECANY</div>}
                        <h3 className="text-xl font-bold text-slate-800">{pkg.name}</h3>
                        <p className="text-2xl font-extrabold text-slate-900 my-2">{pkg.price}</p>
                         <p className="text-sm text-slate-500 mb-4">Czas realizacji: {pkg.deliveryTime}</p>
                        <ul className="space-y-2 text-sm text-slate-600">
                            {pkg.features.map(feature => (
                                <li key={feature} className="flex items-start gap-2">
                                    <CheckCircleIcon className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </button>
                ))}
            </div>

            <div className="w-full bg-slate-50 p-6 rounded-lg border border-slate-200">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Metody płatności</h3>
                <div className="flex flex-wrap gap-4 items-center">
                    <img src="https://picsum.photos/id/10/80/50" alt="BLIK" className="h-8 grayscale opacity-70" />
                    <img src="https://picsum.photos/id/20/80/50" alt="Przelewy24" className="h-8 grayscale opacity-70" />
                    <img src="https://picsum.photos/id/30/80/50" alt="Visa" className="h-10 grayscale opacity-70" />
                    <img src="https://picsum.photos/id/40/80/50" alt="Mastercard" className="h-10 grayscale opacity-70" />
                </div>
                <div className="mt-6 space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" name="terms" checked={agreements.terms} onChange={handleAgreementChange} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                        <span className="text-sm text-slate-600">Akceptuję <a href="#" className="text-blue-600 hover:underline">regulamin</a> usługi.</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" name="privacy" checked={agreements.privacy} onChange={handleAgreementChange} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                        <span className="text-sm text-slate-600">Zapoznałem się z <a href="#" className="text-blue-600 hover:underline">polityką prywatności</a>.</span>
                    </label>
                </div>
            </div>

            <div className="flex gap-4 mt-8">
                <button
                    onClick={onBack}
                    className="bg-slate-200 text-slate-700 px-8 py-3 rounded-lg font-semibold hover:bg-slate-300 transition-all"
                >
                    Wróć
                </button>
                <button
                    onClick={onComplete}
                    disabled={!canComplete}
                    className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
                >
                   {selectedPackage ? `Zapłać ${selectedPackage.price} i zakończ` : 'Wybierz pakiet'}
                </button>
            </div>
        </div>
    );
};

export default Step3Payment;
