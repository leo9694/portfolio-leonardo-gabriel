import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Shrink,
  X,
  Images,
  CodeXml,
  ZoomIn,
} from "lucide-react";
import { projects, github } from "../data/profile.json";

const categories = [
  "Todos",
  "Desenvolvimento Web",
  "APIs e Integrações",
  "Inteligência Artificial",
  "Aplicativos",
  "Jogos",
];
type Project = (typeof projects)[number];
const src = (name: string) => "/projects/" + name + ".webp";

function Gallery({ project, close }: { project: Project; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const [index, setIndex] = useState(0);
  const [large, setLarge] = useState(false);
  const [zoom, setZoom] = useState(false);
  const slides = Object.entries(project.images);
  const [name, caption] = slides[index];
  function move(step: number) {
    setIndex((i) => (i + slides.length + step) % slides.length);
    setZoom(false);
  }
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-name"
      className={large ? "expanded" : ""}
      onCancel={(e) => {
        e.preventDefault();
        if (large) {
          setLarge(false);
          setZoom(false);
        } else close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
    >
      <div className="sheet">
        <div className="bar">
          <h2 id="project-name">{project.title}</h2>
          <button
            aria-label={large ? "Mostrar detalhes" : "Ampliar galeria"}
            onClick={() => {
              setLarge(!large);
              setZoom(false);
            }}
          >
            {large ? <Shrink /> : <Expand />}
          </button>
          <button aria-label="Fechar" onClick={close}>
            <X />
          </button>
        </div>
        <div
          className={"stage " + (zoom ? "zoom" : "")}
          onTouchStart={(e) => (start.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const diff = start.current - e.changedTouches[0].clientX;
            if (!zoom && Math.abs(diff) > 55) move(Math.sign(diff));
          }}
        >
          <button
            aria-label={zoom ? "Reduzir imagem" : "Ampliar imagem"}
            onClick={() => (large ? setZoom(!zoom) : setLarge(true))}
          >
            <img src={src(name)} alt={caption} />
          </button>
        </div>
        <div className="controls">
          {slides.length > 1 && (
            <button aria-label="Imagem anterior" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
          )}
          <span aria-live="polite">
            {caption} · {index + 1}/{slides.length}
          </span>
          {slides.length > 1 && (
            <button aria-label="Próxima imagem" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          )}
        </div>
        {!large && (
          <div className="details">
            <h3>Contexto</h3>
            <p>{project.problem}</p>
            <h3>Solução e minha participação</h3>
            <p>{project.solution}</p>
            <h3>Funcionalidades</h3>
            <ul>
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h3>Desafio técnico</h3>
            <p>{project.challenge}</p>
            <h3>Tecnologias</h3>
            <p>{project.stack}</p>
            <a
              className="primary"
              href={github + "/" + project.repo}
              target="_blank"
              rel="noreferrer"
            >
              <CodeXml />
              Ver no GitHub
            </a>
          </div>
        )}
      </div>
    </dialog>
  );
}

export function Projects() {
  const [filter, setFilter] = useState(0);
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <section id="projetos">
      <div className="wrap">
        <h2>Projetos em destaque</h2>
        <div className="filters">
          {categories.map((label, i) => (
            <button
              key={label}
              aria-pressed={filter === i}
              onClick={() => setFilter(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="cards">
          {projects
            .filter((p) => !filter || p.filters.includes(filter))
            .map((p) => (
              <article key={p.repo}>
                <button
                  className="cover"
                  aria-label={"Ver detalhes de " + p.title}
                  onClick={() => setSelected(p)}
                >
                  <img
                    loading="lazy"
                    src={src(Object.keys(p.images)[0])}
                    alt={Object.values(p.images)[0]}
                  />
                  <span>
                    <Images />
                    {Object.keys(p.images).length}
                  </span>
                </button>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.solution}</p>
                  <small>{p.stack.split(", ").slice(0, 4).join(" · ")}</small>
                  <div className="actions">
                    <button onClick={() => setSelected(p)}>
                      <ZoomIn />
                      Ver detalhes
                    </button>
                    <a
                      href={github + "/" + p.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <CodeXml />
                      Código
                    </a>
                  </div>
                </div>
              </article>
            ))}
        </div>
        {selected && (
          <Gallery project={selected} close={() => setSelected(null)} />
        )}
      </div>
    </section>
  );
}
