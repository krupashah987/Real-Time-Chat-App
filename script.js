const socket = new WebSocket("ws://localhost:3000");

const messages = document.getElementById("messages");

socket.onmessage = function(event){

let msg = document.createElement("div");
msg.className = "message";
msg.textContent = event.data;

messages.appendChild(msg);

messages.scrollTop = messages.scrollHeight;

};

function sendMessage(){

let input = document.getElementById("messageInput");

socket.send(input.value);

input.value = "";

}