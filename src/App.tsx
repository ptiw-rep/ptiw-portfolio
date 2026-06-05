import { useEffect, useState } from 'react';
import { Header } from './components/header';
import { HeroSection } from './components/sections/hero';
import { AboutMeSection } from './components/sections/about-me';
import { WorkExperienceSection } from './components/sections/work-experience';
import { ProjectsSection } from './components/sections/projects';
import { EducationSection } from './components/sections/education';
import { Footer } from './components/footer';
import { StructuredDataPerson } from './components/seo/structured-data';

type Theme = 'light' | 'dark';

export function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') {
      return 'light';
    }

    const storedTheme = window.localStorage.getItem('theme');
    if (storedTheme === 'dark' || storedTheme === 'light') {
      return storedTheme;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header theme={theme} onThemeToggle={toggleTheme} />
      <HeroSection />
      <AboutMeSection />
      <WorkExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <Footer />
      <StructuredDataPerson />
    </div>
  );
}