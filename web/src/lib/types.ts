export const ADMIN_EMAIL = "admin@gmail.com";
export const CATEGORIES = ["Main Course", "Drinks", "Desserts", "Snacks", "Appetizers"] as const;
export const PAYMENT_METHODS = ["Credit Card", "PayPal", "Cash on Delivery"] as const;

export type User = { uid: string; email: string };
export type Profile = { name: string; phone: string; avatarUrl: string | null };

export type FoodItem = {
  id: string;
  name: string;
  location: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  imageUrl: string;
};

/** Food a user tracks at home. expireDate is "d/M/yyyy", the format the Android app writes. */
export type MyFood = {
  id: string;
  name: string;
  location: string;
  expireDate: string;
  description: string;
  stock: number;
  imageUrl: string;
};

export type OrderLine = { name: string; price: number; quantity: number };
export type Order = {
  id: string;
  userId: string;
  totalPrice: number;
  totalQuantity: number;
  items: OrderLine[];
  paymentMethod: string;
  timestamp: number;
};

export interface Api {
  onUser(cb: (user: User | null) => void): () => void;
  signIn(email: string, password: string): Promise<User>;
  signInWithGoogle(): Promise<User>;
  signUp(email: string, password: string, name: string, phone: string): Promise<User>;
  resetPassword(email: string): Promise<void>;
  changePassword(password: string): Promise<void>;
  signOut(): Promise<void>;

  getProfile(uid: string): Promise<Profile | null>;
  saveProfile(uid: string, patch: Partial<Profile>): Promise<void>;
  upload(path: string, file: File): Promise<string>;

  listItems(): Promise<FoodItem[]>;
  getItem(id: string): Promise<FoodItem | null>;
  addItem(item: Omit<FoodItem, "id">): Promise<void>;
  updateItem(id: string, patch: Partial<Pick<FoodItem, "price" | "stock">>): Promise<void>;
  deleteItem(id: string): Promise<void>;

  listMyFood(uid: string): Promise<MyFood[]>;
  addMyFood(uid: string, food: Omit<MyFood, "id">): Promise<void>;
  deleteMyFood(uid: string, id: string): Promise<void>;

  listOrders(uid?: string): Promise<Order[]>;
  addOrder(order: Omit<Order, "id">): Promise<void>;
}
