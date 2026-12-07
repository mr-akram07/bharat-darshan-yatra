import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import Home from './pages/Home';
import YatraPackages from './pages/YatraPackages';
import HeritageTours from './pages/HeritageTours';
import HeritageTourDetail from './pages/HeritageTourDetail';
import Departures from './pages/Departures';
import PackageDetail from './pages/PackageDetail';
import TempleInfo from './pages/TempleInfo';
import YatriGuide from './pages/YatriGuide';
import Gallery from './pages/Gallery';
import Offers from './pages/Offers';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/yatra-packages" element={<YatraPackages />} />
            <Route path="/heritage-tours" element={<HeritageTours />} />
            <Route path="/heritage-tours/:id" element={<HeritageTourDetail />} />
            <Route path="/departures" element={<Departures />} />
            <Route path="/package/:id" element={<PackageDetail />} />
            <Route path="/temple-info" element={<TempleInfo />} />
            <Route path="/yatri-guide" element={<YatriGuide />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
