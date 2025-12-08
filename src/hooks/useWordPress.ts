import { useState, useEffect } from 'react';

const API_BASE = 'https://dev-wp-sql-assignment.pantheonsite.io/wp-json/wp/v2';

export interface Project {
  id: number;
  title: { rendered: string };
  acf: {
    description: string;
    technologies: string;
    project_url: string;
    github_link: string;
    status: string;
    project_image: number | string | null;
  };
  imageUrl?: string | null;
}

export interface Contact {
  id: number;
  title: { rendered: string };
  acf: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    company: string;
    contact_photo: number | string | null;
  };
  imageUrl?: string | null;
}

async function getImageUrl(imageId: number | string | null): Promise<string | null> {
  if (!imageId) return null;
  if (typeof imageId === 'string' && imageId.startsWith('http')) return imageId;
  
  try {
    const res = await fetch(`${API_BASE}/media/${imageId}`);
    const data = await res.json();
    return data.source_url || null;
  } catch {
    return null;
  }
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/projects?_nocache=${Date.now()}`)
      .then(res => res.json())
      .then(async (data) => {
        const projectsWithImages: Project[] = await Promise.all(
          data.map(async (project: Project) => ({
            ...project,
            imageUrl: await getImageUrl(project.acf.project_image),
          }))
        );
        setProjects(projectsWithImages);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching projects:', err);
        setLoading(false);
      });
  }, []);

  return { projects, loading };
}

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/contacts?_nocache=${Date.now()}`)
      .then(res => res.json())
      .then(async (data) => {
        const contactsWithImages: Contact[] = await Promise.all(
          data.map(async (contact: Contact) => ({
            ...contact,
            imageUrl: await getImageUrl(contact.acf.contact_photo),
          }))
        );
        setContacts(contactsWithImages);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching contacts:', err);
        setLoading(false);
      });
  }, []);

  return { contacts, loading };
}