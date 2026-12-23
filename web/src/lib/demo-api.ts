import { ADMIN_EMAIL, type Api, type FoodItem, type MyFood, type Order, type Profile, type User } from "./types";

// Browser-only stand-in for Firebase, switched on with NEXT_PUBLIC_DEMO_MODE=1. Never use it with real accounts.
type Account = User & { password: string; profile: Profile };
type Db = { accounts: Account[]; session: string | null; items: FoodItem[]; food: Record<string, MyFood[]>; orders: Order[] };

const KEY = "ecofood-demo";
const item = (id: string, name: string, category: string, price: number, stock: number, location: string, image: string, description: string): FoodItem =>
  ({ id, name, category, price, stock, location, imageUrl: `/food/${image}`, description });

const seed = (): Db => ({
  accounts: [{ uid: "admin", email: ADMIN_EMAIL, password: "demo1234", profile: { name: "Admin", phone: "", avatarUrl: null } }],
  session: null,
  items: [
    item("burger", "Beef Burger", "Main Course", 22000, 8, "Gading Serpong", "burger.jpg", "Grilled beef patty with lettuce and cheese, made today."),
    item("pizza", "Pizza", "Main Course", 35000, 4, "BSD City", "pizza.jpg", "Whole pan pizza left over from the lunch service."),
    item("pasta", "Pasta", "Main Course", 24000, 6, "Alam Sutera", "pasta.jpeg", "Pasta in tomato sauce. Reheat before eating."),
    item("salad", "Garden Salad", "Appetizers", 15000, 10, "Gading Serpong", "salad.jpg", "Mixed greens with dressing on the side."),
    item("sushi", "Sushi Set", "Appetizers", 30000, 5, "BSD City", "sushi.jpg", "Assorted sushi. Best eaten the same day."),
    item("lapis", "Kue Lapis", "Desserts", 8000, 12, "Alam Sutera", "lapis.png", "Steamed layer cake, sold per slice."),
    item("smoothie", "Fruit Smoothie", "Drinks", 14000, 7, "Gading Serpong", "smoothie.jpg", "Blended from ripe fruit that would not last the week."),
    item("tea", "Tea", "Drinks", 6000, 20, "BSD City", "tea.jpg", "Freshly brewed, served hot or iced."),
    item("coffee", "Coffee", "Drinks", 12000, 9, "Alam Sutera", "coffee.jpeg", "House blend coffee."),
  ],
  food: {},
  orders: [],
});

const load = (): Db => {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : seed();
};
async function change<T>(fn: (db: Db) => T): Promise<T> {
  const db = load();
  const result = fn(db);
  localStorage.setItem(KEY, JSON.stringify(db));
  return result;
}
const watchers = new Set<(user: User | null) => void>();
const current = (db: Db): User | null => {
  const a = db.accounts.find((x) => x.uid === db.session);
  return a ? { uid: a.uid, email: a.email } : null;
};
const announce = () => watchers.forEach((cb) => cb(current(load())));
const id = () => crypto.randomUUID().slice(0, 8);

export const demoApi: Api = {
  onUser(cb) {
    watchers.add(cb);
    queueMicrotask(() => cb(current(load())));
    return () => void watchers.delete(cb);
  },
  async signIn(email, password) {
    const user = await change((db) => {
      const a = db.accounts.find((x) => x.email === email && x.password === password);
      if (!a) throw new Error("Wrong email or password.");
      db.session = a.uid;
      return { uid: a.uid, email: a.email };
    });
    announce();
    return user;
  },
  signInWithGoogle: () => Promise.reject(new Error("Google sign-in needs Firebase and is off in demo mode.")),
  async signUp(email, password, name, phone) {
    const user = await change((db) => {
      if (db.accounts.some((x) => x.email === email)) throw new Error("This email is already registered.");
      const a = { uid: id(), email, password, profile: { name, phone, avatarUrl: null } };
      db.accounts.push(a);
      db.session = a.uid;
      return { uid: a.uid, email };
    });
    announce();
    return user;
  },
  resetPassword: () => Promise.reject(new Error("Password reset emails need Firebase and are off in demo mode.")),
  changePassword: (password) =>
    change((db) => void db.accounts.filter((a) => a.uid === db.session).forEach((a) => (a.password = password))),
  async signOut() {
    await change((db) => void (db.session = null));
    announce();
  },

  getProfile: async (uid) => load().accounts.find((a) => a.uid === uid)?.profile ?? null,
  saveProfile: (uid, patch) =>
    change((db) => void db.accounts.filter((a) => a.uid === uid).forEach((a) => Object.assign(a.profile, patch))),
  upload: (_path, file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    }),

  listItems: async () => load().items,
  getItem: async (itemId) => load().items.find((i) => i.id === itemId) ?? null,
  addItem: (value) => change((db) => void db.items.push({ ...value, id: id() })),
  updateItem: (itemId, patch) => change((db) => void db.items.filter((i) => i.id === itemId).forEach((i) => Object.assign(i, patch))),
  deleteItem: (itemId) => change((db) => void (db.items = db.items.filter((i) => i.id !== itemId))),

  listMyFood: async (uid) => load().food[uid] ?? [],
  addMyFood: (uid, food) => change((db) => void (db.food[uid] ??= []).push({ ...food, id: id() })),
  deleteMyFood: (uid, foodId) => change((db) => void (db.food[uid] = (db.food[uid] ?? []).filter((f) => f.id !== foodId))),

  listOrders: async (uid) =>
    load().orders.filter((o) => !uid || o.userId === uid).sort((a, b) => b.timestamp - a.timestamp),
  addOrder: (order) => change((db) => void db.orders.push({ ...order, id: id() })),
};
