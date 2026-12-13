import React, { useState, useEffect, useRef } from 'react';
import { X, ExternalLink, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const GOOGLE_FORM_EMBED_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc6_HAai0NcryAHM0HeDCgN14b_J8H28HqRoM8jyDHIbRI8SQ/viewform?embedded=true';
const GOOGLE_FORM_DIRECT_URL = 'https://forms.gle/qeFm8qn5KRTwjGRj7';

export default function ApplyModal({ isOpen, onClose }) {
  const { tx } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);
  const [loadTimedOut, setLoadTimedOut] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      setLoadTimedOut(false);
      if (closeRef.current) closeRef.current.focus();
      const timer = setTimeout(() => setLoadTimedOut(true), 8000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-bio-navyDark/85 backdrop-blur-md overflow-hidden animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-bio-navy/15 flex flex-col max-h-[95vh] overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-bio-navy text-white flex items-center justify-between border-b border-bio-green/20 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-bio-green/20 text-bio-neon flex items-center justify-center font-bold text-sm">
              🌿
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono font-black uppercase tracking-wider text-bio-neon bg-bio-neon/20 px-2 py-0.5 rounded-full">
                  {tx('Lista de Espera Oficial', 'Official Waitlist', 'Lista de Espera Oficial')}
                </span>
                <span className="text-[10px] text-gray-300 font-bold">
                  {tx('Cohorte 2027-I', 'Cohort 2027-I', 'Coorte 2027-I')}
                </span>
              </div>
              <h2 id="apply-modal-title" className="text-base sm:text-lg font-extrabold text-white leading-tight">
                {tx(
                  'Pre-registro al Bootcamp para Emprendedores',
                  'Entrepreneur Bootcamp Pre-registration',
                  'Pré-registro no Bootcamp para Empreendedores'
                )}
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <a
              href={GOOGLE_FORM_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs text-white font-bold transition-colors"
              title={tx('Abrir en pestaña nueva', 'Open in new tab', 'Abrir em nova aba')}
            >
              <span>{tx('Abrir en nueva pestaña', 'Open in new tab', 'Abrir em nova aba')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label={tx('Cerrar modal', 'Close modal', 'Fechar modal')}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body / Embedded Google Form */}
        <div className="relative flex-1 overflow-y-auto bg-bio-paper/30 min-h-[550px] sm:min-h-[650px] flex flex-col items-center">
          {isLoading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/95 space-y-3 p-6 text-center">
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
                      'Tu navegador o red puede estar bloqueando el iframe de Google Forms. Ábrelo directamente en una nueva pestaña para completar tu pre-registro.',
                      'Your browser or network may be blocking the Google Forms embed. Open it directly in a new tab to complete your pre-registration.',
                      'Seu navegador ou rede pode estar bloqueando o iframe do Google Forms. Abra-o diretamente em uma nova aba para concluir seu pré-registro.'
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
            className="w-full flex-1 min-h-[550px] sm:min-h-[650px] border-0"
            title={tx(
              'Formulario de Pre-registro Biohub Venture Cohorte 2027-I',
              'Biohub Venture Cohort 2027-I Pre-registration Form',
              'Formulário de Pré-registro Biohub Venture Coorte 2027-I'
            )}
          >
            {tx('Cargando formulario...', 'Loading form...', 'Carregando formulário...')}
          </iframe>
        </div>

        {/* Modal Footer / Fallback Info */}
        <div className="px-6 py-3 bg-bio-cream/80 border-t border-bio-navy/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs flex-shrink-0">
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
  );
}
