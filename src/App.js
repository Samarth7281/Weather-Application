import './App.css';
import React, { useState } from 'react'
import axios from 'axios';
import { useEffect } from 'react';
import WeatherState from './components/context/WeatherState';
import WeatherSearch from './components/WeatherSearch';
import Weather from './components/Weather';
import backgroundImage from './bg.webp';

function App() {

  const [location,setLocation] = useState('');

  return (
    <WeatherState location={location}>
      <div className="main-container" style={{backgroundImage: `url(${backgroundImage})`,backgroundSize: 'cover'}}>
        <WeatherSearch onSearch={(location)=> setLocation(location)}/>
        <Weather/>
      </div>
    </WeatherState>
  );
}

export default App;
