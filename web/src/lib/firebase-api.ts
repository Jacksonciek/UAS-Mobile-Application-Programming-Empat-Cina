import { getApp, getApps, initializeApp } from "firebase/app";
import {
  GoogleAuthProvider, createUserWithEmailAndPassword, getAuth, onAuthStateChanged, sendPasswordResetEmail,
  signInWithEmailAndPassword, signInWithPopup, signOut, updatePassword, type User as FbUser,
} from "firebase/auth";
import {
  addDoc, collection, deleteDoc, doc, getDoc, getDocs, getFirestore, query, setDoc, updateDoc, where,
  type DocumentData,
} from "firebase/firestore";
import { getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage";
import type { Api, FoodItem, MyFood, Order, User } from "./types";

// Created on first use, so prerendering at build time never touches Firebase.
const app = () =>
  getApps().length
    ? getApp()
    : initializeApp({
        apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
        authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      });
const auth = () => getAuth(app());
const db = () => getFirestore(app());

const AUTH_ERRORS: Record<string, string> = {
  "auth/invalid-credential": "Wrong email or password.",
  "auth/email-already-in-use": "This email is already registered.",
  "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
  "auth/network-request-failed": "No connection. Check your internet and try again.",
  "auth/requires-recent-login": "Please log out, sign in again, then change your password.",
  "auth/popup-closed-by-user": "Google sign-in was closed before it finished.",
};
const explain = (e: { code?: string; message: string }): never => {
  throw new Error(AUTH_ERRORS[e.code ?? ""] ?? e.message);
};

const toUser = (u: FbUser): User => ({ uid: u.uid, email: u.email ?? "" });

// The Android admin form saves these names, while its category tabs query the plural ones.
const CATEGORY_ALIAS: Record<string, string> = { Appetizer: "Appetizers", Dessert: "Desserts", Beverage: "Drinks" };

const toItem = (id: string, d: DocumentData): FoodItem => ({
  id,
  name: d.name ?? "",
  location: d.location ?? "",
  price: Number(d.price ?? 0),
  description: d.description ?? "",
  category: CATEGORY_ALIAS[d.category] ?? d.category ?? "",
  stock: Number(d.stock ?? 0),
  imageUrl: d.imageUrl ?? "",
});

const myFood = (uid: string) => collection(db(), "user_items", uid, "items");

export const firebaseApi: Api = {
  onUser: (cb) => onAuthStateChanged(auth(), (u) => cb(u ? toUser(u) : null)),
  signIn: async (email, password) => toUser((await signInWithEmailAndPassword(auth(), email, password).catch(explain)).user),
  async signInWithGoogle() {
    const { user } = await signInWithPopup(auth(), new GoogleAuthProvider()).catch(explain);
    const profile = doc(db(), "users", user.uid);
    if (!(await getDoc(profile)).exists()) {
      await setDoc(profile, { name: user.displayName ?? "", avatarUrl: user.photoURL, phone: user.phoneNumber ?? "" });
    }
    return toUser(user);
  },
  async signUp(email, password, name, phone) {
    const { user } = await createUserWithEmailAndPassword(auth(), email, password).catch(explain);
    await setDoc(doc(db(), "users", user.uid), { name, avatarUrl: null, phone });
    return toUser(user);
  },
  resetPassword: (email) => sendPasswordResetEmail(auth(), email),
  async changePassword(password) {
    const user = auth().currentUser;
    if (!user) throw new Error("Please sign in again.");
    await updatePassword(user, password).catch(explain);
  },
  signOut: () => signOut(auth()),

  async getProfile(uid) {
    const d = (await getDoc(doc(db(), "users", uid))).data();
    return d ? { name: d.name ?? "", phone: d.phone ?? "", avatarUrl: d.avatarUrl ?? null } : null;
  },
  saveProfile: (uid, patch) => setDoc(doc(db(), "users", uid), patch, { merge: true }),
  async upload(path, file) {
    const target = ref(getStorage(app()), path);
    await uploadBytes(target, file);
    return getDownloadURL(target);
  },

  listItems: async () => (await getDocs(collection(db(), "items"))).docs.map((d) => toItem(d.id, d.data())),
  async getItem(id) {
    const d = await getDoc(doc(db(), "items", id));
    return d.exists() ? toItem(d.id, d.data()) : null;
  },
  addItem: async (item) => void (await addDoc(collection(db(), "items"), item)),
  updateItem: (id, patch) => updateDoc(doc(db(), "items", id), patch),
  deleteItem: (id) => deleteDoc(doc(db(), "items", id)),

  listMyFood: async (uid) =>
    (await getDocs(myFood(uid))).docs.map((d) => {
      const v = d.data();
      return {
        id: d.id, name: v.name ?? "No Name", location: v.location ?? "", expireDate: v.expireDate ?? "",
        description: v.description ?? "", stock: Number(v.stock ?? 0), imageUrl: v.imageUrl ?? "",
      } satisfies MyFood;
    }),
  addMyFood: async (uid, food) => void (await addDoc(myFood(uid), { ...food, userId: uid })),
  deleteMyFood: (uid, id) => deleteDoc(doc(db(), "user_items", uid, "items", id)),

  async listOrders(uid) {
    const all = collection(db(), "orders");
    const snap = await getDocs(uid ? query(all, where("userId", "==", uid)) : all);
    return snap.docs
      .map((d) => {
        const v = d.data();
        return {
          id: d.id, userId: v.userId ?? "", totalPrice: Number(v.totalPrice ?? 0), totalQuantity: Number(v.totalQuantity ?? 0),
          items: v.items ?? [], paymentMethod: v.paymentMethod ?? "", timestamp: Number(v.timestamp ?? 0),
        } satisfies Order;
      })
      .sort((a, b) => b.timestamp - a.timestamp);
  },
  addOrder: async (order) => void (await addDoc(collection(db(), "orders"), order)),
};
