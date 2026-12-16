import React from 'react';
import { Link } from 'react-router';
import { FiArrowRight, FiGithub } from 'react-icons/fi';

import articleData from '@/utils/articleData';
import paperData from '@/utils/paperData';
import projectData from '@/utils/projectData';
import { ArticleCard, ProjectCard } from './cards';

const formatPaperDate = (date: string) =>
  new Date(date).toLocaleDateString('en-GB', { year: 'numeric', month: 'short' });

const HomePage = () => {
  const latestArticles = Array.from(articleData.values()).slice(0, 3);
  const latestPapers = Array.from(paperData.entries()).slice(0, 3);
  const latestProjects = Array.from(projectData.entries()).slice(0, 6);

  return (
    <div className="home-page">
      <section className="hero-section">
        <h1>Owen Elliott</h1>
        <p className="tagline">
          Solutions Architect &amp; ML Engineer specialising in Information Retrieval
        </p>
        <div className="hero-actions">
          <Link to="/articles" className="button button-primary">
            Read the articles <FiArrowRight aria-hidden />
          </Link>
          <a
            href="https://github.com/OwenElliottDev"
            target="_blank"
            rel="noopener noreferrer"
            className="button button-ghost"
          >
            <FiGithub aria-hidden /> GitHub
          </a>
        </div>
      </section>

      <section className="intro-section">
        <p>
          I am a solutions architect with experience building AI-powered systems that solve complex
          real-world problems. I have a diverse background ranging from simulation engines for
          mining operations to creating real-time multimodal personalization systems that serve
          millions of users daily.
        </p>
        <p>
          Currently, my focus is in information retrieval and vector search technologies. At Marqo,
          I built scalable multimodal search systems that power major eCommerce platforms, combining
          cutting-edge research in dense retrieval and multimodal representation learning with
          production-grade engineering. I actively contribute to the field through research on
          approximate nearest neighbor algorithms and vector search implementation.
        </p>
        <p>On this site you will find some of my articles, projects, and papers!</p>
      </section>

      <section className="content-section">
        <div className="section-header">
          <h2 className="section-title">Latest articles</h2>
          <Link to="/articles" className="section-link">
            View all <span>→</span>
          </Link>
        </div>
        <div className="articles-grid">
          {latestArticles.map((article) => (
            <ArticleCard key={article.route} article={article} />
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-header">
          <h2 className="section-title">Recent papers</h2>
          <Link to="/papers" className="section-link">
            View all <span>→</span>
          </Link>
        </div>
        <div className="papers-grid">
          {latestPapers.map(([key, paper]) => (
            <article key={key} className="card home-paper-card">
              <div className="home-paper-image">
                <img src={paper.displayImageURL} alt="" loading="lazy" />
              </div>
              <div className="card-body">
                <div className="paper-meta-row">
                  {paper.conference && <span className="paper-venue">{paper.conference}</span>}
                  <span>{formatPaperDate(paper.date)}</span>
                </div>
                <h3 className="card-title">{paper.title}</h3>
                <p className="card-text home-paper-abstract">{paper.abstract}</p>
                <div className="card-footer">
                  <a
                    href={paper.arxivURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-link"
                  >
                    arXiv
                  </a>
                  {paper.officialURL && (
                    <a
                      href={paper.officialURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-link"
                    >
                      Official
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <div className="section-header">
          <h2 className="section-title">Featured projects</h2>
          <a
            href="https://github.com/OwenElliottDev"
            target="_blank"
            rel="noopener noreferrer"
            className="section-link"
          >
            All projects <span>→</span>
          </a>
        </div>
        <div className="projects-grid">
          {latestProjects.map(([key, project]) => (
            <ProjectCard key={key} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
