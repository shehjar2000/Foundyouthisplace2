export interface Spot {
  id: string;
  name: string;
  description: string;
  location: string;
  hours: string;
  priceLevel: string;
  category: string;
  image: string;
  gallery: string[];
  tags: string[];
}

export interface Destination {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  heroImage: string;
  spots: Spot[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  heroImage: string;
  spots: Partial<Spot>[];
}
