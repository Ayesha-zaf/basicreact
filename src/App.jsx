import React, { useEffect, useState } from "react";
import AdminPanel from "./Components/AdminPanel";
import ClientPanel from "./Components/ClientPanel";
import { db } from "./firebase";
import { collection, addDoc, query, orderBy, onSnapshot } from "firebase/firestore";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("timestamp"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const sendMessage = async (sender, text) => {
    if (!text) return;
    await addDoc(collection(db, "messages"), {
      sender,
      text,
      timestamp: new Date()
    });
  };

  return (
    <div className="app-container">
      <AdminPanel messages={messages} sendMessage={sendMessage} />
      <ClientPanel messages={messages} sendMessage={sendMessage} />
    </div>
  );
}

export default App;
