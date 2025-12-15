import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./About.css";

export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <section className="about-hero">
          <div className="about-header">
            <h2 className="text-center">About Component</h2>
          </div>
          <div className="about-columns">
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
