import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/header-hero.css';
import './styles/sections.css';
import './styles/hub.css';
import './styles/legal.css';
import PrivacyPolicyPage from './components/legal/PrivacyPolicyPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrivacyPolicyPage />
  </StrictMode>
);
