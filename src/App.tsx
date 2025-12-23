import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAppStore } from '@store';
import { ThemeConfig } from '@app-types';
import { Background } from '@components';
import { getTheme } from '@utils';
import { trackAppOpened } from './google';

import Home from './pages/Home';
import NotFound from './pages/NotFound';

export default function App() {
  const { isDark } = useAppStore();
  const theme: ThemeConfig = getTheme(isDark);

  useEffect(() => {
    trackAppOpened();
  }, []);

  return (
    <BrowserRouter>
      <div className={`min-h-screen font-grotesk transition-colors duration-500 ${theme.appBg} text-sm md:text-base relative overflow-x-hidden pb-10`}>
        <Background isDark={isDark} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}