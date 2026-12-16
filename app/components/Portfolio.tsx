"use client";
import { useEffect, useState, useRef } from "react";
import {
  Download,
  FolderOpen,
  Sun,
  Moon,
  MapPin,
  Menu,
  X,
  CodeXml,
  Network,
  BrainCircuit,
  Workflow,
  Blocks,
  Database,
  Mail,
  GraduationCap,
  Check,
  Plus,
  Eye,
  ChevronUp,
} from "lucide-react";
import d from "../data/profile.json";
import { Projects } from "./Projects";
import icons from "../data/icons.json";

const sections = [
  "Início",
  "Sobre",
  "Projetos",
  "Experiência",
  "Tecnologias",
  "Formação",
  "Contato",
];
const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const specialties = [
  "Desenvolvimento Full Stack",
  "Desenvolvimento de APIs",
  "Inteligência Artificial",
  "Integração de sistemas",
  "Automação de processos",
  "Sistemas ERP",
];
const logos: Record<string, string> = icons;
function Logo({ name }: { name: string }) {
  return logos[name] ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d={logos[name]} />
    </svg>
  ) : (
    <CodeXml />
  );
}
function Social() {
  return (
    <>
      <a href={d.github} target="_blank" rel="noreferrer">
        <Logo name="GitHub" />
        GitHub
      </a>
      <a href={d.linkedin} target="_blank" rel="noreferrer">
        <Logo name="LinkedIn" />
        LinkedIn
      </a>
    </>
  );
}
function CV() {
  return (
    <a className="cv" download href={d.pdf}>
      <Download />
      Baixar currículo
    </a>
  );
}
function Header() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    const items = Array.from(document.querySelectorAll("section"));
    function scroll() {
      const end =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 3;
      setActive(
        end
          ? "contato"
          : items
              .filter(
                (el) => el.getBoundingClientRect().top <= innerHeight * 0.32,
              )
              .pop()?.id || "inicio",
      );
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap">
        <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
          <b>LG</b>Leonardo Gabriel
        </a>
        <button
          className="menu"
          ref={toggle}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {sections.map((s) => (
            <a
              key={s}
              href={"#" + slug(s)}
              aria-current={active === slug(s) ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {s}
            </a>
          ))}
          <CV />
        </nav>
        <button
          aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
          onClick={() => {
            const theme = dark ? "light" : "dark";
            document.documentElement.dataset.theme = theme;
            setDark(!dark);
            try {
              localStorage.setItem("theme", theme);
            } catch {}
          }}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <CV />
      </div>
    </header>
  );
}
export function Portfolio() {
  return (
    <>
      <a className="skip" href="#inicio">
        Ir para o conteúdo
      </a>
      <Header />
      <main>
        <section id="inicio">
          <div className="wrap hero">
            <div className="intro">
              <span className="status">
                Disponível para oportunidades remotas
              </span>
              <h1>
                <small>Olá, eu sou</small>Leonardo <em>Gabriel</em>.
              </h1>
              <h2>{d.role}</h2>
              <p>
                {d.intro} Desenvolvo aplicações web e soluções que facilitam o
                trabalho de equipes comerciais, administrativas e operacionais.
              </p>
              <div className="actions">
                <a className="primary" href="#projetos">
                  <FolderOpen />
                  Ver projetos
                </a>
                <CV />
              </div>
              <div className="social">
                <Social />
                <span>
                  <MapPin />
                  {d.city}
                </span>
              </div>
            </div>
            <div className="portrait">
              <img
                src="/leonardo.webp"
                width="900"
                height="1322"
                alt="Leonardo Gabriel"
                fetchPriority="high"
              />
              <i aria-hidden="true" />
            </div>
          </div>
        </section>
        <section id="sobre">
          <div className="wrap split">
            <div>
              <h2>Sobre mim</h2>
              <p>
                Trabalho com tecnologia há cerca de 10 anos. Sou técnico em
                Informática e cursei Ciência da Computação na UFMT, onde comecei
                a desenvolver para a web. Desde então, trabalhei com sistemas
                governamentais, aplicações empresariais, bancos de dados e
                infraestrutura.
              </p>
              <p>
                Hoje sou desenvolvedor Full Stack e responsável pela TI da Norte
                Sul Sementes. Converso com quem usa o sistema, defino a solução
                e acompanho cada etapa, do código à manutenção em produção.
              </p>
              <p>
                Também uso IA no desenvolvimento de software e crio agentes que
                consultam dados e conectam sistemas por meio de APIs.
              </p>
            </div>
            <div className="special">
              <h3>Especialidades</h3>
              {[CodeXml, Network, BrainCircuit, Blocks, Workflow, Database].map(
                (Icon, i) => (
                  <div key={i}>
                    <span>
                      <Icon />
                    </span>
                    {specialties[i]}
                  </div>
                ),
              )}
            </div>
          </div>
        </section>
        <Projects />
        <section id="experiencia">
          <div className="wrap">
            <h2>Experiência profissional</h2>
            {d.jobs.map(([company, role, date, text]) => (
              <article className="job" key={date}>
                <strong>{date}</strong>
                <div>
                  <h3>{role}</h3>
                  <b>{company}</b>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="tecnologias">
          <div className="wrap">
            <h2>Tecnologias e competências</h2>
            <h3>Principais competências</h3>
            <div className="chips">
              {[
                "API REST",
                "Inteligência Artificial",
                "React",
                "Node.js",
                "TypeScript",
                "IA generativa",
                specialties[1],
                specialties[0],
                specialties[3],
                specialties[4],
              ].map((t) => (
                <span key={t}>
                  {t.includes("IA ") || t.includes("Inteligência") ? (
                    <BrainCircuit />
                  ) : (
                    <Logo name={t} />
                  )}
                  {t}
                </span>
              ))}
            </div>
            <p>
              Outras ferramentas e técnicas que usei em projetos ou estudei, por
              área.
            </p>
            <div className="areas">
              {Object.entries(d.skills).map(([group, list]) => (
                <details key={group}>
                  <summary>
                    <Logo name={list.split(", ")[0]} />
                    {group}
                    <Plus />
                  </summary>
                  <div className="chips">
                    {list.split(", ").map((t) => (
                      <span key={t}>
                        {logos[t] && <Logo name={t} />}
                        {t}
                      </span>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="formacao">
          <div className="wrap split">
            <div>
              <h2>Formação acadêmica</h2>
              {d.education.map(([a, b, c]) => (
                <article key={a}>
                  <h3>
                    <GraduationCap />
                    {a}
                  </h3>
                  <p>
                    {b}
                    <br />
                    {c}
                  </p>
                </article>
              ))}
              <h3>Idiomas</h3>
              <p>{d.languages.join(" · ")}</p>
            </div>
            <div>
              <h3>Cursos e certificações</h3>
              {d.courses.map((c) => (
                <div className="course" key={c}>
                  <Check />
                  {c}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="contato">
          <div className="wrap split">
            <div>
              <h2>Vamos conversar?</h2>
              <p>Disponível para trabalho remoto · Jaciara, MT — Brasil</p>
              <div className="actions">
                <CV />
                <a href={d.pdf} target="_blank" rel="noreferrer">
                  <Eye />
                  Visualizar currículo
                </a>
              </div>
            </div>
            <div className="links">
              <a href={"mailto:" + d.email}>
                <Mail />
                {d.email}
              </a>
              <a href={d.whatsapp}>
                <Logo name="WhatsApp" />
                {d.phone}
              </a>
              <div className="social">
                <Social />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        © 2026 Leonardo Gabriel
        <a href="#inicio">
          Voltar ao topo
          <ChevronUp />
        </a>
      </footer>
    </>
  );
}
