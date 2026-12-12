import { collection, doc, getDocs, writeBatch, terminate } from "firebase/firestore";
import { db } from "../src/firebase/config.js";

const products = [
  { id: "nena-vestido", title: "Vestido floreado", category: "nenas", price: 18900, stock: 8, description: "Vestido floreado para nenas, de tela suave y cómoda.", thumbnail: "img/nena-vestido.svg" },
  { id: "nena-remera", title: "Remera rosa", category: "nenas", price: 8500, stock: 15, description: "Remera rosa para nenas, de tela suave y cómoda.", thumbnail: "img/nena-remera.svg" },
  { id: "nena-pantalon", title: "Calza lila", category: "nenas", price: 9900, stock: 10, description: "Calza lila para nenas, de tela suave y cómoda.", thumbnail: "img/nena-pantalon.svg" },
  { id: "nena-buzo", title: "Buzo coral", category: "nenas", price: 21500, stock: 0, description: "Buzo coral para nenas, de tela suave y cómoda.", thumbnail: "img/nena-buzo.svg" },
  { id: "nene-remera", title: "Remera azul", category: "nenes", price: 8500, stock: 12, description: "Remera azul para nenes, de tela suave y cómoda.", thumbnail: "img/nene-remera.svg" },
  { id: "nene-pantalon", title: "Jogging gris", category: "nenes", price: 13900, stock: 9, description: "Jogging gris para nenes, de tela suave y cómoda.", thumbnail: "img/nene-pantalon.svg" },
  { id: "nene-buzo", title: "Buzo verde", category: "nenes", price: 21500, stock: 6, description: "Buzo verde para nenes, de tela suave y cómoda.", thumbnail: "img/nene-buzo.svg" },
  { id: "nene-jean", title: "Jean clásico", category: "nenes", price: 19900, stock: 7, description: "Jean clásico para nenes, de tela suave y cómoda.", thumbnail: "img/nene-jean.svg" },
  { id: "bebe-body", title: "Body amarillo", category: "bebés", price: 7200, stock: 20, description: "Body amarillo para bebés, de tela suave y cómoda.", thumbnail: "img/bebe-body.svg" },
  { id: "bebe-enterito", title: "Body celeste", category: "bebés", price: 7200, stock: 14, description: "Body celeste para bebés, de tela suave y cómoda.", thumbnail: "img/bebe-enterito.svg" },
  { id: "bebe-vestido", title: "Vestido de bebé", category: "bebés", price: 12500, stock: 5, description: "Vestido de bebé para bebés, de tela suave y cómoda.", thumbnail: "img/bebe-vestido.svg" },
  { id: "bebe-buzo", title: "Abrigo de bebé", category: "bebés", price: 16800, stock: 4, description: "Abrigo de bebé para bebés, de tela suave y cómoda.", thumbnail: "img/bebe-buzo.svg" },
];

const batch = writeBatch(db);
const old = await getDocs(collection(db, "products"));
old.forEach((snap) => batch.delete(snap.ref));
products.forEach(({ id, ...data }) => batch.set(doc(db, "products", id), data));

await batch.commit();
await terminate(db);
console.log(`${products.length} productos cargados`);
