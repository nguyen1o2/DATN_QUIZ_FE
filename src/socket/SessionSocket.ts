import Constant from "src/common/constant/Constant";
import io from "socket.io-client";
// import Config from "src/config/config";

export default class SessionSocket {
  protected socket = io(window.__stteam.Config.API_Socket, {
    transports: ["websocket", "polling", "flashsocket"],
    reconnection: true
  });

  /**
   * Mô tả : Join Room thi
   * @param sessionID id phòng
   * @param studentID id sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 13:13 08/08/2025
   */
  joinRoomSession(sessionID: string, studentCode: string) {
    this.socket.emit(Constant.eventEmitSocket.joinRoom, {
      room: sessionID,
      studentCode: studentCode
    });
  }

  /**
   * Mô tả : Bắt đầu ca thi từ phía giảng viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:47 11/08/2025
   */
  startSession(room: string) {
    this.socket.emit(Constant.eventEmitSocket.startSession, room);
  }

  /**
   * Mô tả : Kết thúc ca thi từ phía giảng viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:47 11/08/2025
   */
  endSession(room: string) {
    this.socket.emit(Constant.eventEmitSocket.endSession, room);
  }

  /**
   * Mô tả : Xác nhận vào phòng
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 13:30 08/08/2025
   */
  waitAccessToRoom(callback: (reuslt: any) => void) {
    this.socket.on(Constant.eventOnSocket.joinRoom, result => {
      return callback(result);
    });
  }

  /**
   * Mô tả : Hứng sự kiện kết thúc bài thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:57 15/08/2025
   */
  waitEndSession(callback: (reuslt: any) => void) {
    this.socket.on(Constant.eventOnSocket.teacherEndSession, result => {
      return callback(result);
    });
  }

  /**
   * Mô tả : Hủy sự kiện truy cập vào room
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:48 11/08/2025
   */
  offWaitEndSession() {
    this.socket.off(Constant.eventOnSocket.teacherEndSession);
  }

  /**
   * Mô tả : Hứng sự kiện giáo viên bắt đầu ca thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:33 12/08/2025
   */
  waitToDoing(callback: (reuslt: any) => void) {
    this.socket.on(
      Constant.eventOnSocket.teacherConfirmStartSession,
      result => {
        debugger;
        return callback(result);
      }
    );
  }

  /**
   * Mô tả : Xác nhận vào phòng
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 13:30 08/08/2025
   */
  waitAccessToRoomStudent(callback: (reuslt: any) => void) {
    this.socket.on(Constant.eventOnSocket.joinRoomStudent, result => {
      return callback(result);
    });
  }

  /**
   * Mô tả : Hủy sự kiện truy cập vào room
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:48 11/08/2025
   */
  offWaitAccessToRoomStudent() {
    this.socket.off(Constant.eventOnSocket.joinRoomStudent);
  }

  /**
   * Mô tả : Sự kiên sinh viên thoát khỏi phòng thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:59 11/08/2025
   */
  disconnectFromSession(callback: (reuslt: any) => void) {
    this.socket.on(Constant.eventOnSocket.disconnectRoomStudent, result => {
      return callback(result);
    });
  }
}
