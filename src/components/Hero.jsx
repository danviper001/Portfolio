import { Typewriter } from "react-simple-typewriter";

function Hero() {
  return (
    <section className="hero" id="home">
      <h1>Daniel DavDid</h1>

      <h2>
        <Typewriter
          words={[
            "Web Developer",
            "React Developer",
            "Freelancer"
          ]}
          loop={0}
        />
      </h2>

      <p>
        I create beautiful, responsive and modern web applications.
      </p>

      <button>Download CV</button>
    </section>
  );
}

export default Hero;