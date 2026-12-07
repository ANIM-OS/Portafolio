import Image from 'next/image';
import { assetPath } from './asset-path';
import { ProjectExplorer } from './project-explorer';
import { SiteNavigation } from './site-navigation';

const githubUrl = 'https://github.com/ANIM-OS';
const linkedinUrl = 'https://www.linkedin.com/in/roger-ito-0a5b19325/';

const capabilities = [
  ['Lenguajes aplicados en proyectos', 'Python · SQL'],
  ['IA aplicada en proyectos', 'Function Calling · RAG · GraphRAG · vLLM'],
  ['Datos e infraestructura', 'PostgreSQL · pgvector · Qdrant · Linux · Git · Podman'],
  ['Formación y proyectos académicos web', '.NET Core · Vue.js · Quasar · JavaScript · TypeScript · REST APIs · JWT'],
  ['Formación en desarrollo móvil', 'Kotlin · Android Studio · Jetpack Compose · Room · SQLite · Firebase · Supabase'],
  ['Lenguajes en formación académica', 'Java'],
  ['Intereses y aprendizaje', 'Arquitectura de software · agentes de IA · Context Engineering · MCP · ingeniería de sistemas · DevOps'],
];

const timeline = [
  ['2024', 'IA contextualizada para educación', 'Prueba de campo con 30 estudiantes.'],
  ['2025', 'AITO SYSTEM S.A.C.', 'La empresa fue proveedora tecnológica de la Universidad Nacional del Altiplano de Puno.'],
  ['Diciembre de 2025', 'Ponencia sobre IA aplicada', 'Capacitación universitaria virtual.'],
  ['Junio de 2026', 'Primer puesto en EdHack #RetoHigherED', 'Reconocimiento de equipo con Copiloto SINEACE.'],
  ['2026', 'Eventia, VoxLocal y ERP Perú', 'Proyectos de desarrollo web, IA local y gestión tributaria.'],
  ['Diciembre de 2026', 'Universidad ESAN', '7.º ciclo cursado y formación en desarrollo web y móvil.'],
];

function HarnessArchitecture() {
  return (
    <figure className="harness-canvas" id="approach">
      <figcaption className="harness-head">Cómo creo un agente especializado</figcaption>
      <div className="harness-grid">
        <dl className="harness-column harness-inputs">
          <div><dt>Context Assembly</dt><dd>Instrucciones, consulta y fuentes</dd></div>
          <div><dt>State &amp; Memory</dt><dd>Estado e historial de sesión</dd></div>
        </dl>
        <div className="harness-core">
          <div className="core-ring">
            <strong>Agent Loop</strong>
            <span>Modelo + orquestación</span>
          </div>
        </div>
        <dl className="harness-column harness-outputs">
          <div><dt>Tool Registry</dt><dd>Herramientas y entradas disponibles</dd></div>
          <div><dt>Execution Runtime</dt><dd>Ejecución y retorno de resultados</dd></div>
        </dl>
      </div>
      <dl className="harness-footer">
        <div><dt>Control</dt><dd>Límites y puntos de aprobación</dd></div>
        <div><dt>Observabilidad</dt><dd>Trazas y revisión de resultados</dd></div>
      </dl>
    </figure>
  );
}

export default function Home() {
  return (
    <div className="portfolio-page">
      <a className="skip-link" href="#profile">Saltar al contenido</a>
      <SiteNavigation />
      <main>
        <section className="hero section" id="profile" tabIndex={-1}>
          <div className="hero-atmosphere" aria-hidden="true" />
          <div className="hero-kicker"><p>Lima, Perú</p></div>
          <h1>Roger Ito Gutierrez</h1>
          <p className="hero-role">Desarrollador de software e IA aplicada</p>
          <p className="hero-subtitle">Estudio Ingeniería de Tecnologías de la Información y Sistemas en la Universidad ESAN. Desarrollo soluciones de software y agentes de IA con un enfoque de aprendizaje continuo.</p>
          <div className="hero-actions">
            <a className="action primary" href="#work">Ver proyectos <span aria-hidden="true">↓</span></a>
            <a className="action" href={githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a className="action" href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
          <HarnessArchitecture />
        </section>

        <section className="approach section" id="about" tabIndex={-1}>
          <div className="approach-grid">
            <div>
              <h2>Sobre mí</h2>
              <p>Me interesan la inteligencia artificial aplicada y los sistemas de información. Mi formación combina proyectos personales y universitarios con experiencia empresarial.</p>
              <blockquote>Me interesa cómo la voz y el lenguaje natural están cambiando la forma de interactuar con el software. Quiero especializarme en construir sistemas que puedan encargarse de tareas concretas con autonomía y pedir confirmación cuando haga falta.</blockquote>
            </div>
            <div className="work-method">
              <h3>Cómo trabajo</h3>
              <ol>
                <li>Comprendo el problema y las necesidades de quienes usarán la solución.</li>
                <li>Identifico los requisitos, el proceso de trabajo y los datos necesarios.</li>
                <li>Diseño e implemento una solución.</li>
                <li>Realizo pruebas y valido su funcionamiento.</li>
                <li>Identifico limitaciones y oportunidades de mejora.</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="work section" id="work" tabIndex={-1}>
          <div className="section-heading">
            <h2>Proyectos destacados</h2>
          </div>
          <ProjectExplorer />
        </section>

        <section className="credentials section" id="experience" tabIndex={-1}>
          <div className="section-heading"><h2>Trayectoria profesional</h2></div>
          <article className="career-summary">
            <p className="entry-date">2025 – Actualidad</p>
            <h3>AITO SYSTEM S.A.C.</h3>
            <p><strong>Desarrollador de software y gestión empresarial.</strong> Desarrollo soluciones de software e IA aplicada y participo en actividades de capacitación universitaria. En 2025 la empresa fue proveedora de bienes y servicios tecnológicos para la Universidad Nacional del Altiplano de Puno.</p>
          </article>
          <ol className="timeline">
            {timeline.map(([date, title, description]) => (
              <li key={title}>
                <p className="entry-date">{date}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="credentials section" id="recognition" tabIndex={-1}>
          <div className="section-heading"><h2>Premios y ponencias</h2></div>
          <div className="credential-grid">
            <div>
              <div className="credential-heading"><p>Junio de 2026</p></div>
              <h3>Primer puesto en EdHack #RetoHigherED</h3>
              <p>Integré el equipo ganador con Copiloto SINEACE, un prototipo de IA para la acreditación educativa. Participaron Aidea for Education, SINEACE y UTEC. La experiencia impulsó mi aprendizaje posterior en ingeniería de software e IA.</p>
              <a className="text-link" href="https://es.linkedin.com/posts/aidea-education_prototipos-retohighered-activity-7478245367176691712-NZV5" target="_blank" rel="noreferrer">Ver publicación de Aidea for Education <span aria-hidden="true">↗</span></a>
            </div>
            <div>
              <div className="credential-heading"><p>11 y 12 de diciembre de 2025 · Virtual</p></div>
              <h3>Inteligencia Artificial Aplicada</h3>
              <p>Fui ponente junto al Mg. Mark Calderon en una capacitación para la Universidad Nacional del Altiplano de Puno, organizada por AITO SYSTEM S.A.C.</p>
              <details className="technical-details">
                <summary>Temario general del evento</summary>
                <p>Integración de IA en el trabajo universitario, fundamentos de ingeniería en IA, casos reales, revisión bibliográfica, modelos conceptuales, bases de datos y construcción de software.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="capabilities section" id="capabilities" tabIndex={-1}>
          <div className="section-heading"><h2>Conocimientos técnicos</h2></div>
          <dl className="capability-list">
            {capabilities.map(([term, description]) => (
              <div className="capability-row" key={term}><dt>{term}</dt><dd>{description}</dd></div>
            ))}
          </dl>
        </section>

        <section className="credentials section" id="education" tabIndex={-1}>
          <div className="section-heading"><h2>Formación y certificaciones</h2></div>
          <div className="credential-grid">
            <div>
              <div className="credential-heading">
                <div className="credential-marks"><Image src={assetPath('/credentials/esan-university.png')} alt="" width={447} height={447} /></div>
                <p>Universidad ESAN</p>
              </div>
              <h3>Ingeniería de Tecnologías de la Información y Sistemas</h3>
              <p>En curso. 7.º ciclo cursado en diciembre de 2026.</p>
              <details className="technical-details">
                <summary>Formación reciente</summary>
                <p><strong>Web</strong> · .NET Core, REST APIs, JWT, scaffolding, gestión de secretos, Vue.js y Quasar.</p>
                <p><strong>Móvil</strong> · Android Studio, Kotlin, Jetpack Compose, Room, SQLite, Firebase y Supabase.</p>
              </details>
            </div>
            <div>
              <div className="credential-heading">
                <div className="credential-marks">
                  <Image src={assetPath('/credentials/fortinet-certified-associate-transparent.png')} alt="" width={590} height={591} />
                  <Image src={assetPath('/credentials/red-hat-linux-fundamentals.png')} alt="" width={482} height={485} />
                  <Image src={assetPath('/credentials/red-hat-podman-course.png')} alt="" width={482} height={485} />
                </div>
                <p>Formación complementaria</p>
              </div>
              <h3>Certificación y cursos</h3>
              <p><strong>Certificación Fortinet</strong> · Fortinet Certified Associate in Cybersecurity.</p>
              <p><strong>Cursos de Red Hat Academy</strong> · Linux Fundamentals e Introduction to Containers with Podman.</p>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact" tabIndex={-1}>
          <div className="contact-orb" aria-hidden="true" />
          <div className="contact-inner">
            <h2>Contacto</h2>
            <p>Me interesa colaborar en proyectos de software e IA aplicada y seguir aprendiendo en equipo.</p>
            <div className="hero-actions">
              <a className="action primary" href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              <a className="action" href={githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer><span>© 2026 RGS_DEV</span><span>Software e IA aplicada</span><a href="#profile">Volver al inicio ↑</a></footer>
    </div>
  );
}
