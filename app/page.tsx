import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Roadmap from "@/components/Roadmap";
import Coaches from "@/components/Coaches";
import Stories from "@/components/Stories";
import Join from "@/components/Join";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Programs />
        <Roadmap />
        <Coaches />
        <Stories />
        <Join />
      </main>
      <Footer />
    </>
  );
}
