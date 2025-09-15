const express = require("express");
const WebSocket = require("ws");
const pty = require("node-pty");
const http = require("http");
const { exec } = require('child_process');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.static("public"));

wss.on("connection", (ws) => {
  const shell = pty.spawn(`${process.env.CONNECT_CMD}`, `${process.env.CONNECT_CMD_ARGS}`.split(' '), {
    name: "xterm-color",
    cols: 80,
    rows: 30,
    cwd: process.env.HOME,
    env: process.env,
  });

  shell.on("data", (data) => {
    ws.send(data);
  });

  ws.on("message", (msg) => {
    shell.write(msg);
  });

  shell.on("close", () => {
    ws.send("\r\nProcess exited.\r\n");
  });
  ws.on("close", (code, reason) => {
    shell.write("\rQ\r")
  });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
})

app.get("/start", (req, res) => {
  exec(`${process.env.START_CMD}`, (error, stdout, stderr) => {
  if (error) {
    console.error(`Execution error: ${error.message}`);
    return res.status(500).send(`Error: ${error.message}`);
  }
  if (stderr) {
    console.error(`Script stderr: ${stderr}`);
    return res.status(500).send(`Stderr: ${stderr}`);
  }
  console.log(`Script output: ${stdout}`);
  res.send(`Script executed successfully:\n${stdout}`);
  });
})

app.get("/stop", (req, res) => {
  exec(`${process.env.STOP_CMD}`, (error, stdout, stderr) => {
  if (error) {
    console.error(`Execution error: ${error.message}`);
    return res.status(500).send(`Error: ${error.message}`);
  }
  if (stderr) {
    console.error(`Script stderr: ${stderr}`);
    return res.status(500).send(`Stderr: ${stderr}`);
  }
  console.log(`Script output: ${stdout}`);
  res.send(`Script executed successfully:\n${stdout}`);
  });
})

app.get("/poweron", (req, res) => {
  exec(`${process.env.POWERON_CMD}`, (error, stdout, stderr) => {
  if (error) {
    console.error(`Execution error: ${error.message}`);
    return res.status(500).send(`Error: ${error.message}`);
  }
  if (stderr) {
    console.error(`Script stderr: ${stderr}`);
    return res.status(500).send(`Stderr: ${stderr}`);
  }
  console.log(`Script output: ${stdout}`);
  res.send(`Script executed successfully:\n${stdout}`);
  });
})

app.get("/shutdown", (req, res) => {
  exec(`${process.env.SHUTDOWN_CMD}`, (error, stdout, stderr) => {
  if (error) {
    console.error(`Execution error: ${error.message}`);
    return res.status(500).send(`Error: ${error.message}`);
  }
  if (stderr) {
    console.error(`Script stderr: ${stderr}`);
    return res.status(500).send(`Stderr: ${stderr}`);
  }
  console.log(`Script output: ${stdout}`);
  res.send(`Script executed successfully:\n${stdout}`);
  });
})
