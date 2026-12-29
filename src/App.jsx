import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './sections/Home.jsx';
import Services from './sections/Services.jsx';
import Resume from './sections/Resume.jsx';
import Projects from './sections/Projects.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
    return (
        <>
            <Navbar />
            <main>
                <Home />
                <Services />
                <Resume />
                <Projects />
                <Contact />
                <section id="blog" aria-label="Blog"></section>
            </main>
            <Footer />
        </>
    );
}
