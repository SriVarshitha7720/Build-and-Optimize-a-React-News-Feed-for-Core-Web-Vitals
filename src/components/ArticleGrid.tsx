// src/components/ArticleGrid.tsx
import React from 'react';
import _ from 'lodash'; // Anti-Pattern: Importing the entire lodash library
import { articles } from '../mockData';
import ArticleCard from './ArticleCard';

const ArticleGrid = () => {
  // Using lodash's orderBy for a simple sort operation
  const sortedArticles = _.orderBy(articles, ['date'], ['desc']);

  return (
    <div className="article-grid">
      {sortedArticles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
};

export default ArticleGrid;
