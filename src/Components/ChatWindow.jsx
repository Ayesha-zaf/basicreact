import React, { useEffect, useState, useRef } from "react";
import { db } from "../firebase";
import { collection, addDoc, query, orderBy, onSnapshot, where } from "firebase/firestore";

export default function ChatWindow({ sender, receiver }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const chatRef = useRef();

  useEffect(() => {
    const q = query(
      collection(db, "messages"),
      orderBy("timestamp")
    );

    const unsubscribe = onSnapshot(q, snapshot => {
      const allMsgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
     
      const chatMsgs = allMsgs.filter(
        msg =>
          (msg.sender === sender && msg.receiver === receiver) ||
          (msg.sender === receiver && msg.receiver === sender)
      );
      setMessages(chatMsgs);

      
      chatRef.current?.scrollTo(0, chatRef.current.scrollHeight);
    });

    return () => unsubscribe();
  }, [sender, receiver]);

  const sendMessage = async () => {
    if (!input) return;
    await addDoc(collection(db, "messages"), {
      sender,
      receiver,
      text: input,
      timestamp: new Date()
    });
    setInput("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "400px", border: "1px solid #ccc", flex: 1 }}>
      <div
        ref={chatRef}
        style={{ flex: 1, overflowY: "auto", padding: "10px", display: "flex", flexDirection: "column", gap: "5px" }}
      >
        {messages.map(msg => (
          <div
            key={msg.id}
            style={{
              alignSelf: msg.sender === sender ? "flex-end" : "flex-start",
              backgroundColor: msg.sender === sender ? "#DCF8C6" : "#fff",
              padding: "8px 12px",
              borderRadius: "15px",
              maxWidth: "70%",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", padding: "10px", gap: "10px" }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message"
          style={{ flex: 1, padding: "8px", borderRadius: "20px", border: "1px solid #ccc" }}
        />
        <button onClick={sendMessage} style={{ borderRadius: "50%", width: "40px", height: "40px" }}>➤</button>
      </div>
    </div>
  );
}
