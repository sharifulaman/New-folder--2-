import About from "../components/home/About";
import BlogPreview from "../components/home/BlogPreview";
import Contact from "../components/home/Contact";
import Experience from "../components/home/Experience";
import Hero from "../components/home/Hero";
import Skills from "../components/home/Skills";
import Works from "../components/home/Works";
import Card from "../components/layout/Card";
import Footer from "../components/layout/Footer";
import { Deco } from "../components/shared/Shapes";
import useDocumentTitle from "../useDocumentTitle";

/** Framed hero, then one column of framed cards: about, education, experience, skills, works, blog, quote. */
export default function Home() {
  useDocumentTitle();
  return (
    <>
      <Hero />
      <main className="bento" id="main">
        <Card className="b-about" id="about">
          <About />
        </Card>
        <Card className="b-edu b-tl" id="education">
          <Experience kind="education" title="Education" />
        </Card>
        <Card className="b-exp b-tl" id="experience">
          <Experience kind="work" title="Experience" />
        </Card>
        <Card className="b-skills" id="skills">
          <Skills />
        </Card>
        <Card className="b-works" id="works">
          <Works />
        </Card>
        <Card className="b-blog" id="blog">
          <BlogPreview />
        </Card>
        <Card className="b-quote" id="contact">
          <Contact />
        </Card>

        <Deco shape="cube-b" className="bd1" />
        <Deco shape="cube-a" className="bd2" />
        <Deco shape="cube-c" className="bd3" />
        <Deco shape="cube-a" className="bd4" />
      </main>
      <Footer />
    </>
  );
}
