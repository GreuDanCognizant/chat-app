export default class ChatMessages{
    constructor(){};

    createMessageBubble(text,dateTime,user) {
        const nameElement = document.createElement("div"); 
        nameElement.className = user ? "msg-name-arived" : "msg-name"; 
        nameElement.textContent = user?user:"me";
        const msg = document.createElement("div");
        msg.className = user?"message-arived":"message";

        const textElement = document.createElement("div");
        textElement.className = user?"msg-text-arived":"msg-text";
        textElement.textContent = text;

        const timeElement = document.createElement("div");
        timeElement.className = user?"msg-time-arived":"msg-time";

        const now = dateTime? new Date(dateTime):new Date();
        const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        const date = now.toLocaleDateString();

        timeElement.textContent = `${time}, ${date}`;
        msg.appendChild(nameElement);
        msg.appendChild(textElement);
        msg.appendChild(timeElement);
        
        return msg;
    }
}