import Link from 'next/link';
import WorkflowDemo from '../../workflow-demo';
import { notFound } from 'next/navigation';
import { projects, publicLink } from '../../content.mjs';

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find(candidate => candidate.slug === slug);
  return project ? { title: project.title, description: project.intro } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find(candidate => candidate.slug === slug);
  if (!project) notFound();

  const repo = publicLink(process.env[project.envKey] || project.repository, ['github.com']);
  return (
    <article>
      <section className="hero project-hero">
        <Link href="/#projects" className="back">← All projects</Link>
        <p className="kicker">{project.area} · n8n portfolio demo</p>
        <h1>{project.title}</h1>
        <p className="lede">{project.intro}</p>
        <div className="actions"><a className="button" href="#demo">Try demo</a>
        {repo && <a className="button" href={repo}>View source on GitHub ↗</a>}</div>
      </section>
      <WorkflowDemo slug={slug} hasGroq={Boolean(project.groq)} />
      <section className="section" id="workflow">
        <h2>How the n8n workflow works</h2>
        <ol className="flow">{project.steps.map(step => <li key={step}>{step}</li>)}</ol>
        <div className="detail-grid">
          <div><h3>What it demonstrates</h3><ul>{project.supports.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div><h3>Scope</h3><p>{project.boundary}</p></div>
        </div>
        {project.groq && <div>
          <h3>Optional GroqCloud integration</h3>
          <p>{project.groq.description}</p>
          {repo && <p><a href={`${repo.replace(/\/$/, '')}#${project.groq.setupAnchor}`}>GroqCloud setup on GitHub ↗</a></p>}
        </div>}
        <p><a href={`/workflow-evidence/${slug}.png`}>View screenshot from the local n8n run ↗</a></p>
      </section>
    </article>
  );
}
