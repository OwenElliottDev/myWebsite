import paperData, { PaperMetadata } from '@/utils/paperData';
import React, { useState } from 'react';

const PaperDisplay = ({
  title,
  abstract,
  conference,
  date,
  displayImageURL,
  arxivURL,
  officialURL,
}: PaperMetadata) => {
  const [expandAbstract, setExpandAbstract] = useState(false);
  const truncatedAbstractLength = 300;
  const displayAbstract =
    !expandAbstract && abstract.length > truncatedAbstractLength
      ? abstract.substring(0, truncatedAbstractLength) + '...'
      : abstract;

  return (
    <article className="card paper-list-element">
      <div className="paper-list-image">
        <img src={displayImageURL} alt="" loading="lazy" />
      </div>
      <div className="paper-title-abstract">
        <div className="paper-meta-row">
          {conference && <span className="paper-venue">{conference}</span>}
          {date && (
            <span>
              {new Date(date).toLocaleDateString('en-GB', { year: 'numeric', month: 'long' })}
            </span>
          )}
        </div>
        <h3>{title}</h3>
        <p>{displayAbstract}</p>
        {abstract.length > truncatedAbstractLength && (
          <button
            type="button"
            className="paper-expand"
            onClick={() => setExpandAbstract(!expandAbstract)}
          >
            {expandAbstract ? 'Show Less' : 'Show More'}
          </button>
        )}
        <div className="paper-list-links">
          <a href={arxivURL} target="_blank" rel="noopener noreferrer" className="pill-link">
            arXiv
          </a>
          {officialURL && (
            <a href={officialURL} target="_blank" rel="noopener noreferrer" className="pill-link">
              Conference
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Papers = () => {
  const paperMetadatas: PaperMetadata[] = Array.from(paperData.values());

  return (
    <div className="page">
      <div className="page-inner">
        <header className="page-header">
          <h1>Papers</h1>
        </header>
        <div className="papers-list">
          {paperMetadatas.map((metadata: PaperMetadata, i: number) => (
            <PaperDisplay
              key={i.toString()}
              title={metadata.title}
              abstract={metadata.abstract}
              conference={metadata.conference}
              date={metadata.date}
              displayImageURL={metadata.displayImageURL}
              arxivURL={metadata.arxivURL}
              officialURL={metadata.officialURL}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Papers;
