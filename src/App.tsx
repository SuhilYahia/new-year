import React from 'react';
import { AppShell } from './app/AppShell';
import { ExperienceProvider } from './context/ExperienceContext';

export const App: React.FC = () => {
  return (
    <ExperienceProvider>
      <AppShell />
    </ExperienceProvider>
  );
};

export default App;
