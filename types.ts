
export enum CaseStatus {
  InProgress = "W toku",
  AnalysisReady = "Analiza gotowa",
  Completed = "Zakończona",
}

export interface Document {
  id: string;
  name: string;
  type: 'PDF' | 'JPG' | 'PNG';
  uploadDate: string;
}

export interface SuggestedLetter {
  id: string;
  title: string;
  description: string;
  price: number;
}

export interface Case {
  id: string;
  name: string;
  status: CaseStatus;
  creationDate: string;
  documents: Document[];
  analysisResult?: string;
  suggestedLetters: SuggestedLetter[];
}

export interface AnalysisPackage {
  id: string;
  name: string;
  price: string;
  features: string[];
  deliveryTime: string;
  recommended?: boolean;
}
