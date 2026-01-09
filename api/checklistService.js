import {
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { auth, db } from "./firebaseConfig";

function getUserChecklistRef() {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("User not authenticated");
  }

  return collection(db, "users", user.uid, "checklist");
}

export function subscribeChecklist(callback) {
  try {
    const checklistRef = getUserChecklistRef();
    const q = query(checklistRef, orderBy("createdAt", "asc"));

    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();

        return {
          id: docSnap.id,
          label: data.text || "",
          done: !!data.done,
        };
      });

      callback(items);
    });
  } catch (error) {
    console.warn("subscribeChecklist error:", error);
    callback([]);
    return () => {};
  }
}

export async function addChecklistItem(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  const checklistRef = getUserChecklistRef();

  await addDoc(checklistRef, {
    text: trimmed,
    done: false,
    createdAt: Timestamp.now(),
  });
}

export async function toggleChecklistItem(id, done) {
  const checklistRef = getUserChecklistRef();
  const itemRef = doc(checklistRef, id);

  await updateDoc(itemRef, { done });
}

export async function updateChecklistItemText(id, text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  const checklistRef = getUserChecklistRef();
  const itemRef = doc(checklistRef, id);

  await updateDoc(itemRef, { text: trimmed });
}

export async function deleteChecklistItem(id) {
  const checklistRef = getUserChecklistRef();
  const itemRef = doc(checklistRef, id);

  await deleteDoc(itemRef);
}


