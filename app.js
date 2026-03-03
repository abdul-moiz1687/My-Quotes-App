 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getFirestore,
   collection,
    addDoc, 
    deleteDoc, 
    doc, 
    updateDoc,
    onSnapshot ,
     serverTimestamp } 
    from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

// Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyBI-y1YQjo4nei93RYYmTfIsodk4yN_yPo",
    authDomain: "quotes-app-6f230.firebaseapp.com",
    projectId: "quotes-app-6f230",
    storageBucket: "quotes-app-6f230.firebasestorage.app",
    messagingSenderId: "940998506753",
    appId: "1:940998506753:web:c1d5773c2099e06dfd8300"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app); // Ye Firestore ready kar degaS

const addBtn = document.getElementById("addBtn");
const quoteInput = document.getElementById("quoteInput");
const quoteList = document.getElementById("quoteList");

const quoteCollection = collection(db, "quotes");

addBtn.addEventListener("click", addQuote);

//  ADD
async function addQuote() {
  if (!quoteInput.value.trim()) return alert("Enter a quote");

  await addDoc(quoteCollection, {
    quote: quoteInput.value,
    time: serverTimestamp(),
  });

  quoteInput.value = "";
}

onSnapshot(quoteCollection, (snapshot) => {
  quoteList.innerHTML = "";

  snapshot.forEach((docSnap) => {
    const li = document.createElement("li");
    li.textContent = docSnap.data().quote + " ";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.onclick = () =>
      editQuote(docSnap.id, docSnap.data().quote);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.onclick = () =>
      deleteQuote(docSnap.id);

    li.appendChild(editButton);
    li.appendChild(deleteButton);
    quoteList.appendChild(li);
  });
});

//  DELETE
async function deleteQuote(id) {
  await deleteDoc(doc(db, "quotes", id));
}

// EDIT
async function editQuote(id, oldQuote) {
  const newQuote = prompt("Enter new quote", oldQuote);
  if (!newQuote) return;

  await updateDoc(doc(db, "quotes", id), {
    quote: newQuote,
  });
}