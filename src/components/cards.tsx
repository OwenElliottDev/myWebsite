import { Link } from 'react-router';
import React from 'react';
import { ArticleMetadata } from '@/utils/articleData';
import { ProjectMetadata } from '@/utils/projectData';

export const ArticleCard = ({ article }: { article: ArticleMetadata }) => (
  <Link to={`/${article.route}`} className="card">
    <div className="card-image">
      <img src={article.displayImageURL} alt="" loading="lazy" />
    </div>
    <div className="card-body">
      <h3 className="card-title">{article.title}</h3>
      <p className="card-text">{article.summary}</p>
      <div className="card-footer">
        {article.tags.split(', ').map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </Link>
);

export const ProjectCard = ({ project }: { project: ProjectMetadata }) => (
  <a href={project.link} target="_blank" rel="noopener noreferrer" className="card project-card">
    <div className="card-body">
      <h3 className="card-title">{project.title}</h3>
      <p className="card-text">{project.summary}</p>
      <div className="card-footer">
        <span className="project-card-cta">
          View on GitHub <span aria-hidden>↗</span>
        </span>
      </div>
    </div>
  </a>
);
