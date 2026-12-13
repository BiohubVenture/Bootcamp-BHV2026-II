import React, { useState, useEffect, useRef } from 'react';
import {
  X, Building2, ArrowRight, Loader2, ShieldCheck,
  Rocket, AlertCircle, Mail, Lock, Eye, EyeOff
} from 'lucide-react';
import { TOP_STARTUPS } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import { signInWithGoogle, signInWithEmailPassword } from '../services/authService';
import { isSupabaseEnabled } from '../lib/supabase';

const TEST_ACCOUNT = {
  email: 'demo@biohubventure.com',
  password: 'biohub2027',
};

export default function StartupLoginModal({
  isOpen,
  onClose,
  onLoginSuccess,
  onOpenOnboarding,
  preSelectedStartup,
  unlinkedUser,
  onSignOut,
}) {
  const { tx } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedStartupId] = useState(
    preSelectedStartup ? String(preSelectedStartup.id) : '1'
  );
  const [, setShowDemoMode] = useState(false);
  const [error, setError] = useState('');
  const [loadingMethod, setLoadingMethod] = useState(null); // 'email' | 'google' | null
  const closeRef = useRef(null);

  const canShowDemo = import.meta.env.DEV || !isSupabaseEnabled;

  // Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  // Focus on open
  useEffect(() => {
    if (isOpen && closeRef.current) closeRef.current.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  const foundStartup = TOP_STARTUPS.find(s => String(s.id) === selectedStartupId);

  // ── Manual Email & Password Login ─────────────────────────────────────────
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError(
        tx(
          'Ingresa tu correo electrónico y contraseña.',
          'Please enter your email address and password.',
          'Insira seu e-mail e senha.'
        )
      );
      return;
    }

    setLoadingMethod('email');
    setError('');

    // Acceso con cuenta de prueba inventada (formulario en blanco para publicar en Marketplace)
    if (
      canShowDemo &&
      email.trim().toLowerCase() === TEST_ACCOUNT.email &&
      password === TEST_ACCOUNT.password
    ) {
      const userSession = {
        email: TEST_ACCOUNT.email,
        name: '',
        startupId: null,
        startupName: '',
        verified: true,
        role: 'publisher',
        isDemo: true,
      };
      localStorage.setItem('bhv_startup_user', JSON.stringify(userSession));
      if (onLoginSuccess) onLoginSuccess(userSession, null);
      setLoadingMethod(null);
      onClose();
      return;
    }

    const { error: authError } = await signInWithEmailPassword(email, password);
    if (authError) {
      setError(
        authError.message ||
          tx(
            'Correo o contraseña incorrectos.',
            'Incorrect email or password.',
            'E-mail ou senha incorretos.'
          )
      );
      if (!isSupabaseEnabled) setShowDemoMode(true);
      setLoadingMethod(null);
      return;
    }

    // Con Supabase activo, onAuthStateChange en StartupsPage resuelve el perfil y abre el portal.
    setLoadingMethod(null);
  };

  // ── Google OAuth Action ───────────────────────────────────────────────────
  const handleGoogleLogin = async () => {
    setLoadingMethod('google');
    setError('');

    if (isSupabaseEnabled) {
      const { error: authError } = await signInWithGoogle();
      if (authError) {
        setError(
          authError.message ||
            tx(
              'Error al iniciar sesión con Google.',
              'Error signing in with Google.',
              'Erro ao iniciar sessão com o Google.'
            )
        );
        setLoadingMethod(null);
      }
      return;
    }

    setError(
      tx(
        'Google OAuth requiere configurar Supabase (.env.local). Puedes usar el Modo Demo abajo para pruebas locales.',
        'Google OAuth requires configuring Supabase (.env.local). Please sign in with your registered email and password.',
        'O Google OAuth requer configurar o Supabase (.env.local). Entre com seu e-mail e senha cadastrados.'
      )
    );
    setShowDemoMode(true);
    setLoadingMethod(null);
  };

  // eslint-disable-next-line no-unused-vars
  const handleDemoAlumniLogin = (e) => {
    e.preventDefault();
    const userSession = {
      email: 'demo.alumni@biohubventure.com',
      name: foundStartup?.founders?.[0] || 'BioFounder Alumni',
      startupId: foundStartup?.id,
      startupName: foundStartup?.name,
      verified: true,
      role: 'alumni',
      isDemo: true,
    };
    localStorage.setItem('bhv_startup_user', JSON.stringify(userSession));
    if (onLoginSuccess) onLoginSuccess(userSession, foundStartup);
    onClose();
  };

  const unlinkedWhatsappText = unlinkedUser
    ? encodeURIComponent(
        tx(
          `Hola equipo BHV, inicié sesión con ${unlinkedUser.email} y necesito vincular mi startup al Portal.`,
          `Hello BHV team, I signed in with ${unlinkedUser.email} and need to link my startup to the Portal.`,
          `Olá equipe BHV, entrei com ${unlinkedUser.email} e preciso vincular minha startup ao Portal.`
        )
      )
    : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-bio-navyDeep/85 backdrop-blur-md animate-fadeIn overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-bio-green/30 relative my-auto">

        {/* Close */}
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label={tx('Cerrar modal de acceso', 'Close login modal', 'Fechar modal de acesso')}
          className="absolute top-6 right-6 p-2 rounded-full bg-bio-cream hover:bg-bio-navy/10 text-bio-navy transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-bio-navy/10 text-bio-navy flex items-center justify-center mx-auto border border-bio-navy/15">
            <Building2 className="w-6 h-6 text-bio-green" />
          </div>
          <h3 id="login-modal-title" className="text-2xl font-extrabold text-bio-navy">
            {tx('Portal de Startups BHV', 'BHV Startup Portal', 'Portal de Startups BHV')}
          </h3>
          <p className="text-xs text-bio-textMuted leading-relaxed">
            {tx(
              'Acceso exclusivo para founders de startups ',
              'Exclusive access for founders of ',
              'Acesso exclusivo para fundadores de startups '
            )}
            <strong>
              {tx('Alumni o admitidas', 'Alumni or admitted startups', 'Alumni ou admitidas')}
            </strong>.
          </p>
        </div>

        {/* Estado: Usuario autenticado sin startup vinculada */}
        {unlinkedUser ? (
          <div className="space-y-4 animate-fadeIn">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs space-y-2">
              <div className="flex items-center space-x-2 font-extrabold text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>
                  {tx(
                    'Cuenta verificada sin startup vinculada',
                    'Verified account without linked startup',
                    'Conta verificada sem startup vinculada'
                  )}
                </span>
              </div>
              <p className="leading-relaxed text-amber-900">
                {tx('Iniciaste sesión como ', 'You signed in as ', 'Você iniciou sessão como ')}
                <strong>{unlinkedUser.email}</strong>
                {tx(
                  ', pero este correo aún no está asociado a una startup del portafolio.',
                  ', but this email is not yet linked to a portfolio startup.',
                  ', mas este e-mail ainda não está associado a uma startup do portfólio.'
                )}
              </p>
            </div>

            <a
              href={`https://wa.me/51925836543?text=${unlinkedWhatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-2xl bg-bio-green hover:bg-bio-greenDark text-white font-extrabold text-xs flex items-center justify-center space-x-2 transition-all shadow-sm"
            >
              <span>
                {tx(
                  'Solicitar vinculación de cuenta',
                  'Request account linking',
                  'Solicitar vinculação de conta'
                )}
              </span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {onSignOut && (
              <button
                type="button"
                onClick={onSignOut}
                className="w-full py-2.5 rounded-xl bg-bio-cream hover:bg-bio-paper text-bio-navy font-bold text-xs transition-colors cursor-pointer"
              >
                {tx(
                  'Cerrar sesión y usar otro correo',
                  'Sign out and use another email',
                  'Encerrar sessão e usar outro e-mail'
                )}
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                {error}
              </div>
            )}

            {/* ── OPCIÓN 1: LOGIN MANUAL (CORREO Y CONTRASEÑA) ── */}
            <form onSubmit={handleEmailLogin} className="space-y-3">
              <div className="space-y-1 text-xs">
                <label htmlFor="login-email" className="block font-bold text-bio-navy">
                  {tx('Correo electrónico', 'Email address', 'E-mail')}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-bio-navy/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={tx('founder@tustartup.com', 'founder@yourstartup.com', 'founder@suastartup.com')}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 font-semibold text-bio-navy text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <label htmlFor="login-password" className="block font-bold text-bio-navy">
                  {tx('Contraseña', 'Password', 'Senha')}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-bio-navy/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 font-semibold text-bio-navy text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword
                        ? tx('Ocultar contraseña', 'Hide password', 'Ocultar senha')
                        : tx('Ver contraseña', 'Show password', 'Mostrar senha')
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-bio-navy/40 hover:text-bio-navy cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loadingMethod !== null}
                className="w-full py-3 rounded-2xl bg-bio-navy hover:bg-bio-navyDark text-white font-extrabold text-xs sm:text-sm flex items-center justify-center space-x-2 transition-all shadow-sm cursor-pointer disabled:opacity-60"
              >
                {loadingMethod === 'email' ? (
                  <Loader2 className="w-4 h-4 animate-spin text-bio-neon" />
                ) : (
                  <>
                    <span>{tx('Iniciar Sesión con Correo', 'Sign In with Email', 'Entrar com E-mail')}</span>
                    <ArrowRight className="w-4 h-4 text-bio-neon" />
                  </>
                )}
              </button>
            </form>

            {/* Separador */}
            <div className="relative flex items-center py-0.5">
              <div className="flex-grow border-t border-bio-navy/10" />
              <span className="flex-shrink mx-3 text-[11px] font-bold uppercase text-bio-textMuted">
                {tx('o', 'or', 'ou')}
              </span>
              <div className="flex-grow border-t border-bio-navy/10" />
            </div>

            {/* ── OPCIÓN 2: GOOGLE OAUTH ── */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loadingMethod !== null}
              className="w-full py-3 rounded-2xl border-2 border-bio-navy/15 hover:border-bio-green bg-white hover:bg-bio-cream/40 text-bio-navy font-extrabold text-xs sm:text-sm flex items-center justify-center space-x-3 transition-all shadow-2xs cursor-pointer disabled:opacity-60"
            >
              {loadingMethod === 'google' ? (
                <Loader2 className="w-5 h-5 animate-spin text-bio-green" />
              ) : (
                <>
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span>{tx('Continuar con Google', 'Continue with Google', 'Continuar com o Google')}</span>
                </>
              )}
            </button>

            <div className="flex items-start space-x-2 p-3 rounded-xl bg-bio-cream/70 border border-bio-navy/10 text-[11px] text-bio-textMuted leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-bio-green flex-shrink-0 mt-0.5" />
              <span>
                {tx(
                  'Al ingresar con tu cuenta registrada, detectaremos automáticamente tu startup y su rol en el portal.',
                  'When signing in with your registered account, we will automatically detect your startup and portal role.',
                  'Ao entrar com sua conta cadastrada, detectaremos automaticamente sua startup e seu perfil no portal.'
                )}
              </span>
            </div>

            {/* Separación clara hacia Onboarding público */}
            {onOpenOnboarding && (
              <div className="pt-2 border-t border-bio-navy/10 text-center space-y-2">
                <p className="text-[11px] text-bio-textMuted font-medium">
                  {tx(
                    '¿Aún no formas parte del portafolio y quieres postular?',
                    'Not part of the portfolio yet and want to apply?',
                    'Ainda não faz parte do portfólio e quer se candidatar?'
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenOnboarding();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-bio-green/10 hover:bg-bio-green text-bio-greenDark hover:text-white border border-bio-green/30 font-extrabold text-xs flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
                >
                  <Rocket className="w-3.5 h-3.5" />
                  <span>
                    {tx(
                      'Ir al Onboarding de Postulación 2027-I (Sin Login)',
                      'Go to 2027-I Application Onboarding (No Login)',
                      'Ir para o Onboarding de Candidatura 2027-I (Sem Login)'
                    )}
                  </span>
                </button>
              </div>
            )}
          </div>
        )}

        <div className="text-center pt-2 border-t border-bio-navy/10 text-[11px] text-bio-textMuted">
          {tx(
            'Biohub Venture • Plataforma oficial de aceleración biotecnológica',
            'Biohub Venture • Official biotechnology acceleration platform',
            'Biohub Venture • Plataforma oficial de aceleração biotecnológica'
          )}
        </div>

      </div>
    </div>
  );
}
