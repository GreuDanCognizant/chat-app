import ChatMessages from "../chat-messages-manager/chat-messages.js";

export default class FetchSocket {
  constructor(messageElement){
    this.socket = new WebSocket("ws://localhost:3000");
    this.chatMessage=new ChatMessages();
    this.messageElement=messageElement;

    this.socket.onopen = () => {
      this.socket.send("Connected from client");
    };

    this.socket.onmessage = (event) => {
      this.messageElement.appendChild(this.handleIncomingMessages(event.data));
    };

    this.socket.onerror = (err) => {
      console.error("WebSocket error:", err);
    };

    this.socket.onclose = () => {
      console.log("Connection closed");
    };
  };

  handleIncomingMessages(data) {
    return this.chatMessage.createMessageBubble(data, new Date(), "Bot");
  }

  send(message) { 
    if (this.socket.readyState === WebSocket.OPEN) 
    { 
      this.socket.send(message); 
    } else { 
      console.warn("Socket not open");
    } 
  }
}
