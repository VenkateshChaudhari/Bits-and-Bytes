import { useState } from 'react';
import { CITY_OPTIONS, ROLE_OPTIONS, SERVICE_OPTIONS } from './data/siteData';
import Navbar from './components/navbar/Navbar';
import Hero from './components/Hero';
import Services from './components/services/Services';
import Process from './components/Process';
import Projects from './components/Projects';
import About from './components/About';
import Team from './components/Team';
import Careers from './components/Careers';
import ContactHub from './components/contact/ContactHub';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  const [activeTab, setActiveTab] = useState('contact');
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [selectedCity, setSelectedCity] = useState(CITY_OPTIONS[0]);
  const [selectedRole, setSelectedRole] = useState('');
  const [bio, setBio] = useState('');
  const [alert, setAlert] = useState(null);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setAlert(null);
  };

  const handleSelectService = (title) => {
    setSelectedService(title);
    setActiveTab('contact');
    setAlert(null);
    scrollToContact();
  };

  const handleSelectCity = (city) => {
    setSelectedCity(city);
    setActiveTab('contact');
    setAlert(null);
    scrollToContact();
  };

  const handleApplyRole = (role) => {
    const matched = ROLE_OPTIONS.find((opt) =>
      role.toLowerCase().includes(opt.label.toLowerCase().split(' ')[0])
    );
    setSelectedRole(matched ? matched.value : 'General Application / Resume');
    if (!bio.trim()) {
      setBio(`Applying for: ${role}`);
    }
    setActiveTab('careers');
    setAlert(null);
    scrollToContact();
  };

  return (
    <>
      <Navbar
        onOpenFormTab={handleTabChange}
        onSelectService={handleSelectService}
        onSelectCity={handleSelectCity}
      />

      <main>
        <Hero onOpenFormTab={handleTabChange} onSelectService={handleSelectService} />
        <Services onSelectService={handleSelectService} />
        <Process />
        <Projects onOpenFormTab={handleTabChange} />
        <About />
        <Team onOpenFormTab={handleTabChange} />
        <Careers onApplyRole={handleApplyRole} />
        <ContactHub
          activeTab={activeTab}
          onTabChange={handleTabChange}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
          selectedRole={selectedRole}
          onRoleChange={setSelectedRole}
          bio={bio}
          onBioChange={setBio}
          alert={alert}
          onAlert={setAlert}
          onClearAlert={() => setAlert(null)}
        />
      </main>

      <Footer
        onOpenFormTab={handleTabChange}
        onSelectService={handleSelectService}
        onSelectCity={handleSelectCity}
      />
      <BackToTop />
    </>
  );
}
