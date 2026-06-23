export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  duration?: string;
  note?: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  items: ServiceItem[];
  imageUrl: string;
}

export interface PackageItem {
  id: string;
  name: string;
  price: string;
  includes: string[];
  saving: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  review: string;
  rating: number;
  date?: string;
  avatar?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description?: string;
}

export interface ReasonItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
