
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home/Home';
import Weather from './components/bai1/Weather';
import StudentList from './components/bai2/StudentList';
import StudentDetail from './components/bai2/StudentDetail';
import News from './components/bai3/news';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bai1" element={<Weather />} />
          <Route path="/bai2" element={<StudentList />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/bai3" element={<News />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;