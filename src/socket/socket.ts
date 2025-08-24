import io from "socket.io-client";
// import Config from "src/config/config";

export default class STSocket {
  protected socket = io(window.__stteam.Config.API_Socket, {
    transports: ["websocket", "polling", "flashsocket"]
  });

  protected connect() {
    this.socket.connect();
  }

  protected initConnect() {
    this.connect();
  }
}
