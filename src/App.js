// src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/header';
import Footer from './components/footer';
import Slider from './components/slider';
import Content from './components/content';
import Content1 from './components/content1';
import Login from './components/login';
import Registr from './components/registr';
import Profil_content from './components/profil_content';
import Poisk from './components/poisk';
import Poisk_content from './components/poisk_content';
import Info from './components/info';
import LookingForHome from './components/lookingForHome.jsx';
import { AnimalProvider } from './components/animalContext';
import AnimalDetail from './components/animalDetail';
import EndpointDiscovery from './components/EndpointDiscovery';
import ApiTest from './components/ApiTest'; // Добавляем импорт ApiTest

function App() {
  return (
    <AnimalProvider>
      <div>
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <Content1 />
              <Slider />
              <Content showButton={true} /> 
            </>
          } />
          
          <Route path="/search" element={
            <>
              <Poisk_content /> 
              <Poisk />
            </>
          } />
          
          <Route path="/looking-for-home" element={
            <LookingForHome /> 
          } />
          
          <Route path="/add-pet" element={<Info />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registr />} />
          <Route path="/profile" element={<Profil_content />} />
          <Route path="/animal/:id" element={<AnimalDetail />} />
          <Route path="/api-test" element={<ApiTest />} /> 
          <Route path="/discover" element={<EndpointDiscovery />} />{/* Добавляем маршрут для теста API */}
        </Routes>
        <Footer />
      </div>
    </AnimalProvider>
  );
}

export default App;