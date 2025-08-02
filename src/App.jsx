import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Header from './components/Header';
import RegistrationForm from './components/RegistrationForm';
import ScheduleTable from './components/ScheduleTable';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      < Header />
      <div className="main-content">
        <RegistrationForm />
        <ScheduleTable />
        <FAQ />
      </div>
      <Footer />
    </>
  );
}

export default App;
