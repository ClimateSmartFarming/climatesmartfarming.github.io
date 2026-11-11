// src/pages/NewsPage/NewsPage.tsx
import React from 'react';
import NewsIndex from '../../components/markdown/NewsIndex';
import { useSEO } from '../../hooks/useSEO';

const files = import.meta.glob('/src/content/news/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const NewsPage: React.FC = () => {
  useSEO({ title: 'News & Updates', description: 'The latest news, events, and updates from the Cornell Climate Smart Farming Program.', path: '/news' });
  return (
  <NewsIndex files={files} basePath="/news" />
);
};

export default NewsPage;