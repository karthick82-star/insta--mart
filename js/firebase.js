import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import { getDatabase, ref, set, get, update } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBbutyqpgch4_XNLXJpWUK3zmepvghPPJ8",
  authDomain: "instaa-501d0.firebaseapp.com",
  databaseURL: "https://instaa-501d0-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "instaa-501d0",
  storageBucket: "instaa-501d0.firebasestorage.app",
  messagingSenderId: "108060078445",
  appId: "1:108060078445:web:b28d7475d8aeed41a1ea64",
  measurementId: "G-70N72BWJD0"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

export async function saveUserToFirebase(user) {
  await set(ref(db, `users/${user.id}`), user);
  return user;
}

export async function updateUserInFirebase(id, patch) {
  await update(ref(db, `users/${id}`), patch);
}

export async function getUsersFromFirebase() {
  const snapshot = await get(ref(db, "users"));
  if (!snapshot.exists()) return [];
  const data = snapshot.val();
  return Object.values(data);
}

export async function findUserInFirebase(mobile, role) {
  const users = await getUsersFromFirebase();
  return users.find(u => u.mobile === mobile && u.role === role) || null;
}

export async function findUserByEmailInFirebase(email) {
  const users = await getUsersFromFirebase();
  const normalized = email.trim().toLowerCase();
  return users.find(u => (u.email || "").trim().toLowerCase() === normalized) || null;
}

export async function saveStoreToFirebase(collection, item) {
  await set(ref(db, `${collection}/${item.id}`), item);
  return item;
}

export async function updateStoreInFirebase(collection, id, patch) {
  await update(ref(db, `${collection}/${id}`), patch);
}

export async function getCollectionFromFirebase(collection) {
  const snapshot = await get(ref(db, collection));
  if (!snapshot.exists()) return [];
  return Object.values(snapshot.val());
}

window.FB = {
  saveUser: saveUserToFirebase,
  updateUser: updateUserInFirebase,
  getUsers: getUsersFromFirebase,
  saveStore: saveStoreToFirebase,
  updateStore: updateStoreInFirebase,
  getCollection: getCollectionFromFirebase
};
window.dispatchEvent(new Event('fb-ready'));

export { app, analytics, db };
