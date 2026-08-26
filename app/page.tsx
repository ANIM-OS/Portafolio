import Image from 'next/image';

const assetPath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;

const capabilities = [
  ['LANGUAGES', 'Python · Java · JavaScript'],
  ['PRODUCT BUILDING', 'HTML · CSS · Tailwind CSS · Spring Boot · REST APIs · JSON'],
  ['DATA', 'SQL · PostgreSQL · SQL Server · pgvector'],
  ['AI SYSTEMS', 'RAG · IA local · Context engineering · CUDA · PyTorch · vLLM · Qdrant · MCP'],
  ['OPERATIONS', 'Linux · Git · Podman · Podman Compose · pytest'],
  ['NEXT LAYER', 'Kubernetes · IaC · DevOps'],
];

const focusAreas = ['PYTHON', 'R', 'PYTORCH', 'vLLM', 'RAG', 'CONTEXT ENGINEERING', 'MCP', 'POSTGRESQL', 'PGVECTOR', 'QDRANT', 'SPRING BOOT', 'REST APIs', 'PODMAN', 'LINUX', 'PRODUCT SYSTEMS'];

const projects = [
  { number: '001', title: 'ERP AI-first para MYPES peruanas', status: 'VALIDATION', detail: 'ERP multitenant con facturas, boletas, guías de remisión, inventario, autenticación y control por roles. Genera y firma XML/UBL; la integración con servicios de prueba de SUNAT ha sido verificada para facturas.', evidence: 'SPRING BOOT · POSTGRESQL · CERTIFICADOS Y REGISTROS CIFRADOS · SISTEMA INTERNO DE PRUEBAS', roadmap: 'En desarrollo: métricas, alertas y harness de consultas empresariales controladas.' },
  { number: '002', title: 'IA contextualizada para educación', status: 'FIELD TESTED', detail: 'Servidor local de IA educativa para contextos con conectividad limitada. Implementa RAG para incorporar materiales por curso y responder consultas utilizando conocimiento seleccionado por docentes. El prototipo funciona sin internet y su propuesta fue presentada ante el Ministerio de Educación del Perú.', evidence: 'VALIDACIÓN DE CAMPO · 30 ESTUDIANTES · 1 JORNADA · 2024 · REGISTRO DE CUENTAS Y CONSULTAS', roadmap: null },
  { number: '003', title: 'IA conversacional local', status: 'PROTOTYPE', detail: 'Prototipo funcional desarrollado en Python para interactuar por texto y voz. Mantiene la continuidad de la conversación y puede operar con modelos locales o servicios externos.', evidence: 'PROTOTIPO FUNCIONAL · INTERACCIÓN POR VOZ · PRUEBA DE EJECUCIÓN', roadmap: null },
];

export default function Home() {
  return (
    <main>
      <header className="status-bar">
        <a className="brand" href="#profile" aria-label="RGS_DEV, inicio"><span className="brand-rgs">RGS</span><span className="brand-separator">_</span><span className="brand-dev">DEV</span></a>
        <p className="system-label">INDEPENDENT BUILDER / SOFTWARE + APPLIED AI</p>
        <a className="availability" href="https://www.linkedin.com/in/roger-ito-0a5b19325/" target="_blank" rel="noreferrer"><i /> CONNECT</a>
      </header>

      <section className="hero section" id="profile">
        <div className="section-meta hero-meta"><span>01 / PROFILE</span><span>LOCATION: LIMA, PE</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">ENTREPRENEUR · SOFTWARE · APPLIED AI</p>
            <h1>Roger Ito,<span style={{ display: 'block', fontSize: '0.48em', lineHeight: 1.05, letterSpacing: '-0.06em', marginTop: '0.16em' }}>emprendedor con enfoque técnico en IA aplicada.</span></h1>
            <p className="lede">Estudiante de Ingeniería de Tecnologías de la Información y Sistemas en la Universidad ESAN. Trabajo de forma independiente entre software, contexto y experiencias humano–máquina.</p>
            <div className="hero-actions"><a className="action primary" href="#capabilities">Ver capacidades <span>↓</span></a><a className="action" href="https://github.com/ANIM-OS" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a className="action" href="https://www.linkedin.com/in/roger-ito-0a5b19325/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a></div>
          </div>
          <aside className="identity-media" aria-label="Retrato profesional de Roger Ito">
            <Image src={assetPath('/roger-ito-portrait-v1.png')} alt="Roger Ito, emprendedor técnico en IA aplicada" width={1122} height={1402} priority sizes="(max-width: 740px) 300px, 25vw" />
            <div className="media-corner top-left" /><div className="media-corner top-right" /><div className="media-corner bottom-left" /><div className="media-corner bottom-right" />
            <div className="portrait-meta"><p>ROGER ITO</p><span>CEO · AITO SYSTEM S.A.C.</span></div>
          </aside>
        </div>
        <div className="runtime-line" aria-hidden="true"><span>&gt; current_focus</span><strong>IA con contexto. Decisiones claras.</strong><b>_</b></div>
      </section>

      <section className="signal-strip" aria-label="Áreas de enfoque">
        <div className="signal-track">
          <div className="signal-content">{focusAreas.map((area) => <span className="signal-item" key={area}>{area}<b>·</b></span>)}</div>
          <div className="signal-content" aria-hidden="true">{focusAreas.map((area) => <span className="signal-item" key={area}>{area}<b>·</b></span>)}</div>
        </div>
      </section>

      <section className="section capabilities" id="capabilities">
        <div className="section-meta"><span>02 / CAPABILITIES</span><span>TECHNICAL BASE</span></div>
        <div className="section-intro"><h2>Ingeniería práctica para llevar una idea desde el problema hasta un sistema funcional.</h2><p>Mi base combina desarrollo de software, IA aplicada y operaciones. La uso para diseñar, construir y validar productos de forma independiente.</p></div>
        <dl className="capability-list">{capabilities.map(([term, description]) => <div key={term} className="capability-row"><dt>{term}</dt><dd>{description}</dd><span aria-hidden="true">↗</span></div>)}</dl>
      </section>

      <section className="section approach" id="approach">
        <div className="section-meta"><span>03 / APPROACH</span><span>PRODUCT + SYSTEMS THINKING</span></div>
        <div className="approach-grid"><h2>La IA aporta valor cuando entiende el trabajo que hay alrededor.</h2><div><p>Mi interés no está solo en el modelo: está en el contexto, los datos, la experiencia de uso y las decisiones que convierten una capacidad técnica en una herramienta confiable.</p><p>Construyo con una mentalidad de producto: partir de un problema real, reducir fricción y diseñar sistemas que las personas puedan comprender y usar.</p><p className="mono-note">[ problem / context / product / execution ]</p></div></div>
      </section>

      <section className="section work" id="work">
        <div className="section-meta"><span>04 / SELECTED WORK</span><span>PROJECT LOG</span></div>
        <p className="work-intro">Proyectos donde he explorado, construido y validado sistemas de contexto, conocimiento e interacción. Cada registro podrá ampliarse con capturas, video y documentación anonimizada.</p>
        <div className="project-list">{projects.map((project) => <article className="project-entry" key={project.number}>
          <div className="project-row"><p className="project-number">{project.number}</p><div><h3>{project.title}</h3><p>{project.detail}</p>{project.evidence && <p className="project-evidence">{project.evidence}</p>}{project.roadmap && <p className="project-roadmap">{project.roadmap}</p>}</div><span className="project-status">{project.status}</span></div>
          {project.number === '002' && <div className="project-gallery" aria-label="Capturas anonimizadas del sistema educativo">
            <div className="gallery-meta"><span>SYSTEM EVIDENCE</span><span>ANONYMIZED UI CAPTURES</span></div>
            <div className="gallery-grid">
              <figure><Image src={assetPath('/projects/education-knowledge-graph-anonymized.png')} alt="Grafo de conocimiento independiente para un curso de programación" width={3840} height={1930} sizes="(max-width: 740px) 100vw, 44vw" /><figcaption><span>01</span> Cursos y grafos de conocimiento independientes</figcaption></figure>
              <figure><Image src={assetPath('/projects/education-session-anonymized.png')} alt="Interfaz de una sesión conversacional del sistema educativo local" width={3840} height={1930} sizes="(max-width: 740px) 100vw, 44vw" /><figcaption><span>02</span> Sesiones, modelos locales y consultas contextualizadas</figcaption></figure>
            </div>
            <p className="gallery-proof">COURSES · DOCUMENT INGESTION · KNOWLEDGE GRAPH · RETRIEVAL · LOCAL MODELS</p>
          </div>}
        </article>)}</div>
      </section>

      <section className="section credentials">
        <div className="section-meta"><span>05 / FOUNDATION</span><span>ENGINEERING + BUSINESS CONTEXT</span></div>
        <div className="credential-grid">
          <div>
            <div className="credential-heading"><div className="credential-marks credential-marks--education"><Image src={assetPath('/credentials/esan-university.png')} alt="Universidad ESAN" width={447} height={447} /></div><p className="eyebrow">EDUCATION</p></div>
            <h3>Ingeniería de Tecnologías de la Información y Sistemas</h3><p>Universidad ESAN · Ingeniería en un entorno con fuerte vínculo con gestión y negocios.</p>
          </div>
          <div>
            <div className="credential-heading"><div className="credential-marks"><Image src={assetPath('/credentials/ccna.png')} alt="Cisco CCNA" width={512} height={512} /><Image src={assetPath('/credentials/fortinet-certified-associate-transparent.png')} alt="Fortinet Certified Associate en Cybersecurity" width={590} height={591} /><Image src={assetPath('/credentials/red-hat-linux-fundamentals.png')} alt="Red Hat Academy, Linux Fundamentals" width={482} height={485} /><Image src={assetPath('/credentials/red-hat-podman-course.png')} alt="Red Hat Academy, Introduction to Containers with Podman" width={482} height={485} /></div><p className="eyebrow">COMPLEMENTARY</p></div>
            <h3>Infraestructura, seguridad y operación</h3><p>CCNA · Fortinet Certified Associate en Cybersecurity · Red Hat Academy: Linux Fundamentals y Containers with Podman · Aprendizaje continuo en escalabilidad.</p>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact"><div className="section-meta"><span>06 / CONTACT</span><span>LET&apos;S CONNECT</span></div><h2>¿Te gustaría automatizar? Hablemos.</h2><p>Me interesa conectar con personas, empresas e instituciones que quieran explorar productos y sistemas de IA aplicada.</p><div className="hero-actions"><a className="contact-link" href="https://www.linkedin.com/in/roger-ito-0a5b19325/" target="_blank" rel="noreferrer">Conectar en LinkedIn <span>↗</span></a><a className="contact-link" href="https://github.com/ANIM-OS" target="_blank" rel="noreferrer">Ver GitHub <span>↗</span></a></div></section>
      <footer><span>© 2026 RGS_DEV</span><span>BUILT WITH INTENTION</span><a href="#profile">BACK TO TOP ↑</a></footer>
    </main>
  );
}
