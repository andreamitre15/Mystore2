import { addDoc, collection, doc, getDoc, getDocs, query, serverTimestamp, where } from "firebase/firestore";
import { db } from "./config.js";

const toItem = (snap) => ({ ...snap.data(), id: snap.id });

export const getProducts = async (category) => {
  const ref = collection(db, "products");
  const snap = await getDocs(category ? query(ref, where("category", "==", category)) : ref);
  return snap.docs.map(toItem);
};

export const getProduct = async (id) => {
  const snap = await getDoc(doc(db, "products", id));
  return snap.exists() ? toItem(snap) : null;
};

export const createOrder = async (order) => {
  const ref = await addDoc(collection(db, "orders"), { ...order, date: serverTimestamp() });
  return ref.id;
};
