import "./App.css";
import About from "./components/About";
import Contact from "./components/Contact";
import Features from "./components/Features";
import FloatingImage from "./components/FloatingImage";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import './index.css';


const App = () => {
  return (
    <main className="realtive min-h-screen max-w-screen w-dvw overflow-x-hidden">
      <Nav/>
      <Hero />
      <About />
      <Features />
      <FloatingImage />
      <Contact />
      <Footer />
    </main>
  );
};

export default App;
