// src/components/ArticleCard.tsx
import React from 'react';
import { Article } from '../mockData';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard = ({ article }: ArticleCardProps) => {
  return (
    <article className="article-card">
      {/* Anti-Pattern: Thumbnail lacks width/height attributes, causing CLS */}
      <img src={article.thumbnailUrl} alt={article.title} />
      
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
          {/* Anti-Pattern: Avatar lacks width/height attributes, causing CLS */}
          <img 
            className="author-avatar" 
            src={article.author.avatarUrl} 
            alt={article.author.name} 
          />
          <span className="author-name">{article.author.name}</span>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
