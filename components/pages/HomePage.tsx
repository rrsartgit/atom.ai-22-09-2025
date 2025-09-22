
import React from 'react';
import type { Page } from '../../App';
// FIX: Import CheckCircleIcon to be used in the renderPackage function.
import { SparklesIcon, UploadCloudIcon, BookOpenIcon, CheckCircleIcon } from '../ui/Icons';

interface HomePageProps {
    onNavigate: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
    return (
        <div className="space-y-24">
            {/* Hero Section */}
            <section className="text-center pt-16 pb-20">
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
                    Zrozumiej i odpowiedz na każde pismo urzędowe.
                </h1>
                <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600">
                    Sztuczna inteligencja analizuje Twoje dokumenty, tłumaczy je na zrozumiały język i przygotowuje gotowe odpowiedzi. Szybko, prosto i bez wychodzenia z domu.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <button 
                        onClick={() => onNavigate('order')}
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        Rozpocznij analizę
                    </button>
                </div>
                 <p className="mt-4 text-sm text-slate-500">Pierwsza analiza już od 49 zł</p>
            </section>

            {/* How It Works Section */}
            <section>
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Jak to działa? To proste.</h2>
                    <p className="mt-4 max-w-xl mx-auto text-slate-600">W trzech krokach od problemu do rozwiązania.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-slate-200">
                        <div className="mx-auto bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center">
                            <UploadCloudIcon className="w-8 h-8" />
                        </div>
                        <h3 className="mt-6 font-bold text-xl text-slate-800">1. Wgraj dokument</h3>
                        <p className="mt-2 text-slate-600">Zrób zdjęcie lub prześlij plik PDF z pismem, które otrzymałeś. Nasz system bezpiecznie je przetworzy.</p>
                    </div>
                    <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-slate-200">
                         <div className="mx-auto bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center">
                            <SparklesIcon className="w-8 h-8" />
                        </div>
                        <h3 className="mt-6 font-bold text-xl text-slate-800">2. Analiza AI</h3>
                        <p className="mt-2 text-slate-600">Nasza zaawansowana AI przeczyta dokument, zidentyfikuje kluczowe informacje i oceni Twoją sytuację prawną.</p>
                    </div>
                    <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-slate-200">
                         <div className="mx-auto bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center">
                            <BookOpenIcon className="w-8 h-8" />
                        </div>
                        <h3 className="mt-6 font-bold text-xl text-slate-800">3. Otrzymaj odpowiedź</h3>
                        <p className="mt-2 text-slate-600">Otrzymasz zrozumiałe podsumowanie i sugestie gotowych pism do wykorzystania w Twojej sprawie.</p>
                    </div>
                </div>
            </section>
            
            {/* Pricing Section */}
            <section>
                 <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Wybierz pakiet dla siebie</h2>
                    <p className="mt-4 max-w-xl mx-auto text-slate-600">Elastyczne ceny dopasowane do Twoich potrzeb.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    {renderPackage("Standard", "49 zł", ["Analiza AI do 24h", "Podsumowanie i kluczowe punkty", "Sugestie pism"])}
                    {renderPackage("Priorytet", "99 zł", ["Analiza AI do 3h", "Weryfikacja przez operatora", "Szczegółowe omówienie", "Sugestie pism z rabatem 10%"], true)}
                    {renderPackage("Premium", "199 zł", ["Analiza AI do 1h", "Priorytetowa weryfikacja", "Konsultacja telefoniczna (15 min)", "Sugestie pism z rabatem 25%"])}
                </div>
            </section>
        </div>
    );
};

const renderPackage = (name: string, price: string, features: string[], recommended = false) => (
    <div className={`p-8 bg-white rounded-xl border ${recommended ? 'border-blue-500 shadow-xl' : 'border-slate-200 shadow-sm'} flex flex-col`}>
        {recommended && <div className="text-center mb-4"><span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">NAJLEPSZY WYBÓR</span></div>}
        <h3 className="text-2xl font-bold text-center text-slate-800">{name}</h3>
        <p className="text-center my-4">
            <span className="text-4xl font-extrabold text-slate-900">{price}</span>
        </p>
        <ul className="space-y-3 text-slate-600 mb-8 flex-grow">
            {features.map(feature => (
                <li key={feature} className="flex items-center gap-3">
                    <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
        <button className={`w-full py-3 rounded-lg font-semibold ${recommended ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}>
            Wybierz pakiet
        </button>
    </div>
);


export default HomePage;