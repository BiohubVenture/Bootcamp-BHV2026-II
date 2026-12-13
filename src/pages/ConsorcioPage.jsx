import React, { useMemo } from 'react';
import { getLocalizedData } from '../data/mockData';
import { Award, Users, HeartHandshake, Sparkles, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function ConsorcioPage() {
  const { lang, tx } = useLanguage();

  const consortium = useMemo(() => getLocalizedData(lang).CONSORTIUM, [lang]);

  const mentors = [
    {
      name: 'Dr. Alejandro Valdivia, PhD',
      role: tx('Genética & Biología Molecular', 'Genetics & Molecular Biology', 'Genética & Biologia Molecular'),
      org: 'IGBM Scientific Board',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      desc: tx(
        'Rigor experimental, análisis metagenómico y secuenciación.',
        'Experimental rigor, metagenomic analysis, and sequencing.',
        'Rigor experimental, análise metagenômica e sequenciamento.'
      )
    },
    {
      name: 'Dra. Carmen Rosa Izquierdo',
      role: tx('Transferencia Tecnológica & PI', 'Technology Transfer & IP', 'Transferência Tecnológica & PI'),
      org: 'BioGenia Tech Transfer',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      desc: tx(
        'Estrategia de patentes bio, paquetes tecnológicos y CTI.',
        'Biotech patent strategy, technology packages, and STI regulation.',
        'Estratégia de patentes bio, pacotes tecnológicos e CT&I.'
      )
    },
    {
      name: 'Ing. Gonzalo Benavides',
      role: tx('Modelado Financiero & Escalamiento', 'Financial Modeling & Scale-Up', 'Modelagem Financeira & Escalonamento'),
      org: 'Incubadora Scale Advisory',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      desc: tx(
        'Estructuración de Unit Economics y preparación para inversión.',
        'Unit economics structuring and fundraising readiness.',
        'Estruturação de Unit Economics e preparação para investimento.'
      )
    },
    {
      name: 'Dra. Lucía Santos, PhD',
      role: tx('Biotecnología Agrícola & Bioinsumos', 'Agri-Biotechnology & Bio-Inputs', 'Biotecnologia Agrícola & Bioinsumos'),
      org: tx('Red Científica LATAM', 'LATAM Scientific Network', 'Rede Científica LATAM'),
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
      desc: tx(
        'Formulaciones microbiológicas de suelos y ensayos de campo.',
        'Soil microbial formulations and field validation trials.',
        'Formulações microbiológicas de solos e ensaios de campo.'
      )
    },
    {
      name: 'MSc. Rodrigo Morales',
      role: tx('Estrategia Go-To-Market & Bioeconomía', 'Go-To-Market Strategy & Bioeconomy', 'Estratégia Go-To-Market & Bioeconomia'),
      org: tx('Mentor Red BHV', 'BHV Mentor Network', 'Mentor Rede BHV'),
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      desc: tx(
        'Validación de mercado comercial y cadenas sostenibles amazónicas.',
        'Commercial market validation and sustainable Amazonian value chains.',
        'Validação de mercado comercial e cadeias sustentáveis amazônicas.'
      )
    },
    {
      name: 'Dra. Vanessa Koyama, PhD',
      role: tx('Microbiología & Bioprocesos Amazónicos', 'Microbiology & Amazonian Bioprocesses', 'Microbiologia & Bioprocessos Amazônicos'),
      org: tx('Investigación Aplicada', 'Applied Research', 'Pesquisa Aplicada'),
      avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80',
      desc: tx(
        'Caracterización biológica y prototipado rápido de bioideas.',
        'Biological characterization and rapid prototyping of bio-ideas.',
        'Caracterização biológica e prototipagem rápida de bioideias.'
      )
    }
  ];

  // 🌿 REAL VERIFIED BIOEMBAJADORES FROM GOOGLE DRIVE (Bioembajadores BHV 2026 II)
  const bioembajadores = [
    {
      name: 'Ulises Costilla',
      role: tx(
        'Bioembajador de Contenido & Red de Mentores',
        'Content & Mentor Network Bio-Ambassador',
        'Bioembaixador de Conteúdo & Rede de Mentores'
      ),
      org: tx('Red Bioembajadores BHV', 'BHV Bio-Ambassadors Network', 'Rede Bioembaixadores BHV'),
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      focus: tx(
        'Mapeo de la red de mentores, desarrollo de guiones y cápsulas de divulgación en bioeconomía amazónica.',
        'Mapping the mentor network, developing scripts, and producing Amazonian bioeconomy outreach capsules.',
        'Mapeamento da rede de mentores, desenvolvimento de roteiros e pílulas de divulgação em bioeconomia amazônica.'
      )
    },
    {
      name: 'María Belén Terán Villegas',
      role: tx(
        'Bioembajadora de Difusión Audiovisual & Medios',
        'Audiovisual Outreach & Media Bio-Ambassador',
        'Bioembaixadora de Difusão Audiovisual & Mídia'
      ),
      org: tx('Red Bioembajadores BHV', 'BHV Bio-Ambassadors Network', 'Rede Bioembaixadores BHV'),
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      focus: tx(
        'Creación de reels, difusión en canales digitales y cobertura visual del Bootcamp Biohub Venture.',
        'Creating reels, digital channel outreach, and visual coverage of the Biohub Venture Bootcamp.',
        'Criação de reels, divulgação em canais digitais e cobertura visual do Bootcamp Biohub Venture.'
      )
    },
    {
      name: 'Evelyn Vanesa Cribillero Mejía',
      role: tx(
        'Bioembajadora de Coordinación & Logística',
        'Coordination & Logistics Bio-Ambassador',
        'Bioembaixadora de Coordenação & Logística'
      ),
      org: tx('Red Bioembajadores BHV', 'BHV Bio-Ambassadors Network', 'Rede Bioembaixadores BHV'),
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      focus: tx(
        'Soporte organizativo, seguimiento de planes de contenido y articulación comunitaria en bootcamps.',
        'Organizational support, content plan tracking, and community coordination across bootcamps.',
        'Suporte organizacional, acompanhamento de planos de conteúdo e articulação comunitária nos bootcamps.'
      )
    },
    {
      name: 'Anjeli Pariona',
      role: tx(
        'Bioembajadora de Enlace Territorial & Scouting',
        'Territorial Liaison & Scouting Bio-Ambassador',
        'Bioembaixadora de Articulação Territorial & Scouting'
      ),
      org: tx('Red Bioembajadores BHV', 'BHV Bio-Ambassadors Network', 'Rede Bioembaixadores BHV'),
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
      focus: tx(
        'Scouting de bioideas, conexión con proyectos juveniles y soporte en convocatorias del ecosistema.',
        'Bio-idea scouting, youth project connections, and support for ecosystem open calls.',
        'Scouting de bioideias, conexão com projetos juvenis e suporte em chamadas do ecossistema.'
      )
    },
    {
      name: 'Clara Divy',
      role: tx(
        'Bioembajadora de Alianzas & Comunidad',
        'Partnerships & Community Bio-Ambassador',
        'Bioembaixadora de Alianças & Comunidade'
      ),
      org: tx('Red Bioembajadores BHV', 'BHV Bio-Ambassadors Network', 'Rede Bioembaixadores BHV'),
      avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80',
      focus: tx(
        'Articulación con redes estudiantiles, dinamización de canales de voluntariado y alianzas formativas.',
        'Student network outreach, volunteer channel engagement, and educational partnerships.',
        'Articulação com redes estudantis, dinamização de canais de voluntariado e parcerias formativas.'
      )
    }
  ];

  return (
    <div className="py-16 bg-bio-cream min-h-screen space-y-16">
      
      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="px-3.5 py-1.5 rounded-full bg-bio-green/15 text-bio-greenDark text-xs font-black uppercase tracking-wider">
          {tx('Consorcio Fundador & Ecosistema Humano', 'Founding Consortium & Human Ecosystem', 'Consórcio Fundador & Ecossistema Humano')}
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-bio-navy max-w-4xl mx-auto leading-tight">
          {tx(
            'Tres Organizaciones Fundadoras. Una Red Regional de Mentores y Bioembajadores.',
            'Three Founding Organizations. One Regional Network of Mentors and Bio-Ambassadors.',
            'Três Organizações Fundadoras. Uma Rede Regional de Mentores e Bioembaixadores.'
          )}
        </h1>
        <p className="text-bio-textMuted text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          {tx(
            'Biohub Venture combina infraestructura de laboratorios (IGBM), transferencia tecnológica (BioGenia), incubación empresarial (Scale) y nuestra red de voluntarios y líderes de bioeconomía (Bioembajadores) en LATAM.',
            'Biohub Venture combines laboratory infrastructure (IGBM), technology transfer (BioGenia), business incubation (Scale), and our regional network of volunteers and bioeconomy leaders (Bio-Ambassadors) across LATAM.',
            'A Biohub Venture combina infraestrutura de laboratórios (IGBM), transferência tecnológica (BioGenia), incubação empresarial (Scale) e nossa rede de voluntários e líderes de bioeconomia (Bioembaixadores) na LATAM.'
          )}
        </p>
      </div>

      {/* 1. CONSORTIUM MEMBERS GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {consortium.map((member) => (
            <div 
              key={member.id}
              className="rounded-3xl bg-white border border-bio-navy/12 hover:border-bio-green hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
            >
              {/* Photo Header */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-bio-navy">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  style={{ objectPosition: member.objectPosition || 'center center' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Step Pill on Top Left */}
                <div className="absolute top-4 left-4 z-10">
                  <span 
                    className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider text-white shadow-md backdrop-blur-md"
                    style={{ backgroundColor: member.color }}
                  >
                    {member.stepTitle}
                  </span>
                </div>

                {/* Corner Brand Logo Badge */}
                <div className="absolute bottom-4 left-4 flex items-center space-x-3 z-10">
                  <div 
                    className="w-12 h-12 rounded-xl bg-black/90 p-1.5 border-2 flex items-center justify-center shadow-lg backdrop-blur-sm"
                    style={{ borderColor: member.color }}
                  >
                    <img 
                      src={member.logoImage} 
                      alt={member.name} 
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-white leading-tight drop-shadow-sm">{member.name}</h3>
                    <p className="text-[11px] text-gray-200 font-medium">{member.tagline}</p>
                  </div>
                </div>
              </div>

              {/* Card Content Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <p className="text-xs font-bold text-bio-greenDark uppercase tracking-wider">{member.subname}</p>
                  <p className="text-xs text-bio-textMuted leading-relaxed">{member.description}</p>
                </div>

                <div className="space-y-2 pt-3 border-t border-bio-navy/10">
                  <span className="text-[11px] font-extrabold text-bio-navy uppercase tracking-wider block">
                    {tx('Aporte Clave en BHV:', 'Key Contribution in BHV:', 'Contribuição-Chave na BHV:')}
                  </span>
                  {member.contribution.map((item, i) => (
                    <div key={i} className="flex items-start space-x-2 text-xs text-bio-textDark">
                      <span className="w-1.5 h-1.5 rounded-full bg-bio-green mt-1.5 flex-shrink-0" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. RED DE MENTORES ESPECIALIZADOS BHV */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-8 border-t border-bio-navy/10">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-bio-green/15 text-bio-greenDark text-xs font-black uppercase tracking-wider">
            <Users className="w-3.5 h-3.5 text-bio-green" />
            <span>{tx('Acompañamiento Científico & Empresarial', 'Scientific & Business Mentorship', 'Acompanhamento Científico & Empresarial')}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-bio-navy tracking-tight">
            {tx('Red de Mentores Especializados BHV', 'BHV Specialized Mentor Network', 'Rede de Mentores Especializados BHV')}
          </h2>
          <p className="text-xs sm:text-sm text-bio-textMuted leading-relaxed">
            {tx(
              'Más de 20 científicos activos, expertos en transferencia tecnológica, propiedad intelectual y finanzas que acompañan 1:1 a nuestras startups.',
              'Over 20 active scientists, technology transfer specialists, IP advisors, and finance experts guiding our startups 1:1.',
              'Mais de 20 cientistas ativos, especialistas em transferência tecnológica, propriedade intelectual e finanças que acompanham 1:1 nossas startups.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentors.map((mentor, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-3xl bg-white border border-bio-navy/10 hover:border-bio-green hover:shadow-card-hover transition-all duration-300 flex items-start space-x-4 group"
            >
              <img
                src={mentor.avatar}
                alt={mentor.name}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-bio-green/30 group-hover:scale-105 transition-transform flex-shrink-0"
              />
              <div className="space-y-1">
                <h4 className="text-base font-extrabold text-bio-navy leading-snug">{mentor.name}</h4>
                <p className="text-xs font-bold text-bio-green">{mentor.role}</p>
                <p className="text-[10px] font-mono text-bio-navy/60 uppercase font-semibold">{mentor.org}</p>
                <p className="text-xs text-bio-textMuted leading-relaxed pt-1">{mentor.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 1:1 Mentorship Banner */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-bio-navy via-bio-navyDark to-bio-navy text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-bio-green/20 text-bio-green flex items-center justify-center flex-shrink-0 border border-bio-green/30">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-white">
                {tx('Acompañamiento Personalizado 1:1', 'Personalized 1:1 Mentorship', 'Acompanhamento Personalizado 1:1')}
              </h4>
              <p className="text-xs text-gray-300">
                {tx(
                  'Cada startup asigna a 3 mentores dedicados: científico (IGBM), tech transfer (BioGenia) y negocios (Scale).',
                  'Each startup is paired with 3 dedicated mentors: scientific (IGBM), tech transfer (BioGenia), and business (Scale).',
                  'Cada startup conta com 3 mentores dedicados: científico (IGBM), transferência tecnológica (BioGenia) e negócios (Scale).'
                )}
              </p>
            </div>
          </div>

          <Link
            to="/apply"
            className="px-6 py-3 rounded-xl bg-bio-green text-white font-extrabold text-xs uppercase tracking-wider hover:bg-bio-greenDark transition-colors flex-shrink-0 flex items-center space-x-2"
          >
            <span>{tx('Lista de Espera 2027-I →', 'Waitlist 2027-I →', 'Lista de Espera 2027-I →')}</span>
          </Link>
        </div>
      </div>

      {/* 3. RED DE BIOEMBAJADORES BHV & VOLUNTARIADO (5 REAL BIOEMBAJADORES) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-8 border-t border-bio-navy/10">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-bio-green/15 text-bio-greenDark text-xs font-black uppercase tracking-wider">
            <HeartHandshake className="w-4 h-4 text-bio-green" />
            <span>{tx('Voluntariado Universitario & Conexión Territorial', 'University Volunteering & Territorial Outreach', 'Voluntariado Universitário & Conexão Territorial')}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-bio-navy tracking-tight">
            {tx('Red de Bioembajadores BHV', 'BHV Bio-Ambassadors Network', 'Rede de Bioembaixadores BHV')}
          </h2>
          <p className="text-xs sm:text-sm text-bio-textMuted leading-relaxed">
            {tx(
              'Equipo de bioembajadores y voluntarios que lideran la coordinación, difusión audiovisual, mapeo de mentores y scouting territorial en el Bootcamp Biohub Venture.',
              'Our team of bio-ambassadors and volunteers leading coordination, audiovisual outreach, mentor mapping, and territorial scouting across the Biohub Venture Bootcamp.',
              'Equipe de bioembaixadores e voluntários que lideram a coordenação, difusão audiovisual, mapeamento de mentores e scouting territorial no Bootcamp Biohub Venture.'
            )}
          </p>
        </div>

        {/* 5 Real Bioembajadores Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {bioembajadores.map((bio, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-3xl bg-white border border-bio-navy/10 hover:border-bio-green hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <img
                    src={bio.avatar}
                    alt={bio.name}
                    className="w-12 h-12 rounded-2xl object-cover border-2 border-bio-green/30 group-hover:scale-105 transition-transform"
                  />
                  <span className="text-[10px] font-black text-bio-navy bg-bio-cream px-2 py-0.5 rounded-full border border-bio-navy/10">
                    {tx('Red BHV', 'BHV Network', 'Rede BHV')}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-extrabold text-bio-navy leading-tight">{bio.name}</h4>
                  <p className="text-[11px] font-bold text-bio-green mt-0.5 leading-snug">{bio.role}</p>
                  <p className="text-[10px] font-mono text-bio-navy/60 font-semibold">{bio.org}</p>
                </div>

                <p className="text-xs text-bio-textMuted leading-relaxed italic">
                  "{bio.focus}"
                </p>
              </div>

              <div className="pt-3 border-t border-bio-navy/10 flex items-center justify-between text-[10px] text-bio-green font-extrabold">
                <span>{tx('Bioembajador Oficial', 'Official Bio-Ambassador', 'Bioembaixador Oficial')}</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Join as Bioembajador Callout Banner */}
        <div className="p-6 rounded-3xl bg-bio-navy text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-bio-green/20 text-bio-neon flex items-center justify-center flex-shrink-0 border border-bio-green/30">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-white">
                {tx('¿Quieres ser un Bioembajador BHV?', 'Want to become a BHV Bio-Ambassador?', 'Quer ser um Bioembaixador BHV?')}
              </h4>
              <p className="text-xs text-gray-300">
                {tx(
                  'Si eres estudiante de ciencias, ingeniería o comunicación y te apasiona la bioeconomía, súmate a nuestro equipo de voluntarios.',
                  'If you are a science, engineering, or communications student passionate about the bioeconomy, join our volunteer team.',
                  'Se você é estudante de ciências, engenharia ou comunicação e é apaixonado pela bioeconomia, junte-se à nossa equipe de voluntários.'
                )}
              </p>
            </div>
          </div>

          <Link
            to="/apply"
            className="px-6 py-3 rounded-xl bg-bio-green text-white font-extrabold text-xs uppercase tracking-wider hover:bg-bio-greenDark transition-colors flex-shrink-0 flex items-center space-x-2"
          >
            <span>{tx('Postular como Voluntario →', 'Apply as Volunteer →', 'Candidatar-se como Voluntário →')}</span>
          </Link>
        </div>
      </div>

    </div>
  );
}
