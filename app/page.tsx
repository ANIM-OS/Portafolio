import Image from 'next/image';

const assetPath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;

const capabilities = [
  ['LENGUAJES', 'Python · Java · JavaScript'],
  ['DESARROLLO WEB Y APIs', 'HTML · CSS · Tailwind CSS · Spring Boot · REST APIs · JSON'],
  ['DATOS', 'SQL · PostgreSQL · SQL Server · pgvector'],
  ['INTELIGENCIA ARTIFICIAL', 'RAG · IA local · Context engineering · CUDA · PyTorch · vLLM · Qdrant · MCP'],
  ['INFRAESTRUCTURA Y PRUEBAS', 'Linux · Git · Podman · Podman Compose · pytest'],
  ['EN APRENDIZAJE', 'Kubernetes · IaC · DevOps'],
];

const focusAreas = ['PYTHON', 'PYTORCH', 'vLLM', 'RAG', 'CONTEXT ENGINEERING', 'MCP', 'POSTGRESQL', 'PGVECTOR', 'QDRANT', 'SPRING BOOT', 'REST APIs', 'PODMAN', 'LINUX', 'DESARROLLO DE PRODUCTOS'];

const projects = [
  { number: '001', title: 'ERP para mypes peruanas', status: 'EN VALIDACIÓN', detail: 'Sistema de gestión para micro y pequeñas empresas peruanas. Permite administrar comprobantes e inventario para múltiples empresas, con autenticación y acceso por roles. Genera y firma comprobantes en formato XML/UBL; el envío de facturas se ha verificado en los servicios de prueba de SUNAT.', evidence: 'SPRING BOOT · POSTGRESQL · CERTIFICADOS Y REGISTROS CIFRADOS · SISTEMA INTERNO DE PRUEBAS', roadmap: 'En desarrollo: métricas, alertas y un entorno de pruebas para consultas empresariales con IA y acceso controlado a los datos.' },
  { number: '002', title: 'IA contextualizada para educación', status: 'PRUEBA DE CAMPO', detail: 'Sistema de IA para entornos educativos con conectividad limitada. Responde consultas a partir de materiales seleccionados por docentes y organizados por curso, mediante recuperación de información (RAG). El prototipo funciona sin internet. La propuesta fue presentada ante el Ministerio de Educación del Perú.', evidence: 'PRUEBA DE CAMPO · 30 ESTUDIANTES · UNA JORNADA EN 2024 · REGISTRO DE CUENTAS Y CONSULTAS', roadmap: null },
  { number: '003', title: 'Asistente conversacional con ejecución local opcional', status: 'PROTOTIPO', detail: 'Asistente desarrollado en Python para conversar por texto y voz. Conserva el contexto de la conversación y permite utilizar modelos locales o servicios externos. Cuenta con un prototipo funcional y una prueba de ejecución.', evidence: 'PYTHON · TEXTO Y VOZ · MODELOS LOCALES O SERVICIOS EXTERNOS', roadmap: null },
];

export default function Home() {
  return (
    <main>
      <header className="status-bar">
        <a className="brand" href="#profile" aria-label="RGS_DEV, inicio"><span className="brand-rgs">RGS</span><span className="brand-separator">_</span><span className="brand-dev">DEV</span></a>
        <p className="system-label">DESARROLLO DE SOFTWARE / IA APLICADA</p>
        <a className="availability" href="https://www.linkedin.com/in/roger-ito-0a5b19325/" target="_blank" rel="noreferrer"><i /> CONTACTO</a>
      </header>

      <section className="hero section" id="profile">
        <div className="section-meta hero-meta"><span>01 / PERFIL</span><span>LIMA, PERÚ</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">EMPRENDIMIENTO · SOFTWARE · IA APLICADA</p>
            <h1>Roger Ito</h1>
            <p className="lede">Estudiante de Ingeniería de Tecnologías de la Información y Sistemas en la Universidad ESAN. Trabajo de forma independiente entre software, contexto y experiencias humano–máquina.</p>
            <div className="hero-actions"><a className="action primary" href="#work">Ver proyectos <span>↓</span></a><a className="action" href="https://github.com/ANIM-OS" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a className="action" href="https://www.linkedin.com/in/roger-ito-0a5b19325/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a></div>
          </div>
          <aside className="identity-media" aria-label="Retrato profesional de Roger Ito">
            <Image src={assetPath('/roger-ito-portrait-v1.png')} alt="Roger Ito, emprendedor y desarrollador de software e IA aplicada" width={1122} height={1402} priority sizes="(max-width: 740px) 300px, 25vw" />
            <div className="media-corner top-left" /><div className="media-corner top-right" /><div className="media-corner bottom-left" /><div className="media-corner bottom-right" />
            <div className="portrait-meta"><p>ROGER ITO</p><span>CEO · AITO SYSTEM S.A.C.</span></div>
          </aside>
        </div>
        <div className="runtime-line" aria-hidden="true"><span>&gt; enfoque_actual</span><strong>Software e IA para necesidades concretas.</strong><b>_</b></div>
      </section>

      <section className="signal-strip" aria-label="Áreas de enfoque">
        <div className="signal-track">
          <div className="signal-content">{focusAreas.map((area) => <span className="signal-item" key={area}>{area}<b>·</b></span>)}</div>
          <div className="signal-content" aria-hidden="true">{focusAreas.map((area) => <span className="signal-item" key={area}>{area}<b>·</b></span>)}</div>
        </div>
      </section>

      <section className="section work" id="work">
        <div className="section-meta"><span>02 / PROYECTOS</span><span>DESARROLLO Y PRUEBAS</span></div>
        <p className="work-intro">Proyectos de gestión empresarial, educación e interacción conversacional. En cada caso presento su funcionamiento actual, las pruebas realizadas y, cuando corresponde, los próximos pasos.</p>
        <div className="project-list">{projects.map((project) => <article className="project-entry" key={project.number}>
          <div className="project-row"><p className="project-number">{project.number}</p><div><h3>{project.title}</h3><p>{project.detail}</p>{project.evidence && <p className="project-evidence">{project.evidence}</p>}{project.roadmap && <p className="project-roadmap">{project.roadmap}</p>}</div><span className="project-status">{project.status}</span></div>
          {project.number === '002' && <div className="project-gallery" aria-label="Capturas anonimizadas del sistema educativo">
            <div className="gallery-meta"><span>CAPTURAS DEL SISTEMA</span><span>DATOS ANONIMIZADOS</span></div>
            <div className="gallery-grid">
              <figure><Image src={assetPath('/projects/education-knowledge-graph-anonymized.png')} alt="Grafo de conocimiento independiente para un curso de programación" width={3840} height={1930} sizes="(max-width: 740px) 100vw, 44vw" /><figcaption><span>01</span> Cursos y grafos de conocimiento independientes</figcaption></figure>
              <figure><Image src={assetPath('/projects/education-session-anonymized.png')} alt="Interfaz de una sesión conversacional del sistema educativo local" width={3840} height={1930} sizes="(max-width: 740px) 100vw, 44vw" /><figcaption><span>02</span> Sesiones, modelos locales y consultas contextualizadas</figcaption></figure>
            </div>
            <p className="gallery-proof">CURSOS · CARGA DE DOCUMENTOS · GRAFOS DE CONOCIMIENTO · RECUPERACIÓN DE INFORMACIÓN · MODELOS LOCALES</p>
          </div>}
        </article>)}</div>
      </section>

      <section className="section capabilities" id="capabilities">
        <div className="section-meta"><span>03 / CAPACIDADES</span><span>BASE TÉCNICA</span></div>
        <div className="section-intro"><h2>Del problema a un sistema funcional.</h2><p>Combino desarrollo de software, IA aplicada e infraestructura para construir y probar herramientas. Estas son las tecnologías que utilizo y las áreas en las que continúo formándome.</p></div>
        <dl className="capability-list">{capabilities.map(([term, description]) => <div key={term} className="capability-row"><dt>{term}</dt><dd>{description}</dd><span aria-hidden="true">↗</span></div>)}</dl>
      </section>

      <section className="section approach" id="approach">
        <div className="section-meta"><span>04 / ENFOQUE</span><span>CÓMO TRABAJO</span></div>
        <div className="approach-grid"><h2>La IA aporta valor cuando responde a las necesidades de quienes la usan.</h2><div><p>Parto del problema y del proceso de trabajo. Defino qué información necesita el sistema, cómo interactuarán las personas con él y qué límites debe tener.</p><p>Con esa base, construyo y pruebo prototipos. Busco que cada herramienta sea comprensible, útil en su entorno y clara sobre lo que puede hacer.</p><p className="mono-note">[ problema / datos / desarrollo / pruebas ]</p></div></div>
      </section>

      <section className="section credentials">
        <div className="section-meta"><span>05 / FORMACIÓN</span><span>TECNOLOGÍA Y NEGOCIOS</span></div>
        <div className="credential-grid">
          <div>
            <div className="credential-heading"><div className="credential-marks credential-marks--education"><Image src={assetPath('/credentials/esan-university.png')} alt="Universidad ESAN" width={447} height={447} /></div><p className="eyebrow">FORMACIÓN UNIVERSITARIA</p></div>
            <h3>Ingeniería de Tecnologías de la Información y Sistemas</h3><p>Estudios en curso en la Universidad ESAN, con una formación que vincula tecnología, gestión y negocios.</p>
          </div>
          <div>
            <div className="credential-heading"><div className="credential-marks"><Image src={assetPath('/credentials/ccna.png')} alt="Cisco CCNA" width={512} height={512} /><Image src={assetPath('/credentials/fortinet-certified-associate-transparent.png')} alt="Fortinet Certified Associate en Cybersecurity" width={590} height={591} /><Image src={assetPath('/credentials/red-hat-linux-fundamentals.png')} alt="Red Hat Academy, Linux Fundamentals" width={482} height={485} /><Image src={assetPath('/credentials/red-hat-podman-course.png')} alt="Red Hat Academy, Introduction to Containers with Podman" width={482} height={485} /></div><p className="eyebrow">FORMACIÓN COMPLEMENTARIA</p></div>
            <h3>Infraestructura, seguridad y operación</h3><p>Certificaciones: CCNA y Fortinet Certified Associate en Cybersecurity.<br />Cursos de Red Hat Academy: Linux Fundamentals e Introduction to Containers with Podman.</p>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact"><div className="section-meta"><span>06 / CONTACTO</span><span>CONVERSEMOS</span></div><h2>¿Tienes un proyecto de software o IA en mente?</h2><p>Me interesa colaborar con personas, empresas e instituciones que busquen desarrollar y probar soluciones para necesidades concretas.</p><div className="hero-actions"><a className="contact-link" href="https://www.linkedin.com/in/roger-ito-0a5b19325/" target="_blank" rel="noreferrer">Hablemos por LinkedIn <span>↗</span></a><a className="contact-link" href="https://github.com/ANIM-OS" target="_blank" rel="noreferrer">Ver GitHub <span>↗</span></a></div></section>
      <footer><span>© 2026 RGS_DEV</span><span>SOFTWARE E IA APLICADA</span><a href="#profile">VOLVER AL INICIO ↑</a></footer>
    </main>
  );
}
