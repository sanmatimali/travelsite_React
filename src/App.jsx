import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Packages from './pages/Packages';
import PackageDetails from './pages/PackageDetails';
import BookingForm from './pages/BookingForm';
import NotFound from './pages/NotFound';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import Destinations from './pages/Destinations';
import DestinationDetails from './pages/DestinationDetails';
import Services from './pages/Services';
import Contact from './pages/Contact';
import "./firebase";
import SavePackages from './pages/SavePackages';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/packages/:id" element={<PackageDetails />} />
        <Route path="/booking/:id" element={<BookingForm />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destinations/:name" element={<DestinationDetails />} />
        <Route path="/contact" element={<Contact />} /> 
        <Route path="/save-packages" element={<SavePackages />} />
        <Route path="*" element={<NotFound />} /> 
      </Routes>
    </Router>
  );
}

export default App;
