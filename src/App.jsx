import "./App.css";
import MemberCard from "./MemberCard";

function App() {
  const members = [
    {
      name: "Sravani",
      role: "Frontend Developer",
      skills: ["React", "HTML", "CSS"],
    },
    {
      name: "Rahul",
      role: "Backend Developer",
      skills: ["Node.js", "Express", "MongoDB"],
    },
    {
      name: "Priya",
      role: "UI/UX Designer",
      skills: ["Figma", "Photoshop", "Canva"],
    },
    {
      name: "Arjun",
      role: "Full Stack Developer",
      skills: ["React", "Node.js", "MySQL"],
    },
    {
      name: "Sneha",
      role: "QA Engineer",
      skills: ["Testing", "Selenium", "Jira"],
    },
  ];

  return (
    <div className="container">
      <div className="header">
        <h1>👥 Team Members</h1>
        <p>Meet the amazing people behind our success</p>
      </div>

      <div className="card-grid">
        {members.map((member, index) => (
          <MemberCard
            key={index}
            name={member.name}
            role={member.role}
            skills={member.skills}
          />
        ))}
      </div>
    </div>
  );
}

export default App;