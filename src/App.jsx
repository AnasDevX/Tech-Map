import { Routes, Route } from 'react-router-dom';
import { Header, Footer, ScrollToTop } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Tracks from './pages/Tracks.jsx';
import TrackPage from './pages/TrackPage.jsx';
import Languages from './pages/Languages.jsx';
import LanguagePage from './pages/LanguagePage.jsx';
import LanguageCompare from './pages/LanguageCompare.jsx';
import { Majors, MajorPage } from './pages/Majors.jsx';
import Quiz from './pages/Quiz.jsx';
import CompareTracks from './pages/CompareTracks.jsx';
import Projects from './pages/Projects.jsx';
import Saudi from './pages/Saudi.jsx';
import SearchPage from './pages/SearchPage.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <a href="#main" className="sr-only">تخطَّ إلى المحتوى</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tracks" element={<Tracks />} />
          <Route path="/tracks/:id" element={<TrackPage />} />
          <Route path="/languages" element={<Languages />} />
          <Route path="/languages/compare" element={<LanguageCompare />} />
          <Route path="/languages/:id" element={<LanguagePage />} />
          <Route path="/majors" element={<Majors />} />
          <Route path="/majors/:id" element={<MajorPage />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/compare" element={<CompareTracks />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/saudi" element={<Saudi />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
