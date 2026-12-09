import About from "../pages/About";
import Achievement from "../pages/Achievement";
import AiTools from "../pages/ai-tools";
import Banner from "../pages/Banner";
import Certificates from "../pages/Certificates";
import Contact from "../pages/Contact";
import Experience from "../pages/Experience";
import Services from "../pages/Services";

const Home = () => {
    return (
        <main className="portfolio-page">
            <Banner />
            <Achievement />
            <div className="portfolio-background-journey" id="background">
                <About />
                <Services />
                <AiTools />
                <Experience />
                <Certificates />
            </div>
            <Contact />
        </main>
    );
};

export default Home;
