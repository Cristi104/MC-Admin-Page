const term = new Terminal();
term.open(document.getElementById("terminal"));
<!-- const w = document.getElementById("terminal").offsetWidth; -->
<!-- const h = document.getElementById("terminal").offsetHeight; -->
<!-- term.resize(w/9, h/17); -->


document.getElementById("connect").addEventListener("click", (e) => {
  const socket = new WebSocket(`ws://${window.location.host}`);
  socket.onmessage = (event) => {
    term.write(event.data);
  };
  term.onData(e => {
    socket.send(e)
  });
})
document.getElementById("start").addEventListener("click", (e) => {
  fetch("/start");
})
document.getElementById("stop").addEventListener("click", (e) => {
  fetch("/stop");
})
document.getElementById("poweron").addEventListener("click", (e) => {
  fetch("/poweron");
})
document.getElementById("shutdown").addEventListener("click", (e) => {
  fetch("/shutdown");
})
