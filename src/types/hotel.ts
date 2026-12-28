export interface HotelInfo {
  name: string;
  tagline: string;
  location: string;
  description: string;
  phone: string;
  email: string;
  address: string;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  bedType: string;
  image: string;
  amenities: string[];
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  image: string;
}