import { db } from "../firebase/config";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";

export const todoService = {
  subscribeToTodos: (userId, callback) => {
    const ref = collection(db, "users", userId, "todos");

    return onSnapshot(ref, (snapshot) => {
      const todos = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      callback(todos);
    });
  },

  addTodo: (userId, title) => {
    const ref = collection(db, "users", userId, "todos");
    return addDoc(ref, { title, completed: false });
  },

  updateTodo: (userId, todoId, updates) => {
    const ref = doc(db, "users", userId, "todos", todoId);
    return updateDoc(ref, updates);
  },

  deleteTodo: (userId, todoId) => {
    const ref = doc(db, "users", userId, "todos", todoId);
    return deleteDoc(ref);
  },
};