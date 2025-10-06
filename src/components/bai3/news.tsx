import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Article } from '../../types/news';
import './news.css';
import { Link } from 'react-router-dom';

const News = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get('https://api.spaceflightnewsapi.net/v4/articles/?limit=10');
        setArticles(response.data.results);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) return <p>Đang tải tin tức...</p>;

  return (
    <>
      <Link to="/" className="back-to-home-btn">
        &#8592;
      </Link>
      <div className="container">
        <h1>Tin tức</h1>
        <div className="news-list">
          {articles.map((article) => (
            <div key={article.id} className="news-card">
              <img src={article.image_url} alt={article.title} className="news-image" />
              <div className="news-content">
                <h2>{article.title}</h2>
                <p>{article.summary}</p>
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  Đọc thêm tại {article.news_site}
                </a>
                <p className="news-date">
                  Ngày đăng: {new Date(article.published_at).toLocaleDateString('vi-VN')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default News;