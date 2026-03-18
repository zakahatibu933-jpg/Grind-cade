export interface MenuItem {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  description?: string;
  category: 'breakfast' | 'hot' | 'cold';
}

export interface CartItem extends MenuItem {
  quantity: number;
  note?: string;
}

export interface Order {
  id?: string;
  name: string;
  phone: string;
  items: {
    name: string;
    price: string;
    quantity: number;
    note?: string;
  }[];
  total: number;
  note?: string;
  timestamp: any;
  status: 'pending' | 'confirmed' | 'ready';
}
