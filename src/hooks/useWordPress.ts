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
    project_image: string | null;
  };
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
    contact_photo: string | null;
  };
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/projects`)
      .then(res => res.json())
      .then(data => {
        setProjects(data);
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
    fetch(`${API_BASE}/contacts`)
      .then(res => res.json())
      .then(data => {
        setContacts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching contacts:', err);
        setLoading(false);
      });
  }, []);

  return { contacts, loading };
}