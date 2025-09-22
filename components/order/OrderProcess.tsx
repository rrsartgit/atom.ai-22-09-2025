
import React, { useState } from 'react';
import Step1Upload from './Step1Upload';
import Step2Context from './Step2Context';
import Step3Payment from './Step3Payment';
import type { AnalysisPackage } from '../../types';
import { ChevronRightIcon } from '../ui/Icons';

interface OrderProcessProps {
    onOrderComplete: () => void;
}

const OrderProcess: React.FC<OrderProcessProps> = ({ onOrderComplete }) => {
    const [step, setStep] = useState(1);
    const [files, setFiles] = useState<File[]>([]);
    const [context, setContext] = useState('');
    const [selectedPackage, setSelectedPackage] = useState<AnalysisPackage | null>(null);

    const handleNextStep = () => setStep(prev => prev + 1);
    const handlePrevStep = () => setStep(prev => prev - 1);

    const steps = ["Wgranie dokumentu", "Opis sprawy", "Wybór i płatność"];

    return (
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-slate-200">
            <h1 className="text-3xl font-bold text-center mb-2 text-slate-900">Nowa sprawa</h1>
            <p className="text-center text-slate-500 mb-8">Przejdź przez 3 proste kroki, aby otrzymać analizę.</p>

            {/* Stepper */}
            <div className="flex items-center justify-center mb-12">
                {steps.map((name, index) => (
                    <React.Fragment key={index}>
                        <div className="flex items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
                                step > index ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
                            }`}>
                                {step > index ? '✓' : index + 1}
                            </div>
                            <span className={`ml-3 font-semibold ${
                                step >= index + 1 ? 'text-slate-800' : 'text-slate-400'
                            }`}>{name}</span>
                        </div>
                        {index < steps.length - 1 && (
                            <ChevronRightIcon className="w-8 h-8 text-slate-300 mx-4" />
                        )}
                    </React.Fragment>
                ))}
            </div>

            {/* Step Content */}
            <div className="min-h-[400px]">
                {step === 1 && <Step1Upload files={files} setFiles={setFiles} onNext={handleNextStep} />}
                {step === 2 && <Step2Context context={context} setContext={setContext} onBack={handlePrevStep} onNext={handleNextStep} />}
                {step === 3 && <Step3Payment selectedPackage={selectedPackage} setSelectedPackage={setSelectedPackage} onBack={handlePrevStep} onComplete={onOrderComplete} />}
            </div>
        </div>
    );
};

export default OrderProcess;
