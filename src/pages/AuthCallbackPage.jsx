import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const { tx } = useLanguage();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/startups', { replace: true });
    }, 1500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-bio-cream flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 border-4 border-bio-green/30 border-t-bio-green rounded-full animate-spin mx-auto" />
        <p className="text-bio-navy font-bold text-sm">
          {tx('Iniciando sesión…', 'Signing in…', 'Iniciando sessão…')}
        </p>
        <p className="text-bio-textMuted text-xs">
          {tx('Te redirigiremos en un momento.', 'Redirecting you shortly.', 'Redirecionando você em instantes.')}
        </p>
      </div>
    </div>
  );
}
