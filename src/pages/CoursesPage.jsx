import Courses from "../components/Courses";
import { Helmet } from "react-helmet-async";

function CoursesPage() {
  return (
    <>
      <Helmet>
        <title>Software & IT Courses in Hyderabad | DHI Core</title>
        <meta
          name="description"
          content="Explore our comprehensive software and IT courses in Hyderabad. From programming to advanced development, get trained by industry experts at DHI Core."
        />
      </Helmet>
      <h1 style={{ position: "absolute", left: "-9999px" }}>
        IT Courses & Training Programs
      </h1>
      <Courses />
    </>
  );
}

export default CoursesPage;
