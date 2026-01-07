import Hero from "../components/Hero";
import About from "../components/About";
import Courses from "../components/Courses";
import Success from "../components/Success";
import Advantage from "../components/Advantage";
import Faq from "../components/Faq";
import ContactSection from "../components/Contact";
import { Helmet } from "react-helmet-async";

function Home() {
  return (
    <>
      <Helmet>
        <title>Best IT Training & Services in Hyderabad | DHI Core</title>
        <meta
          name="description"
          content="Leading IT training institute in Hyderabad offering software courses, IT services, and career development programs. Join DHI Core for expert-led training."
        />
      </Helmet>
      <h1 style={{ position: "absolute", left: "-9999px" }}>
        IT Training & Services in Hyderabad | DHI Core
      </h1>
      <Hero />
      <About />
      <Courses />
      <Success />
      <Advantage />
      <Faq />
      <ContactSection />
    </>
  );
}

export default Home;
