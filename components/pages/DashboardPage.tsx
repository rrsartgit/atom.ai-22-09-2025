
import React, { useState } from 'react';
import type { Case } from '../../types';
import { CaseStatus } from '../../types';
import { FileIcon } from '../ui/Icons';

interface DashboardPageProps {
    cases: Case[];
    onNewCase: () => void;
}

const statusStyles: { [key in CaseStatus]: string } = {
    [CaseStatus.InProgress]: "bg-amber-100 text-amber-800",
    [CaseStatus.AnalysisReady]: "bg-blue-100 text-blue-800",
    [CaseStatus.Completed]: "bg-green-100 text-green-800",
};

const CaseListItem: React.FC<{ caseItem: Case; onSelect: () => void; isSelected: boolean }> = ({ caseItem, onSelect, isSelected }) => (
    <button onClick={onSelect} className={`w-full text-left p-4 rounded-lg transition-colors ${isSelected ? 'bg-blue-100' : 'hover:bg-slate-100'}`}>
        <div className="flex justify-between items-center">
            <h3 className="font-semibold text-slate-800">{caseItem.name}</h3>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${statusStyles[caseItem.status]}`}>
                {caseItem.status}
            </span>
        </div>
        <p className="text-sm text-slate-500 mt-1">Utworzono: {caseItem.creationDate}</p>
    </button>
);

const CaseDetails: React.FC<{ caseItem: Case }> = ({ caseItem }) => (
    <div className="p-6">
        <div className="flex justify-between items-start mb-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-900">{caseItem.name}</h2>
                <p className="text-slate-500">Data utworzenia: {caseItem.creationDate}</p>
            </div>
            <span className={`text-sm font-bold px-3 py-1 rounded-full ${statusStyles[caseItem.status]}`}>
                {caseItem.status}
            </span>
        </div>

        <div className="space-y-8">
            {/* Analysis Section */}
            <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-3 border-b pb-2">Analiza AI</h3>
                {caseItem.analysisResult ? (
                     <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{caseItem.analysisResult}</p>
                ) : (
                    <div className="text-center p-8 bg-slate-50 rounded-lg">
                        <p className="font-semibold text-slate-700">Analiza w toku...</p>
                        <p className="text-sm text-slate-500 mt-1">Poinformujemy Cię, gdy tylko będzie gotowa.</p>
                    </div>
                )}
            </div>

            {/* Suggested Letters Section */}
            {caseItem.suggestedLetters.length > 0 && (
                 <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3 border-b pb-2">Sugerowane pisma</h3>
                    <div className="space-y-4">
                        {caseItem.suggestedLetters.map(letter => (
                            <div key={letter.id} className="bg-white p-4 rounded-lg border border-slate-200 flex justify-between items-center">
                                <div>
                                    <h4 className="font-semibold text-slate-800">{letter.title}</h4>
                                    <p className="text-sm text-slate-600">{letter.description}</p>
                                </div>
                                <button className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm">
                                    Kup za {letter.price} zł
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

             {/* Documents Section */}
            <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-3 border-b pb-2">Załączone dokumenty</h3>
                <ul className="space-y-2">
                    {caseItem.documents.map(doc => (
                         <li key={doc.id} className="flex items-center gap-3 bg-slate-50 p-3 rounded-md border border-slate-200">
                             <FileIcon className="w-5 h-5 text-slate-500 flex-shrink-0" />
                             <span className="text-sm font-medium text-slate-800">{doc.name}</span>
                             <span className="text-xs text-slate-500 ml-auto">({doc.type}, {doc.uploadDate})</span>
                         </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
);


const DashboardPage: React.FC<DashboardPageProps> = ({ cases, onNewCase }) => {
    const [selectedCase, setSelectedCase] = useState<Case | null>(cases.length > 0 ? cases[0] : null);

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Moje sprawy</h1>
                <button onClick={onNewCase} className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-sm hover:shadow-md">
                    + Dodaj nową sprawę
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                <aside className="md:col-span-1 lg:col-span-1 bg-white p-4 rounded-xl shadow-lg border border-slate-200 h-fit">
                    <h2 className="font-bold text-lg p-2 mb-2">Lista spraw</h2>
                    <nav className="space-y-1">
                        {cases.map(c => (
                            <CaseListItem 
                                key={c.id} 
                                caseItem={c} 
                                onSelect={() => setSelectedCase(c)}
                                isSelected={selectedCase?.id === c.id}
                            />
                        ))}
                    </nav>
                </aside>

                <main className="md:col-span-2 lg:col-span-3 bg-white rounded-xl shadow-lg border border-slate-200 min-h-[600px]">
                    {selectedCase ? (
                        <CaseDetails caseItem={selectedCase} />
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <h2 className="text-xl font-semibold text-slate-700">Brak spraw do wyświetlenia</h2>
                            <p className="text-slate-500 mt-2">Dodaj swoją pierwszą sprawę, aby rozpocząć analizę.</p>
                            <button onClick={onNewCase} className="mt-6 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-all">
                                Dodaj sprawę
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default DashboardPage;
