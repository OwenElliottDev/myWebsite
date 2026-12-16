import { useParams } from 'react-router';
import { ArticleBlock, HeroImage } from '@/components/articleElements';
import articleData from '@/utils/articleData';
import NotFound from './notFound';

const articleContent = import.meta.glob<string>('../articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const Article = () => {
  const { slug = '' } = useParams();
  const article = articleData.get(slug);
  const content = articleContent[`../articles/${slug}.md`];

  if (!article || !content) return <NotFound />;

  return (
    <div>
      <HeroImage imageURL={article.displayImageURL} />
      <div className="article">
        <ArticleBlock>{content}</ArticleBlock>
      </div>
    </div>
  );
};

export default Article;
