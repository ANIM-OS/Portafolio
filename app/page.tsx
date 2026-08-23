const capabilities = [
  ['LANGUAGES', 'Python · Java · JavaScript'],
  ['WEB & APIs', 'HTML · CSS · Spring Boot · APIs'],
  ['AI SYSTEMS', 'RAG · IA local · Context engineering · CUDA'],
  ['OPERATIONS', 'Git · Podman · Podman Compose'],
  ['IN PROGRESS', 'Kubernetes · IaC · DevOps'],
];

const projects = [
  { number: '001', title: 'ERP AI-first para MYPES peruanas', status: 'IN PROGRESS', detail: 'Una capa inteligente para simplificar la gestión administrativa y financiera: comprobantes, proveedores, métricas y fechas importantes.' },
  { number: '002', title: 'IA contextualizada para educación', status: '2024', detail: 'Sistema orientado a ampliar el contexto disponible para docentes en instituciones educativas de zonas rurales.' },
  { number: '003', title: 'IA conversacional local', status: 'PROTOTYPE', detail: 'Exploración de interacción conversacional, conocimiento estructurado y ejecución local con Python.' },
];

export default function Home() {
  return (
    <main>
      <header className="status-bar">
        <a className="brand" href="#profile" aria-label="Roger Ito, inicio">RI<span>_</span></a>
        <p className="system-label">PROFILE / SYSTEMS + APPLIED AI</p>
        <a className="availability" href="https://www.linkedin.com/in/roger-ito-0a5b19325/" target="_blank" rel="noreferrer"><i /> CONNECT</a>
      </header>

      <section className="hero section" id="profile">
        <div className="section-meta hero-meta"><span>01 / PROFILE</span><span>LOCATION: LIMA, PE</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">STUDENT · BUILDER · APPLIED AI</p>
            <h1>Construyo software y sistemas de IA para problemas reales.</h1>
            <p className="lede">Soy Roger Ito, estudiante de Ingeniería de Tecnologías de la Información y Sistemas en la Universidad ESAN. Trabajo de forma independiente entre software, contexto y experiencias humano–máquina.</p>
            <div className="hero-actions"><a className="action primary" href="#capabilities">Ver capacidades <span>↓</span></a><a className="action" href="https://www.linkedin.com/in/roger-ito-0a5b19325/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a></div>
          </div>
          <aside className="identity-media" aria-label="Espacio reservado para fotografía de perfil">
            <div className="media-corner top-left" /><div className="media-corner top-right" /><div className="media-corner bottom-left" /><div className="media-corner bottom-right" />
            <p>PROFILE IMAGE</p><span>UPLOAD / PORTRAIT_01</span>
          </aside>
        </div>
        <div className="runtime-line" aria-hidden="true"><span>&gt; current_focus</span><strong>context-aware systems</strong><b>_</b></div>
      </section>

      <section className="signal-strip" aria-label="Áreas de enfoque"><div>PYTHON <span>·</span> CONTEXT ENGINEERING <span>·</span> LOCAL AI <span>·</span> SOFTWARE SYSTEMS <span>·</span> HUMAN–MACHINE INTERACTION <span>·</span> PYTHON <span>·</span> CONTEXT ENGINEERING <span>·</span></div></section>

      <section className="section capabilities" id="capabilities">
        <div className="section-meta"><span>02 / CAPABILITIES</span><span>TECHNICAL BASE</span></div>
        <div className="section-intro"><h2>Una base técnica construida para conectar ideas con sistemas funcionales.</h2><p>Mi foco está en ingeniería de IA aplicada, con fundamentos de desarrollo, ejecución local e infraestructura para llevar prototipos hacia productos reales.</p></div>
        <dl className="capability-list">{capabilities.map(([term, description]) => <div key={term} className="capability-row"><dt>{term}</dt><dd>{description}</dd><span aria-hidden="true">↗</span></div>)}</dl>
      </section>

      <section className="section approach" id="approach">
        <div className="section-meta"><span>03 / APPROACH</span><span>HOW I THINK</span></div>
        <div className="approach-grid"><h2>La inteligencia no vive solamente en el modelo.</h2><div><p>Me interesa el sistema completo: el contexto que recibe una IA, el conocimiento que puede consultar, los límites que necesita y cómo una persona entiende sus respuestas.</p><p>Diseño herramientas que buscan ser claras, controlables y útiles dentro de los procesos reales de quienes las utilizan.</p><p className="mono-note">[ context / knowledge / interaction / execution ]</p></div></div>
      </section>

      <section className="section work" id="work">
        <div className="section-meta"><span>04 / SELECTED WORK</span><span>PROJECT LOG</span></div>
        <p className="work-intro">Proyectos seleccionados que respaldan mi forma de construir. Podrán ampliarse con capturas, video y documentación anonimizada.</p>
        <div className="project-list">{projects.map((project) => <article className="project-row" key={project.number}><p className="project-number">{project.number}</p><div><h3>{project.title}</h3><p>{project.detail}</p></div><span className="project-status">{project.status}</span></article>)}</div>
        <div className="evidence-slot" aria-label="Espacio reservado para evidencia visual de proyectos"><div className="evidence-top"><span>EVIDENCE / OPTIONAL</span><span>IMAGE · VIDEO · DOCUMENT</span></div><div className="evidence-mark">+</div><p>Espacio reservado para una captura, video o documento anonimizado.</p></div>
      </section>

      <section className="section credentials">
        <div className="section-meta"><span>05 / FOUNDATION</span><span>EDUCATION + INFRASTRUCTURE</span></div>
        <div className="credential-grid"><div><p className="eyebrow">EDUCATION</p><h3>Ingeniería de Tecnologías de la Información y Sistemas</h3><p>Universidad ESAN</p></div><div><p className="eyebrow">COMPLEMENTARY</p><h3>Redes, seguridad e instalación</h3><p>Certificaciones Cisco · Fortinet NSE 3</p></div></div>
      </section>

      <section className="contact section" id="contact"><div className="section-meta"><span>06 / CONTACT</span><span>OPEN TO CONNECT</span></div><h2>Construyamos algo con contexto.</h2><p>Abierto a conectar con personas, empresas e instituciones interesadas en software e IA aplicada.</p><a className="contact-link" href="https://www.linkedin.com/in/roger-ito-0a5b19325/" target="_blank" rel="noreferrer">Conectar en LinkedIn <span>↗</span></a></section>
      <footer><span>© 2026 ROGER ITO</span><span>BUILT WITH INTENTION</span><a href="#profile">BACK TO TOP ↑</a></footer>
    </main>
  );
}
