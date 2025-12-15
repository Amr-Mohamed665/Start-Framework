  import "./Home.css";
  import Navbar from "../../components/Navbar/Navbar";
  import Footer from "../../components/Footer/Footer";
  import avataaars from "../../assets/images/avataaars.svg";

  export default function Home() {
    return (
      <>
        <Navbar />
        <main>
          <section className="home-hero">
            <img src={avataaars} alt="Centered" />
            <div className="home-header">
              <h2 className="text-center">START FRAMEWORK</h2>
            </div>
            <p className="home-subtitle">Graphic Artist . Web Designer . Illustrator</p>
          </section>
        </main>

        <Footer />
      </>
    );
  }
