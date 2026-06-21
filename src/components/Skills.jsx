function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "MySQL",
    "Flutter",
    "Dart",
  ];

  return (
    <section className="skills" id="skills">
      <h1>Skills</h1>

      <div className="skill-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;