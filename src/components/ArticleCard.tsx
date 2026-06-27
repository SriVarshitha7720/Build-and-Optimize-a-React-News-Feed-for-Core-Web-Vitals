import type { Article } from '../mockData';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard = ({ article }: ArticleCardProps) => {
  return (
    <article className="article-card">
      {/* Fix 3: Added width and height attributes to prevent CLS */}
      <img src={article.thumbnailUrl} alt={article.title} width={300} height={200} />
      
      <div className="card-body">
        <span className="card-date">
          {new Date(article.date).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })}
        </span>
        <h3 className="card-title">{article.title}</h3>
        <p className="card-excerpt">{article.excerpt}</p>
        
        <div className="author-row">
          {/* Fix 3: Added width and height attributes to prevent CLS */}
          <img 
            className="author-avatar" 
            src={article.author.avatarUrl} 
            alt={article.author.name} 
            width={40}
            height={40}
          />
          <span className="author-name">{article.author.name}</span>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
