
import React, { useState, useCallback } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import HomePage from './components/pages/HomePage';
import OrderProcess from './components/order/OrderProcess';
import DashboardPage from './components/pages/DashboardPage';
import { Case, CaseStatus } from './types';

const MOCK_CASES: Case[] = [
  {
    id: 'case-1',
    name: 'Sprawa o wezwanie do zapłaty #12345',
    status: CaseStatus.AnalysisReady,
    creationDate: '2024-07-20',
    documents: [{ id: 'doc-1', name: 'wezwanie.pdf', type: 'PDF', uploadDate: '2024-07-20' }],
    analysisResult: 'Analiza wykazała bezzasadność roszczenia. Zidentyfikowano kluczowe punkty do podważenia w odpowiedzi. Zaleca się przygotowanie sprzeciwu od nakazu zapłaty, wskazując na przedawnienie długu oraz brak dowodów na jego istnienie. Nasza analiza prawna sugeruje, że istnieje wysokie prawdopodobieństwo oddalenia powództwa w całości.',
    suggestedLetters: [
      { id: 'let-1', title: 'Sprzeciw od nakazu zapłaty', description: 'Profesjonalny sprzeciw kwestionujący roszczenie.', price: 149.99 },
      { id: 'let-2', title: 'Wniosek o przywrócenie terminu', description: 'Gdy termin na odpowiedź został przekroczony.', price: 89.99 },
    ],
  },
  {
    id: 'case-2',
    name: 'Pismo od komornika - sygn. KM 543/24',
    status: CaseStatus.InProgress,
    creationDate: '2024-07-22',
    documents: [{ id: 'doc-2', name: 'zajecie_wynagrodzenia.jpg', type: 'JPG', uploadDate: '2024-07-22' }],
    analysisResult: undefined,
    suggestedLetters: [],
  },
    {
    id: 'case-3',
    name: 'Pozew z sądu rejonowego',
    status: CaseStatus.Completed,
    creationDate: '2024-06-15',
    documents: [{ id: 'doc-3', name: 'pozew.pdf', type: 'PDF', uploadDate: '2024-06-15' }, { id: 'doc-4', name: 'zalacznik1.png', type: 'PNG', uploadDate: '2024-06-15' }],
    analysisResult: 'Sprawa została pomyślnie zakończona po złożeniu odpowiedzi na pozew. Analiza była trafna, a przygotowane pismo skuteczne.',
    suggestedLetters: [
      { id: 'let-3', title: 'Odpowiedź na pozew', description: 'Kompleksowa odpowiedź na zarzuty zawarte w pozwie.', price: 199.99 },
    ],
  }
];

export type Page = 'home' | 'order' | 'dashboard';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);
  
  const handleOrderComplete = () => {
    // Here you would typically add the new case to the list
    alert("Zamówienie złożone! Przekierowuję do panelu spraw.");
    navigate('dashboard');
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'order':
        return <OrderProcess onOrderComplete={handleOrderComplete} />;
      case 'dashboard':
        return <DashboardPage cases={MOCK_CASES} onNewCase={() => navigate('order')} />;
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header onNavigate={navigate} />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
