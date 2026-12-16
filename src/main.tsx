import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/red-hat-mono';
import '@fontsource/major-mono-display';

import './styles/globals.css';
import './styles/page.css';
import './styles/articlePage.css';
import './styles/linksPage.css';
import './styles/aboutPage.css';
import './styles/musicPage.css';
import './styles/papersPage.css';
import './styles/chatPage.css';
import './styles/swatchPage.css';
import './components/terminalBootup.css';
import './components/commandline.css';
import './components/HomePage.css';
import './components/articleElements.css';
import './components/appBar.css';
import './components/UISwitch.css';

import App from './App';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
