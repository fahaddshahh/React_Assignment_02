import React from "react";

function App() {
  // Task 2: Variables
  const name = "Fahad Ali Shah";
  const profession = "Frontend Developer";
  const experience = 2;

  // Task 3: Skills Array
  const skills = ["HTML", "CSS", "JavaScript", "React"];

  // Task 7: Multiple Profiles
  const developers = [
    {
      name: "Fahad Ali Shah",
      profession: "Frontend Developer",
      experience: 2,
      skills: ["HTML", "CSS", "React"]
    },
    {
      name: "Ali Khan",
      profession: "Backend Developer",
      experience: 3,
      skills: ["Node.js", "Express", "MongoDB"]
    },
    {
      name: "Sara Ahmed",
      profession: "Full Stack Developer",
      experience: 4,
      skills: ["React", "Node.js", "SQL"]
    }
  ];

  return (
    <>
      {/* Multiple Cards */}
      {developers.map((dev, index) => (
        <div className="profile-card" key={index}>
          
          {/* Image */}
          <img
            src="https://picsum.photos/150"
            alt="profile"
            className="profile-image"
          />

          {/* JSX Expressions */}
          <h2 className="profile-name" style={{ color: "blue" }}>
            {dev.name}
          </h2>

          <p>
            Profession: {dev.profession}
          </p>

          <p>
            Experience: {dev.experience} years
          </p>

          {/* Skills List */}
          <ul className="skills-list">
            {dev.skills.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>

          {/* Button */}
          <button
            className="contact-button"
            style={{ backgroundColor: "black", color: "white" }}
          >
            Contact
          </button>
        </div>
      ))}
    </>
  );
}

export default App;