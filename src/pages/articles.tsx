import articleData, { ArticleMetadata } from '@/utils/articleData';
import { ArticleCard } from '@/components/cards';
import React from 'react';

const Articles = () => {
  const articleMetadatas: ArticleMetadata[] = Array.from(articleData.values());

  return (
    <div className="page">
      <div className="page-inner">
        <header className="page-header">
          <h1>Articles</h1>
        </header>
        <div className="article-list">
          {articleMetadatas.map((metadata) => (
            <ArticleCard key={metadata.route} article={metadata} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Articles;
