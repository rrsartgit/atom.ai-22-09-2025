
import React, { useCallback, useState } from 'react';
import { UploadCloudIcon, FileIcon, XIcon } from '../ui/Icons';

interface Step1UploadProps {
    files: File[];
    setFiles: React.Dispatch<React.SetStateAction<File[]>>;
    onNext: () => void;
}

const Step1Upload: React.FC<Step1UploadProps> = ({ files, setFiles, onNext }) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFiles(prev => [...prev, ...Array.from(e.target.files)]);
        }
    };

    const handleRemoveFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const onDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };
    const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };
    const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };
    const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            setFiles(prev => [...prev, ...Array.from(e.dataTransfer.files)]);
            e.dataTransfer.clearData();
        }
    };


    return (
        <div className="flex flex-col items-center">
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">Wgraj dokumenty do analizy</h2>
            <p className="text-slate-500 mb-6">Obsługiwane formaty: PDF, JPG, PNG. Maksymalny rozmiar: 10MB.</p>

            <div 
                onDragEnter={onDragEnter}
                onDragLeave={onDragLeave}
                onDragOver={onDragOver}
                onDrop={onDrop}
                className={`w-full border-2 border-dashed rounded-lg p-10 text-center transition-colors ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-slate-50'}`}
            >
                <UploadCloudIcon className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                <p className="text-slate-600">Przeciągnij i upuść pliki tutaj</p>
                <p className="text-slate-500 my-2">lub</p>
                <label className="cursor-pointer font-semibold text-blue-600 hover:text-blue-700">
                    Wybierz pliki z dysku
                    <input type="file" multiple className="hidden" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" />
                </label>
            </div>
            
            {files.length > 0 && (
                <div className="w-full mt-6">
                    <h3 className="font-semibold text-slate-700 mb-2">Wybrane pliki:</h3>
                    <ul className="space-y-2">
                        {files.map((file, index) => (
                            <li key={index} className="flex items-center justify-between bg-slate-100 p-3 rounded-md">
                                <div className="flex items-center gap-3">
                                    <FileIcon className="w-5 h-5 text-slate-500" />
                                    <span className="text-sm font-medium text-slate-800">{file.name}</span>
                                    <span className="text-xs text-slate-500">({(file.size / 1024).toFixed(1)} KB)</span>
                                </div>
                                <button onClick={() => handleRemoveFile(index)} className="p-1 text-slate-400 hover:text-red-500 rounded-full">
                                    <XIcon className="w-4 h-4" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            
            <button
                onClick={onNext}
                disabled={files.length === 0}
                className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
            >
                Dalej
            </button>
        </div>
    );
};

export default Step1Upload;
