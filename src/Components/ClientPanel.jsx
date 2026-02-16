import React from "react";
import ChatWindow from "./ChatWindow";

export default function ClientPanel() {
  return (
    <div style={{ flex: 1 }}>
      <h2>Client Chat</h2>
      <ChatWindow sender="client" receiver="admin" />
    </div>
  );
}
