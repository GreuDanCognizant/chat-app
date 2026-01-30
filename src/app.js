import UI from "./render-components/ui.js";

export const App=()=>{
   const ui = new UI(document.querySelector("#messages"), 
      document.querySelector("#chat-input"), 
      document.querySelector("#send-btn"), 
      document.querySelector("#dark-mode-btn"),
      document.querySelector("#save-session-btn"),
      document.querySelector(".history-sessions"));
   ui.bindEvents();
}