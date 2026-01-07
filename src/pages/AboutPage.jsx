import About from "../components/About";
import { Helmet } from "react-helmet-async";

function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About DHI Core IT Services | Hyderabad</title>
        <meta
          name="description"
          content="Learn about DHI Core IT Services, a leading IT training institute in Hyderabad offering comprehensive software development and IT education programs."
        />
      </Helmet>
      <h1 style={{ position: "absolute", left: "-9999px" }}>
        About DHI Core IT Services
      </h1>
      <About />
    </>
  );
}

export default AboutPage;
