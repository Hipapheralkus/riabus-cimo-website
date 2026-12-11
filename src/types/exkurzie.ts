// Shared types for the Exkurzie pages.

export interface Destination {
  id: string;
  name: string;
  description: string;
  imageSrc: string;
  features?: string[];
}

export interface ContactPerson {
  name: string;
  title?: string;
  phone?: string;
  email?: string;
  address?: string;
}
