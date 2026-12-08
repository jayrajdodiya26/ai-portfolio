import Link from 'next/link';
import { projects, publicLink } from './content.mjs';

const claudeCertification = {
  title: 'Claude Certified Developer - Foundations',
  issuer: 'Anthropic',
  url: 'https://www.credly.com/badges/906c7ddc-b7ce-41a8-8afe-754a13966c60',
};

export default function Home() {
  const links = [
    ['GitHub', publicLink(process.env.PORTFOLIO_GITHUB || 'https://github.com/jayrajdodiya26', ['github.com'])],
    ['LinkedIn', publicLink(process.env.PORTFOLIO_LINKEDIN, ['linkedin.com', 'www.linkedin.com'])],
  ].filter(([, url]) => url);

  return (
    <>
      <section className="hero">
        <p className="kicker">Software engineering · Applied AI</p>
        <h1>Jayraj Dodiya</h1>
        <p className="lede">I’m a Claude Certified Developer who builds enterprise web applications and prototypes AI workflows for business teams.</p>
        <div className="actions">
          <a className="button" href="#projects">Explore projects <span aria-hidden="true">↘</span></a>
          {links.map(([label, url]) => <a key={label} href={url}>{label}</a>)}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <h2>AI workflow demos</h2>
          <p>Try three business workflows with sample data. No sign-in needed.</p>
        </div>
        <div className="cards">
          {projects.map(project => (
            <article className="card" key={project.slug}>
              <p className="kicker">{project.area}{project.groq && " · GroqCloud integration"}</p>
              <h3>{project.title}</h3>
              <p>{project.intro}</p>
              <div className="card-actions">
                <Link className="button" href={`/projects/${project.slug}/#demo`}>Try demo<span className="sr-only"> for {project.title}</span></Link>
                <Link href={`/projects/${project.slug}/#workflow`}>How it works<span className="sr-only"> for {project.title}</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section detail-grid" id="experience">
        <div className="section-heading"><h2>Professional experience</h2></div>
        <div>
          <h3>Software Engineer · Codal Inc.</h3>
          <p className="muted">July 2021 – Present</p>
          <p>I lead frontend architecture for enterprise projects, translate client requirements into implementation plans, and mentor junior engineers. My work spans healthcare, finance and CRM, with React, Next.js and TypeScript.</p>
          <p>I use AI-assisted tools for rapid prototyping and debugging in my software delivery work.</p>
        </div>
      </section>

      <section className="section detail-grid" id="learning">
        <div className="section-heading"><h2>Learning journey</h2></div>
        <div>
          <h3>From frontend architecture to AI solutions</h3>
          <p>Working with global clients taught me to understand how a team works before designing a solution. I’m applying that approach to AI workflows with explicit review points, traceable inputs and reproducible outputs.</p>
          <h3>Certification</h3>
          <p>{claudeCertification.title} · {claudeCertification.issuer}</p>
          <p className="muted">Issued <time dateTime="2026-11-30">November 30, 2026</time> · Expires <time dateTime="2027-11-30">November 30, 2027</time></p>
          <p><a href={claudeCertification.url}>Verify certification on Credly</a></p>
          <h3>Education</h3>
          <p>Bachelor of Engineering, Computer Engineering · Gujarat Technological University, 2020</p>
        </div>
      </section>
    </>
  );
}
