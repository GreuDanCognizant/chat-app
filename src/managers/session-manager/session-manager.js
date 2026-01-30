import formatDateNow from "../../utils/dateFormatter.js";

export default class SessionManager {
    constructor(historySessionsDiv, saveSessionBtn,store,messages) {
        this.sessionState={sessionId:formatDateNow(),messages:[]}
        this.historySessionsDiv = historySessionsDiv;
        this.saveSessionBtn = saveSessionBtn;
        this.store=store;
        this.messages=messages;
        this.saveSessionBtn.addEventListener("click", () => this.createSession());

        this.loadSessions();
    }

    createSession() {
        const sessionId = formatDateNow();
        this.sessionState.sessionId=sessionId;
        this.sessionState.messages=this.getMessagesFromDOM();

        console.log(this.newSession);
        this.store.dispatch({
            type: "ADD_SESSION",
            payload:this.store.getState().historySessions.push(this.sessionState)
        });
        console.log(this.store.getState().historySessions);

        this.addSessionToUI(sessionId);
    }

    loadSessions() {
        const historySessions=this.store.getState().historySessions
        console.log(historySessions)
        historySessions.forEach(el => { el?this.addSessionToUI(el.sessionId):undefined; });
    }

    addSessionToUI(sessionId) {
        if(!sessionId) return;
        const item = document.createElement("div");
        item.className = "history-item";
        item.textContent = sessionId;

        item.onclick = () => {
        };

        this.historySessionsDiv.appendChild(item);
    }
    getMessagesFromDOM() {
        const items = this.messages.querySelectorAll(".message, .message-arrived");
        console.log(items);
        const result = Array.from(items).map(item => {
            const user = item.querySelector("#msg-name")?.innerText || "";
            const time = item.querySelector("#msg-time")?.innerText || "";
            const text = item.querySelector("#msg-text")?.innerText || "";

            return { user, time, text };
        });

        return result;
    }
}
