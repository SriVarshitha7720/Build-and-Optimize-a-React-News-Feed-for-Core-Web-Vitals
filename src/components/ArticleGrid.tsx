import { articles } from '../mockData';
import ArticleCard from './ArticleCard';

const ArticleGrid = () => {
  // Fix 5: Use native array sort to eliminate lodash dependency and reduce bundle size
  const sortedArticles = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="article-grid">
      {sortedArticles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
};

export default ArticleGrid;
