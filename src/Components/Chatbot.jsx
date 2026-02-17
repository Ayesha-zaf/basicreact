import React, { useState } from "react";

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const getBotReply = (userMessage) => {
    const message = userMessage.toLowerCase();

    if (message.includes("hi") || message.includes("hello") || message.includes("hey")) {
      return "Hello! How can I help you?";
    } 
    else if (message.includes("name") || message.includes ("about yourself")) {
      return "I am a React Static Chatbot ";
    } 
    else if (message.includes("bye") || message.includes("ok")|| message.includes ("alright")) {
      return "Goodbye! Have a nice day!";
    } 
    else if (message.includes("2+2") || message.includes ("1+3") || message.includes ("3+1")) {
      return "4";
    }
    else if (message.includes("help")) {
      return "You can ask me about working hours,services and contact";
    } 
    else if (message.includes("hours")) {
      return "9am-5pm";
    }
    else if (message.includes("services")) {
      return "Software development company that ensures the deployment of scalable and efficient softwares";
    }
    else if (message.includes("contact")) {
      return "support@gmail.com";
    }
    else {
      return "Sorry,I don't understand that";
    }
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    const botMessage = { text: getBotReply(input), sender: "bot" };

    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div style={styles.container}>
      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={
              msg.sender === "user"
                ? styles.userMessage
                : styles.botMessage
            }
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div style={styles.inputArea}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={styles.input}
        />
        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}
const styles = {
  container: {
    width: "100vh",
    height: "550px",
    background: "#ffffff",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    margin: "50px auto",
    overflow: "hidden",
    fontFamily: "Arial, sans-serif",
  },

  header: {
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    padding: "15px",
    textAlign: "center",
    fontSize: "18px",
    fontWeight: "bold",
  },

  chatBox: {
    flex: 1,
    padding: "15px",
    overflowY: "auto",
    backgroundColor: "#f4f6fb",
    display: "flex",
    flexDirection: "column",
  },

  inputArea: {
    display: "flex",
    padding: "10px",
    background: "#ffffff",
    borderTop: "1px solid #ddd",
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "20px",
    border: "1px solid #ccc",
    outline: "none",
  },

  button: {
    marginLeft: "10px",
    padding: "10px 15px",
    borderRadius: "20px",
    border: "none",
    background: "#667eea",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },

  userMessage: {
    alignSelf: "flex-end",
    background: "#667eea",
    color: "white",
    padding: "10px 15px",
    borderRadius: "20px 20px 0 20px",
    margin: "5px 0",
    maxWidth: "70%",
  },

  botMessage: {
    alignSelf: "flex-start",
    background: "#e4e6eb",
    color: "#333",
    padding: "10px 15px",
    borderRadius: "20px 20px 20px 0",
    margin: "5px 0",
    maxWidth: "70%",
  },
};


export default Chatbot;