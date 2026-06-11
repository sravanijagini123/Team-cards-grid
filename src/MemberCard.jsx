function MemberCard({ name, role, skills }) {
  return (
    <div className="member-card">
      <div className="avatar">
        {name.charAt(0)}
      </div>

      <h2>{name}</h2>

      <p className="role">{role}</p>

      <hr />

      <h3>Skills</h3>

      <div className="skills">
        {skills.map((skill, index) => (
          <span key={index} className="skill-badge">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default MemberCard;