
export interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  benefits: string[];
  isFeatured?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface NavLink {
  label: string;
  href: string;
}
