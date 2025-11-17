import React, {useEffect, useState} from 'react';
import { getProjects, getClients, postContact, postSubscriber } from '../api';
import Hero from '../shared/Hero';
import ProjectsGrid from '../shared/ProjectsGrid';
import ClientsGrid from '../shared/ClientsGrid';
import ContactForm from '../shared/ContactForm';
import Newsletter from '../shared/Newsletter';

export default function Landing(){
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);

  useEffect(()=>{ getProjects().then(setProjects); getClients().then(setClients); },[]);

  return (<div>
    <Hero />
    <main className="container">
      <section>
        <h2>Our Projects</h2>
        <ProjectsGrid projects={projects} />
      </section>

      <section>
        <h2>Happy Clients</h2>
        <ClientsGrid clients={clients} />
      </section>

      <section className="forms-row">
        <ContactForm onSubmit={postContact} />
        <Newsletter onSubscribe={postSubscriber} />
      </section>
    </main>
  </div>);
}
