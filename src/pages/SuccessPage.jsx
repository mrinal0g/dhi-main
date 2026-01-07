import Success from "../components/Success";
import { Helmet } from "react-helmet-async";

function SuccessPage() {
  return (
    <>
      <Helmet>
        <title>IT Training Success Stories | DHI Core IT Services</title>
        <meta
          name="description"
          content="Read inspiring success stories from our IT training graduates who have transformed their careers through DHI Core's programs in Hyderabad."
        />
      </Helmet>
      <h1 style={{ position: "absolute", left: "-9999px" }}>Success Stories</h1>
      <Success />
    </>
  );
}

export default SuccessPage;
