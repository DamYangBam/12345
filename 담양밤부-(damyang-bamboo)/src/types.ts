export interface Product {
  id: string;
  name: string;
  englishName: string;
  category: 'indoor' | 'diy' | 'eco_pot' | 'filament';
  price: number;
  originalPrice?: number;
  summary: string;
  description: string;
  image: string;
  badge?: string;
  rating: number;
  reviewsCount: number;
  carbonOffsetKg: number; // Annual CO2 reduction in kg
  careGuide?: {
    sunlight: string;
    watering: string;
    humidity: string;
    difficulty: '쉬움 (Easy)' | '보통 (Medium)' | '전문가 (Expert)';
    temperature: string;
  };
  features: string[];
  dimensions?: string;
  material?: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customEngraving?: string;
  selectedOptions?: {
    potColor?: string;
    pebbles?: string;
    bambooType?: string;
  };
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  productName: string;
  rating: number;
  date: string;
  comment: string;
  image: string;
  tag: string;
  likes: number;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  likes: number;
  comments: number;
  caption: string;
  date: string;
}

export interface DIYState {
  step: 1 | 2 | 3 | 4;
  bambooType: {
    id: string;
    name: string;
    desc: string;
    price: number;
  };
  potType: {
    id: string;
    name: string;
    desc: string;
    color: string;
    price: number;
  };
  decor: {
    id: string;
    name: string;
    price: number;
  };
  engravingText: string;
}

export interface ESGInquiryForm {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  interestCategory: string[];
  quantity: string;
  message: string;
}
