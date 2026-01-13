import { Home } from "./home";
import { About } from "./about";
import { Contact } from "./contact";

export const Main = () => {
    return (
        <>
            <section id="home" className="page-section">
                <Home/>
            </section>
            <section id="about" className="page-section">
                <About/>
            </section>
            <section id="contact" className="page-section">
                <Contact/>
            </section>
        </>
    )
};


