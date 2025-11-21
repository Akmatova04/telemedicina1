

import { Routes, Route } from 'react-router-dom';
import './App.css';


import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import Doctors from './components/Doctors.jsx';
import Consultation from './components/Consultation.jsx';
import Services from './components/Services.jsx';
import DoctorProfile from './components/DoctorProfile.jsx';
import Reviews from './components/Reviews'; 

const HomePage = () => (
  <>
    <Hero />
    <Doctors />
    <Consultation />
    <Services />
    <Reviews />
  </>
);

function App() {
  return (
    <div className="App">
    
      <Header /> 
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/doctors/:id" element={<DoctorProfile />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;