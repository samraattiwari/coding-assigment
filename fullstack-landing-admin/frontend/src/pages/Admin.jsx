import React, {useEffect, useState} from 'react';
import {
  getProjects, getClients, postProject, postClient,
  getContacts, getSubscribers, deleteProject, deleteClient
} from '../api';

export default function Admin(){
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [subs, setSubs] = useState([]);
  const [projForm, setProjForm] = useState({name:'', description:'', image:null});
  const [clientForm, setClientForm] = useState({name:'', designation:'', description:'', image:null});

  useEffect(()=>{ refreshAll(); },[]);
  async function refreshAll(){
    setProjects(await getProjects());
    setClients(await getClients());
    setContacts(await getContacts());
    setSubs(await getSubscribers());
  }

  async function handleAddProject(e){
    e.preventDefault();
    const fd = new FormData();
    fd.append('name', projForm.name);
    fd.append('description', projForm.description);
    if(projForm.image) fd.append('image', projForm.image);
    await postProject(fd);
    setProjForm({name:'', description:'', image:null});
    refreshAll();
  }

  async function handleAddClient(e){
    e.preventDefault();
    const fd = new FormData();
    fd.append('name', clientForm.name);
    fd.append('description', clientForm.description);
    fd.append('designation', clientForm.designation);
    if(clientForm.image) fd.append('image', clientForm.image);
    await postClient(fd);
    setClientForm({name:'', designation:'', description:'', image:null});
    refreshAll();
  }

  async function removeProject(id){
    if(!confirm('Delete project?')) return;
    await deleteProject(id);
    refreshAll();
  }

  async function removeClient(id){
    if(!confirm('Delete client?')) return;
    await deleteClient(id);
    refreshAll();
  }

  return (<div className="container">
    <h1>Admin Panel</h1>
    <div className="admin-grid">
      <div className="admin-card">
        <h3>Add Project</h3>
        <form onSubmit={handleAddProject}>
          <input placeholder="Project name" value={projForm.name} onChange={e=>setProjForm({...projForm,name:e.target.value})} required/>
          <input placeholder="Description" value={projForm.description} onChange={e=>setProjForm({...projForm,description:e.target.value})} />
          <input type="file" accept="image/*" onChange={e=>setProjForm({...projForm,image:e.target.files[0]})} />
          <button type="submit">Add</button>
        </form>
        <h4>Existing</h4>
        <ul>{projects.map(p=> <li key={p._id}>{p.name} <button onClick={()=>removeProject(p._id)}>Delete</button></li>)}</ul>
      </div>

      <div className="admin-card">
        <h3>Add Client</h3>
        <form onSubmit={handleAddClient}>
          <input placeholder="Client name" value={clientForm.name} onChange={e=>setClientForm({...clientForm,name:e.target.value})} required/>
          <input placeholder="Designation" value={clientForm.designation} onChange={e=>setClientForm({...clientForm,designation:e.target.value})} />
          <input placeholder="Description" value={clientForm.description} onChange={e=>setClientForm({...clientForm,description:e.target.value})} />
          <input type="file" accept="image/*" onChange={e=>setClientForm({...clientForm,image:e.target.files[0]})} />
          <button type="submit">Add</button>
        </form>
        <h4>Existing</h4>
        <ul>{clients.map(c=> <li key={c._id}>{c.name} — {c.designation} <button onClick={()=>removeClient(c._id)}>Delete</button></li>)}</ul>
      </div>

      <div className="admin-card">
        <h3>Contacts</h3>
        <ul>{contacts.map(c=> <li key={c._id}>{c.fullName} — {c.email} — {c.mobile} — {c.city}</li>)}</ul>
      </div>

      <div className="admin-card">
        <h3>Subscribers</h3>
        <ul>{subs.map(s=> <li key={s._id}>{s.email}</li>)}</ul>
      </div>
    </div>
  </div>);
}
