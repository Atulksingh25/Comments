import React, { useState } from "react";

export default function PortfolioBuilder() {
  const [name, setName] = useState("Your Name");
  const [projects, setProjects] = useState([{id:1,title:"Project 1", desc:"Desc"}]);
  const [title, setTitle] = useState(""); const [desc,setDesc]=useState("");

  const add = () => {
    if(!title) return;
    setProjects(p => [{id:Date.now(), title, desc}, ...p]);
    setTitle(""); setDesc("");
  };

  return (
    <div style={{padding:20}}>
      <h1>Portfolio Preview</h1>
      <input placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
      <h2>{name}</h2>

      <h3>Add Project</h3>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
      <button onClick={add}>Add</button>

      <section>
        <h3>Projects</h3>
        {projects.map(p => (
          <div key={p.id} style={{border:"1px solid #ddd", padding:8, marginBottom:6}}>
            <h4>{p.title}</h4>
            <p>{p.desc}</p>
          </div>
        ))}
      </section>

      <button onClick={()=> alert("Download PDF / Publish - implement export & deploy")}>Publish</button>
    </div>
  );
}
