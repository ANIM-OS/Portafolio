'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { assetPath } from './asset-path';

const projects = [
  {
    id: 'eventia',
    title: 'Eventia',
    year: '2026',
    status: 'Proyecto académico',
    category: 'Desarrollo web e inteligencia artificial',
    tone: 'blue',
    detail: 'En equipo construimos una plataforma de eventos con backend .NET y frontend Quasar (Vue.js). Incluye reservas sin sobreventa, entradas con códigos QR de un solo uso y control de aforo en tiempo real.',
    contribution: 'Desarrollé el frontend e implementé el agente de IA que busca eventos, compara opciones por presupuesto y guía la compra mediante lenguaje natural.',
    technologies: '.NET Core · Vue.js · Quasar · REST APIs · JWT · Function Calling · RAG',
  },
  {
    id: 'voxlocal',
    title: 'VoxLocal',
    year: '2026',
    status: 'Prototipo funcional',
    category: 'Inteligencia artificial local',
    tone: 'lavender',
    detail: 'Desarrollé un asistente de voz para entornos con poca o ninguna conectividad. Reconoce, interpreta y responde al audio de forma local, genera voz en streaming y conserva la memoria durante la sesión. Permite interrumpir las respuestas y detectar cuándo hablas sin una palabra de activación.',
    technologies: 'Python · faster-whisper · Kokoro TTS · Silero VAD · modelo local de 30B',
  },
  {
    id: 'erp-peru',
    title: 'ERP Perú',
    year: '2026',
    status: 'En validación',
    category: 'Software empresarial y sistemas tributarios',
    tone: 'blue',
    detail: 'Proyecto personal de gestión comercial y tributaria para MYPE peruanas. Se instala localmente y admite una empresa por instalación. Lo desarrollo para aprender sobre arquitectura de software y procesos contables, tributarios y empresariales.',
    evidence: 'Validé la emisión de boletas y facturas en el entorno de pruebas de SUNAT. El proyecto sigue en validación.',
    technologies: 'Java · Spring Boot · PostgreSQL · React · TypeScript · Podman Compose',
  },
  {
    id: 'educacion',
    title: 'IA contextualizada para educación',
    year: '2024',
    status: 'Prueba de campo',
    category: 'Inteligencia artificial aplicada a la educación',
    tone: 'coral',
    detail: 'El equipo construyó un sistema de consulta de materiales educativos para entornos con conectividad limitada. Recupera información de cada curso y utiliza modelos de lenguaje locales para responder.',
    contribution: 'Diseñé y desarrollé la interfaz gráfica, implementé microservicios independientes por curso e integré la consulta con GraphRAG y los modelos locales.',
    evidence: 'En la prueba de campo de 2024 participaron 30 estudiantes. Se registraron cuentas y consultas durante una jornada.',
    technologies: 'GraphRAG · BGE-M3 · vLLM · modelos locales de 27B · microservicios',
  },
];

function ProjectTechnicalDetails({ projectId, technologies }: { projectId: string; technologies: string }) {
  return (
    <details className="technical-details">
      <summary>Detalles técnicos</summary>
      <p><strong>Tecnologías del proyecto</strong> · {technologies}</p>
      {projectId === 'voxlocal' && (
        <figure className="voice-flow">
          <figcaption>Procesamiento de voz en local</figcaption>
          <ol>
            <li>Audio</li><li>Reconocimiento (STT)</li><li>Modelo local (LLM)</li><li>Síntesis (TTS)</li><li>Respuesta de voz</li>
          </ol>
        </figure>
      )}
      {projectId === 'erp-peru' && (
        <dl className="technical-list">
          <div><dt>Operaciones implementadas</dt><dd>Ventas y compras, gestión de inventario y kardex valorizado. Emisión de facturas y boletas validada en pruebas.</dd></div>
          <div><dt>Otras operaciones del alcance</dt><dd>Notas de crédito y débito, guías de remisión y Resumen Diario, con estado de validación por confirmar.</dd></div>
          <div><dt>Arquitectura</dt><dd>Monolito modular con outbox transaccional, idempotencia y seguridad por filas (RLS) en PostgreSQL. Despliegue con Podman Compose.</dd></div>
          <div><dt>Integración tributaria</dt><dd>Comprobantes UBL 2.1 con firma digital, comunicación directa con SUNAT y procesamiento de la constancia de recepción (CDR).</dd></div>
        </dl>
      )}
    </details>
  );
}

function ProjectGallery() {
  return (
    <div className="project-gallery">
      <div className="gallery-proof"><span>Capturas del sistema</span><span>Datos anonimizados</span></div>
      <div className="gallery-grid">
        <figure>
          <Image src={assetPath('/projects/education-knowledge-graph-anonymized.png')} alt="Grafo de conocimiento de un curso de programación" width={3840} height={1930} sizes="(max-width: 740px) 100vw, 44vw" />
          <figcaption>Grafo de conocimiento por curso</figcaption>
        </figure>
        <figure>
          <Image src={assetPath('/projects/education-session-anonymized.png')} alt="Interfaz de una sesión de consulta de materiales del curso" width={3840} height={1930} sizes="(max-width: 740px) 100vw, 44vw" />
          <figcaption>Sesión de consulta con un modelo local</figcaption>
        </figure>
      </div>
    </div>
  );
}

export function ProjectExplorer() {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <div className="project-list">
      {projects.map((project) => {
        const isOpen = activeProject === project.id;
        const detailsId = `${project.id}-details`;

        return (
          <motion.article
            layout={!reduceMotion}
            transition={{ layout: { type: 'tween', duration: 0.24, ease: 'easeInOut' } }}
            className={`project-card ${project.tone}`}
            key={project.id}
          >
            <h3>
              <button
                className="project-summary"
                type="button"
                onClick={() => setActiveProject(isOpen ? null : project.id)}
                aria-expanded={isOpen}
                aria-controls={detailsId}
              >
                <span className="project-summary-meta">
                  <span className="project-index">{project.year}</span>
                  <span className="project-status">{project.status}</span>
                </span>
                <span className="project-toggle" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                <span className="project-summary-title">{project.title}</span>
              </button>
            </h3>
            <div id={detailsId} inert={!isOpen}>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="project-expanded"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeInOut' }}
                  >
                    <div className="project-copy">
                      <p className="project-category">{project.category}</p>
                      <p>{project.detail}</p>
                      {project.contribution && <p><strong>Mi contribución</strong> · {project.contribution}</p>}
                      {project.evidence && <p><strong>Evidencia</strong> · {project.evidence}</p>}
                      <ProjectTechnicalDetails projectId={project.id} technologies={project.technologies} />
                    </div>
                    {project.id === 'educacion' && <ProjectGallery />}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
