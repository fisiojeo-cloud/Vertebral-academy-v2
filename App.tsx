import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import DeliveryPage from './pages/DeliveryPage';

const App: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [userName, setUserName] = useState<string>('');

  // Verifica se a URL possui parâmetros indicando sucesso (ex: retorno do pagamento)
  useEffect(() => {
    // Garante que o código só execute se o objeto window estiver disponível (evita erros em testes/SSR)
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const success = params.get('success');
      const nameParam = params.get('name');

      if (success === 'true') {
        setIsSubmitted(true);
        if (nameParam) {
          setUserName(nameParam);
        }
      }
    }
  }, []);

  const handleSuccess = (name: string) => {
    setUserName(name);
    setIsSubmitted(true);
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    if (typeof window !== 'undefined') {
      // Remove os parâmetros da URL para limpar o estado visualmente sem recarregar
      window.history.replaceState({}, '', window.location.pathname);
      window.scrollTo(0, 0);
    }
    setIsSubmitted(false);
    setUserName('');
  };

  return (
    <main className="min-h-screen">
      {isSubmitted ? (
        <DeliveryPage onBack={handleBack} userName={userName} />
      ) : (
        <LandingPage onSuccess={handleSuccess} />
      )}
    </main>
  );
};

export default App;