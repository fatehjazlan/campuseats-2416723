import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase.js";

const list = (snapshot) =>
  snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));

// Students only see approved stalls
export function subscribeToVendors(onData, onError) {
  const q = query(collection(db, "vendors"), where("approved", "==", true));

  return onSnapshot(q, (snapshot) => onData(list(snapshot)), onError);
}

// Listen to one vendor
export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, "vendors", vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  );
}

// Listen to a vendor's menu
export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, "vendors", vendorId, "menu"),
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          vendorId,
          ...d.data(),
        })),
      ),
    onError,
  );
}

// Listen to the current user's vendor
export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, "vendors"), where("ownerUid", "==", uid));

  return onSnapshot(
    q,
    (snapshot) => onData(list(snapshot)[0] ?? null),
    onError,
  );
}

// Listen to pending vendor applications
export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, "vendors"), where("approved", "==", false));

  return onSnapshot(q, (snapshot) => onData(list(snapshot)), onError);
}

// Apply to become a vendor
export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, "vendors"), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  });
}

// Approve the stall and change its owner's role
export async function approveVendor(vendor) {
  const batch = writeBatch(db);

  batch.update(doc(db, "vendors", vendor.id), { approved: true });

  batch.update(doc(db, "users", vendor.ownerUid), { role: "vendor" });

  await batch.commit();
}

// Change vendor open/closed status
export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(doc(db, "vendors", vendorId), { isOpen });

// Add a menu item
export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, "vendors", vendorId, "menu"));

  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
  });
}

// Change menu item availability
export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(doc(db, "vendors", vendorId, "menu", itemId), { available });

// Delete a menu item
export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(doc(db, "vendors", vendorId, "menu", itemId));

// Copy vendors.json data into Firestore
export async function seedDemoData(vendors) {
  const batch = writeBatch(db);

  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, "vendors", id), {
      ...vendor,
      approved: true,
      ownerUid: null,
    });

    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, "vendors", id, "menu", itemId), item);
    }
  }

  await batch.commit();
}
