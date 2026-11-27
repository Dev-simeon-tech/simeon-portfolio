import Header from "../../components/ui/header";
import Hero from "./hero";
import Navbar from "../../components/ui/navbar";
import Experience from "./experience";
import FeaturedProjects from "./featuredProjects";
import Stack from "./stack";
import LogoLoopContainer from "../../components/ui/logoLoopContainer";
import Contact from "./contact";
import Aurora from "../../components/ui/Aurora";

const Home = () => {
  return (
    <div className='lg:px-20 px-4 md:px-8 relative isolate overflow-x-hidden'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute left-1/2 top-0 -z-10 -translate-x-1/2'
        style={{ width: "100vw", height: "600px" }}
      >
        <Aurora
          colorStops={["#00c878", "#7cff67", "#00c878"]}
          amplitude={0.9}
          blend={0.55}
          speed={2.5}
          height={0.45}
          scale={0.9}
          glow={0.65}
          brightness={0.75}
          layers={2}
          opacity={0.7}
          mouseInteraction={true}
        />
      </div>
      <Header />
      <Navbar />
      <Hero />
      <LogoLoopContainer />

      <Experience />
      <FeaturedProjects />
      <Stack />
      <Contact />
      <footer className='text-center my-10'>
        Copyrights &copy; 2025 Osereme Simeon
      </footer>
    </div>
  );
};

export default Home;
