import React, { useState, useEffect } from 'react';
import { ExternalLink, ShieldCheck, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const GOOGLE_FORM_EMBED_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc6_HAai0NcryAHM0HeDCgN14b_J8H28HqRoM8jyDHIbRI8SQ/viewform?embedded=true';
const GOOGLE_FORM_DIRECT_URL = 'https://forms.gle/qeFm8qn5KRTwjGRj7';

export default function ApplyPage() {
  const { tx } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);
  const [loadTimedOut, setLoadTimedOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoadTimedOut(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="py-10 bg-bio-cream min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Navigation back */}
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center text-xs font-bold text-bio-green hover:text-bio-greenDark">
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span>{tx('Volver al Inicio', 'Back to Home', 'Voltar ao Início')}</span>
          </Link>

          <a
            href={GOOGLE_FORM_DIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-bio-navy text-white text-xs font-bold hover:bg-bio-navyDark transition-colors"
          >
            <span>{tx('Abrir en Google Forms', 'Open in Google Forms', 'Abrir no Google Forms')}</span>
            <ExternalLink className="w-3.5 h-3.5 text-bio-neon" />
          </a>
        </div>

        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="px-3.5 py-1 rounded-full bg-bio-neon/20 border border-bio-neon/30 text-bio-greenDark text-xs font-mono font-black uppercase tracking-wider">
            {tx('Lista de Espera · Cohorte 2027-I', 'Waitlist · Cohort 2027-I', 'Lista de Espera · Coorte 2027-I')}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-bio-navy">
            {tx(
              'Pre-registro de Startup · Cohorte 2027-I',
              'Startup Pre-registration · Cohort 2027-I',
              'Pré-registro de Startup · Coorte 2027-I'
            )}
          </h1>
          <p className="text-bio-textMuted text-xs sm:text-sm">
            {tx(
              'La Convocatoria 2026-II ha concluido. Registra tu startup en la lista de espera para recibir acceso prioritario a la próxima edición.',
              'The 2026-II Open Call has closed. Register your startup on the waitlist for priority access to the upcoming cohort.',
              'A Chamada 2026-II foi encerrada. Cadastre sua startup na lista de espera para receber acesso prioritário à próxima edição.'
            )}
          </p>
        </div>

        {/* Embedded Google Form Card */}
        <div className="bg-white rounded-3xl border border-bio-navy/10 shadow-xl overflow-hidden flex flex-col min-h-[700px] sm:min-h-[850px] relative">
          {isLoading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white space-y-3 p-6 text-center">
              {!loadTimedOut ? (
                <>
                  <div className="w-10 h-10 border-4 border-bio-green/30 border-t-bio-green rounded-full animate-spin" />
                  <p className="text-xs font-extrabold text-bio-navy">
                    {tx(
                      'Cargando formulario oficial de pre-registro...',
                      'Loading official pre-registration form...',
                      'Carregando formulário oficial de pré-registro...'
                    )}
                  </p>
                  <p className="text-[11px] text-bio-textMuted">
                    {tx(
                      'Biohub Venture · Lista de Espera Cohorte 2027-I',
                      'Biohub Venture · Cohort 2027-I Waitlist',
                      'Biohub Venture · Lista de Espera Coorte 2027-I'
                    )}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-extrabold text-bio-navy">
                    {tx(
                      'El formulario está tardando en cargar',
                      'The form is taking longer than usual to load',
                      'O formulário está demorando para carregar'
                    )}
                  </p>
                  <p className="text-xs text-bio-textMuted max-w-md">
                    {tx(
                      'Tu navegador o red puede estar bloqueando el iframe embebido. Haz clic abajo para abrir el formulario oficial directamente en Google Forms.',
                      'Your browser or network may be blocking the embedded iframe. Click below to open the official form directly in Google Forms.',
                      'Seu navegador ou rede pode estar bloqueando o iframe incorporado. Clique abaixo para abrir o formulário oficial diretamente no Google Forms.'
                    )}
                  </p>
                  <a
                    href={GOOGLE_FORM_DIRECT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white text-xs font-extrabold shadow-md"
                  >
                    <span>
                      {tx('Abrir Formulario en Google Forms', 'Open Form in Google Forms', 'Abrir Formulário no Google Forms')}
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </>
              )}
            </div>
          )}

          <iframe
            src={GOOGLE_FORM_EMBED_URL}
            width="100%"
            height="100%"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
            onLoad={() => setIsLoading(false)}
            className="w-full flex-1 min-h-[700px] sm:min-h-[850px] border-0"
            title={tx(
              'Formulario de Pre-registro Biohub Venture Cohorte 2027-I',
              'Biohub Venture Cohort 2027-I Pre-registration Form',
              'Formulário de Pré-registro Biohub Venture Coorte 2027-I'
            )}
          >
            {tx('Cargando formulario...', 'Loading form...', 'Carregando formulário...')}
          </iframe>

          {/* Footer Note */}
          <div className="px-6 py-3 bg-bio-paper/40 border-t border-bio-navy/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <div className="flex items-center space-x-2 text-bio-textMuted">
              <ShieldCheck className="w-4 h-4 text-bio-green" />
              <span>
                {tx(
                  'Tus datos son procesados de forma segura por el consorcio Biohub Venture.',
                  'Your data is securely processed by the Biohub Venture consortium.',
                  'Seus dados são processados com segurança pelo consórcio Biohub Venture.'
                )}
              </span>
            </div>

            <a
              href={GOOGLE_FORM_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-bio-green hover:text-bio-greenDark font-extrabold flex items-center space-x-1"
            >
              <span>
                {tx(
                  '¿Problemas para visualizar? Clic aquí para abrir directamente',
                  'Trouble viewing? Click here to open directly',
                  'Problemas para visualizar? Clique aqui para abrir diretamente'
                )}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
