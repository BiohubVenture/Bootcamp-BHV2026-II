import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, FileText, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LegalPage({ type = 'privacy' }) {
  const { tx } = useLanguage();
  const isPrivacy = type === 'privacy';

  return (
    <div className="py-14 bg-bio-cream min-h-[75vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Link
            to="/"
            className="inline-flex items-center text-xs font-bold text-bio-green hover:text-bio-greenDark mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span>{tx('Volver al inicio', 'Back to home', 'Voltar ao início')}</span>
          </Link>

          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-bio-green/15 text-bio-green flex items-center justify-center">
              {isPrivacy ? <ShieldCheck className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
            </div>
            <div>
              <span className="text-[10px] font-mono font-black uppercase tracking-wider text-bio-greenDark">
                {tx('Biohub Venture · Marco Legal', 'Biohub Venture · Legal Framework', 'Biohub Venture · Marco Legal')}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-bio-navy">
                {isPrivacy
                  ? tx('Política de Privacidad', 'Privacy Policy', 'Política de Privacidade')
                  : tx('Términos de Servicio', 'Terms of Service', 'Termos de Serviço')}
              </h1>
            </div>
          </div>
          <p className="text-xs text-bio-textMuted mt-3">
            {tx(
              'Última actualización: 12 de diciembre de 2026 · Consorcio Biohub Venture (IGBM, BioGenia e Incubadora Scale)',
              'Last updated: December 12, 2026 · Biohub Venture Consortium (IGBM, BioGenia, and Scale Incubator)',
              'Última atualização: 12 de dezembro de 2026 · Consórcio Biohub Venture (IGBM, BioGenia e Incubadora Scale)'
            )}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-bio-navy/10 shadow-sm p-6 sm:p-10 space-y-6 text-sm text-bio-textDark leading-relaxed">
          {isPrivacy ? (
            <>
              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-bio-navy">
                  {tx('1. Información que recopilamos', '1. Information We Collect', '1. Informações que coletamos')}
                </h2>
                <p className="text-bio-textMuted">
                  {tx(
                    'Recopilamos únicamente los datos que nos proporcionas voluntariamente mediante formularios de lista de espera, postulación al bootcamp, suscripción al newsletter, publicación de retos corporativos o inicio de sesión con Google OAuth (nombre, correo electrónico, país, organización y descripción de proyecto).',
                    'We only collect data you voluntarily provide through waitlist forms, bootcamp applications, newsletter subscriptions, corporate challenge submissions, or Google OAuth sign-in (name, email, country, organization, and project description).',
                    'Coletamos apenas os dados que você nos fornece voluntariamente por meio de formulários de lista de espera, inscrição no bootcamp, assinatura de newsletter, publicação de desafios corporativos ou login com Google OAuth (nome, e-mail, país, organização e descrição do projeto).'
                  )}
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-bio-navy">
                  {tx('2. Uso de la información', '2. How We Use Information', '2. Uso das informações')}
                </h2>
                <p className="text-bio-textMuted">
                  {tx(
                    'Utilizamos tus datos exclusivamente para evaluar postulaciones, gestionar la lista de espera de próximas cohortes, facilitar conexiones de innovación abierta con aliados corporativos e informar novedades relevantes de Biohub Venture. Nunca vendemos ni cedemos datos personales a terceros con fines comerciales.',
                    'We use your data exclusively to evaluate applications, manage upcoming cohort waitlists, facilitate open innovation connections with corporate partners, and share relevant Biohub Venture updates. We never sell or transfer personal data to third parties for commercial purposes.',
                    'Utilizamos seus dados exclusivamente para avaliar candidaturas, gerenciar a lista de espera das próximas coortes, facilitar conexões de inovação aberta com parceiros corporativos e informar novidades relevantes da Biohub Venture. Nunca vendemos nem cedemos dados pessoais a terceiros para fins comerciais.'
                  )}
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-bio-navy">
                  {tx('3. Confidencialidad y Propiedad Intelectual', '3. Confidentiality & Intellectual Property', '3. Confidencialidade e Propriedade Intelectual')}
                </h2>
                <p className="text-bio-textMuted">
                  {tx(
                    'La información técnica compartida por startups o empresas corporativas en modo confidencial es tratada bajo estricta reserva por el equipo evaluador del consorcio (IGBM, BioGenia e Incubadora Scale). La propiedad intelectual de cada proyecto pertenece íntegramente a sus fundadores.',
                    'Technical information shared confidentially by startups or corporate partners is handled under strict confidentiality by the consortium evaluation team (IGBM, BioGenia, and Scale Incubator). All intellectual property belongs solely to its founders.',
                    'As informações técnicas compartilhadas em modo confidencial por startups ou empresas são tratadas sob estrito sigilo pela equipe avaliadora do consórcio (IGBM, BioGenia e Incubadora Scale). A propriedade intelectual de cada projeto pertence integralmente aos seus fundadores.'
                  )}
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-bio-navy">
                  {tx('4. Derechos de Privacidad y Contacto', '4. Privacy Rights & Contact', '4. Direitos de Privacidade e Contato')}
                </h2>
                <p className="text-bio-textMuted">
                  {tx(
                    'Puedes solicitar el acceso, rectificación, cancelación u oposición sobre tus datos personales en cualquier momento escribiendo a ',
                    'You may request access, correction, deletion, or objection regarding your personal data at any time by writing to ',
                    'Você pode solicitar acesso, retificação, exclusão ou oposição sobre seus dados pessoais a qualquer momento escrevendo para '
                  )}
                  <a href="mailto:info@biohubventure.com" className="text-bio-green font-bold hover:underline">
                    info@biohubventure.com
                  </a>.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-bio-navy">
                  {tx('1. Aceptación de los Términos', '1. Acceptance of Terms', '1. Aceitação dos Termos')}
                </h2>
                <p className="text-bio-textMuted">
                  {tx(
                    'Al navegar o utilizar los servicios digitales de Biohub Venture (www.biohubventure.com), aceptas estos Términos de Servicio. La plataforma tiene fines informativos, de diagnóstico preliminar (SRL/TRL) y de vinculación dentro del ecosistema de bioeconomía amazónica en LATAM.',
                    'By browsing or using Biohub Venture digital services (www.biohubventure.com), you agree to these Terms of Service. The platform provides informational resources, preliminary readiness diagnostics (SRL/TRL), and matchmaking within the LATAM Amazonian bioeconomy ecosystem.',
                    'Ao navegar ou utilizar os serviços digitais da Biohub Venture (www.biohubventure.com), você concorda com estes Termos de Serviço. A plataforma tem fins informativos, de diagnóstico preliminar (SRL/TRL) e de conexão no ecossistema de bioeconomia amazônica na América Latina.'
                  )}
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-bio-navy">
                  {tx('2. Programas, Convocatorias y Lista de Espera', '2. Programs, Open Calls & Waitlist', '2. Programas, Chamadas e Lista de Espera')}
                </h2>
                <p className="text-bio-textMuted">
                  {tx(
                    'El registro en la lista de espera o el envío de una postulación no garantiza la admisión automática al Bootcamp. Cada edición se rige por sus bases oficiales vigentes y la evaluación técnica del comité del consorcio.',
                    'Joining the waitlist or submitting an application does not guarantee automatic admission into the Bootcamp. Each cohort is governed by its official rules and technical evaluation by the consortium committee.',
                    'O cadastro na lista de espera ou o envio de uma candidatura não garante admissão automática no Bootcamp. Cada edição é regida por seu regulamento oficial vigente e pela avaliação técnica do comitê do consórcio.'
                  )}
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-bio-navy">
                  {tx('3. Enlaces y Herramientas de Terceros', '3. Third-Party Links & Tools', '3. Links e Ferramentas de Terceiros')}
                </h2>
                <p className="text-bio-textMuted">
                  {tx(
                    'Esta plataforma puede incluir enlaces a herramientas de socios estratégicos (como Raven Launch o Google Forms). El uso de dichas plataformas externas se rige por sus propios términos y políticas de privacidad.',
                    'This platform may include links to strategic partner tools (such as Raven Launch or Google Forms). Use of external platforms is governed by their own terms and privacy policies.',
                    'Esta plataforma pode incluir links para ferramentas de parceiros estratégicos (como Raven Launch ou Google Forms). O uso dessas plataformas externas é regido por seus próprios termos e políticas de privacidade.'
                  )}
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-bio-navy">
                  {tx('4. Mecanismo de Quejas y Contacto', '4. Grievance Mechanism & Contact', '4. Mecanismo de Reclamações e Contato')}
                </h2>
                <p className="text-bio-textMuted">
                  {tx(
                    'Para consultas, reclamos o reportes sobre el funcionamiento de la plataforma o nuestros programas, escríbenos a ',
                    'For inquiries, complaints, or reports regarding platform operations or our programs, write to us at ',
                    'Para dúvidas, reclamações ou relatos sobre o funcionamento da plataforma ou nossos programas, escreva para '
                  )}
                  <a href="mailto:info@biohubventure.com" className="text-bio-green font-bold hover:underline">
                    info@biohubventure.com
                  </a>.
                </p>
              </section>
            </>
          )}

          <div className="pt-4 border-t border-bio-navy/10 flex flex-wrap items-center justify-between gap-3 text-xs text-bio-textMuted">
            <span className="inline-flex items-center space-x-1.5 font-semibold">
              <Mail className="w-4 h-4 text-bio-green" />
              <span>info@biohubventure.com</span>
            </span>
            <div className="flex items-center space-x-4">
              <Link to={isPrivacy ? '/terminos' : '/privacidad'} className="text-bio-green font-bold hover:underline">
                {isPrivacy
                  ? tx('Ver Términos de Servicio →', 'View Terms of Service →', 'Ver Termos de Serviço →')
                  : tx('Ver Política de Privacidad →', 'View Privacy Policy →', 'Ver Política de Privacidade →')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
