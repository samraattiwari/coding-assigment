import axios from 'axios';
const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

export const getProjects = ()=> axios.get(`${BASE}/projects`).then(r=>r.data);
export const getClients = ()=> axios.get(`${BASE}/clients`).then(r=>r.data);
export const postContact = (payload)=> axios.post(`${BASE}/contacts`, payload).then(r=>r.data);
export const postSubscriber = (payload)=> axios.post(`${BASE}/subscribers`, payload).then(r=>r.data);
export const postProject = (formData)=> axios.post(`${BASE}/projects`, formData, { headers:{'Content-Type':'multipart/form-data'} }).then(r=>r.data);
export const postClient = (formData)=> axios.post(`${BASE}/clients`, formData, { headers:{'Content-Type':'multipart/form-data'} }).then(r=>r.data);
export const getContacts = ()=> axios.get(`${BASE}/contacts`).then(r=>r.data);
export const getSubscribers = ()=> axios.get(`${BASE}/subscribers`).then(r=>r.data);
export const deleteProject = id => axios.delete(`${BASE}/projects/${id}`).then(r=>r.data);
export const deleteClient = id => axios.delete(`${BASE}/clients/${id}`).then(r=>r.data);
