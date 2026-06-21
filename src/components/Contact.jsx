import {
  FaGithub,
  FaLinkedin,
  FaInstagram
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h1>Contact Me</h1>

      <div className="icons">
        <FaGithub />
        <FaLinkedin />
        <FaInstagram />
      </div>
    </section>
  );
}

export default Contact;