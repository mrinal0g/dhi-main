import ContactSection from "../components/Contact";
import { Helmet } from "react-helmet-async";

function ContactPage() {
  return (
    <>
      <Helmet>
        <title>
          IT Training Institute Contact Hyderabad | Contact DHI Core IT Services
          | Hyderabad
        </title>
        <meta
          name="description"
          content="Get in touch with DHI Core IT Services in Hyderabad. Contact us for IT training inquiries, course enrollments, and business consultations."
        />
      </Helmet>
      <h1 style={{ position: "absolute", left: "-9999px" }}>Contact Us</h1>
      <ContactSection />
    </>
  );
}

export default ContactPage;
