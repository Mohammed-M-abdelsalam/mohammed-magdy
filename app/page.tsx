import About from "@/components/About/About";
import Hero from "@/components/Hero/Hero";
import Loading from "@/components/Loading/Loading";
import ProjectsSection from "@/components/ProjectsSection/Projects";
import Skills from "@/components/Skills/Skills";
import TitlesSlider from "@/components/TitlesSlider/TitlesSlider";

export default function Home(){
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <ProjectsSection />
      <TitlesSlider />
      <Loading />
    </>
  );
}
