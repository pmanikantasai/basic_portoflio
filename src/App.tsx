import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GitHubStats from './components/GitHubStats';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgressBar from './components/UI/ScrollProgressBar';
import BackgroundBlobs from './components/UI/BackgroundBlobs';
import LoadingScreen from './components/UI/LoadingScreen';

function App() {
  return (
    <ThemeProvider>
      {/* Dynamic Visual Loading Intro screen */}
      <LoadingScreen />
      
      {/* Page scroll indicator tracker */}
      <ScrollProgressBar />

      {/* Main container */}
      <div className="relative min-h-screen bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text overflow-hidden select-none">
        
        {/* Floating color meshes */}
        <BackgroundBlobs />

        {/* Global sticky navigation menu */}
        <Navbar />

        {/* Dynamic section blocks */}
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <GitHubStats />
          <Experience />
          <Education />
          <Certifications />
          <Contact />
        </main>

        {/* Visual page footer */}
        <Footer />
        
      </div>
    </ThemeProvider>
  );
}

export default App;
