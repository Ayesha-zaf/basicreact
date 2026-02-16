import React from "react";
import ChatWindow from "./ChatWindow";

export default function AdminPanel() {
  return (
    <div style={{ flex: 1 }}>
      <h2>Admin Chat</h2>
      <ChatWindow sender="admin" receiver="client" />
    </div>
  );
}
