
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="button-group">
        <Link to="/bai1" className="home-button">
          Bài 1
        </Link>
        <Link to="/bai2" className="home-button">
          Bài 2
        </Link>
        <Link to="/bai3" className="home-button">
          Bài 3
        </Link>
      </div>
    </div>
  );
};

export default Home;