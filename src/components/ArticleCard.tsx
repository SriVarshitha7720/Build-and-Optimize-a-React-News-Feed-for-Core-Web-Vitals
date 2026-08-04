import type { Article } from '../mockData';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard = ({ article }: ArticleCardProps) => {
  return (
    <article className="article-card">
      <div className="card-image-wrapper">
        {/* Fix 3: Added width and height attributes to prevent CLS */}
        <img className="thumbnail" src={article.thumbnailUrl} alt={article.title} width={300} height={200} />
      </div>
      
      <div className="card-body">
        <div className="card-meta">
          <span className="card-category">NEWS</span>
          <span className="card-date">
            {new Date(article.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        </div>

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
          <div className="author-info">
            <span className="author-name">{article.author.name}</span>
            <span className="author-role">Staff Writer</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
