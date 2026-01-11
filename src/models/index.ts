export type OrderStatus = 'pending' | 'preparing' | 'delivering' | 'completed' | 'cancelled';
export type UserRole = 'client' | 'vendor' | 'admin' | 'delivery';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  rating?: number;
}

export interface Product {
  id: string;
  standId: string;
  name: string;
  price: number;
  image_url: string;
}

export interface Order {
  id: string;
  standId: string;
  clientId: string;
  status: OrderStatus;
  totalAmount: number;
  createdAt: Date;
}