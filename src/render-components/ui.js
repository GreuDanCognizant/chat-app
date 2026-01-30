import createStore from "../redux-store/storage.js";
import reducer from "../redux-store/reducer.js";
import ChatMessages from "../managers/chat-messages-manager/chat-messages.js";
import FetchSocket from "../managers/socket-manager/fetch-socket.js";
import SessionManager from "../managers/session-manager/session-manager.js";

export default class UI {
    constructor(messagesElement, textInputElement, sendButtonElement, darkModeBtn, saveSessionBtn, historySessions) {
        this.messagesElement = messagesElement;
        this.textInputElement = textInputElement;
        this.sendButtonElement = sendButtonElement;
        this.darkModeBtn = darkModeBtn;
        this.historySessions = historySessions;
        this.saveSessionBtn = saveSessionBtn;

        this.chatMessages = new ChatMessages();
        this.socket = new FetchSocket(messagesElement);

        const initialState =
            JSON.parse(localStorage.getItem("appState")) || { buttonActive: false, historySessions: [] };
        this.store = createStore(reducer, initialState);
        
        this.sessionManager = new SessionManager(historySessions, saveSessionBtn,this.store,messagesElement);

        this.store.subscribe(() => {
            const state = this.store.getState();

            if (state.buttonActive) {
                document.body.classList.add("dark-mode");
                document.querySelector("#dark-mode-btn").innerHTML = "☀️";
            } else {
                document.body.classList.remove("dark-mode");
                document.querySelector("#dark-mode-btn").innerHTML = "🌙";
            }

            localStorage.setItem("appState", JSON.stringify(state));
        });
    }

    bindEvents() {
        this.sendButtonElement.addEventListener("click", () => {
            this.handleSendMessage();
        });

        this.textInputElement.addEventListener("keydown", e => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                this.handleSendMessage();
            }
        });

        this.darkModeBtn.addEventListener("click", () => {
            this.store.dispatch({ type: "TOGGLE_BUTTON", payload: this.store.getState() });
        });
    }

    handleSendMessage() {
        const text = this.textInputElement.value.trim();
        if (!text) return;

        const messageBubble = this.chatMessages.createMessageBubble(text);
        this.messagesElement.appendChild(messageBubble);
        this.socket.send(text);
        this.messagesElement.scrollTop = this.messagesElement.scrollHeight;

        this.textInputElement.value = "";
    }
}
