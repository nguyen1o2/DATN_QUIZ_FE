import CommonFunction from "src/common/functions/CommonFunction";
import LocalStorage from "src/common/functions/LocalStorage";
import SessionService from "src/services/SessionService";
import CustomMixins from "src/common/mixins/CustomMixins.vue";
import ISessionResponse from "src/model/dictionary/SessionResponse";
import { Component, Vue } from "vue-property-decorator";
import IStudent from "src/model/dictionary/Student";
import ISubject from "src/model/Subject";
import SessionSocket from "src/socket/SessionSocket";
import STSession from "src/common/functions/Session";
import SessionKey from "src/common/constant/SessionKey";
import Constant from "src/common/constant/Constant";
import * as Enum from "src/common/enumeration";

type StudentInfo = {
  room: string;
  studentId: string;
};

@Component({
  mixins: [CustomMixins]
})
export default class LoginForm extends Vue {
  private sessionCode = "";
  private studentCode = "";
  private showSuccess = false;
  private session: ISessionResponse | null = null;
  private student: IStudent | null = null;
  private subject: ISubject | null = null;
  private sessionSocket = new SessionSocket();
  private isShowClose = true;

  created() {
    this.initLogin();
    this.initSocket();
  }

  /**
   * Mô tả: Tự động xóa các thông tin lưu khi đăng nhập vào hệ thống
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 03/04/2025
   */
  autoClearLogin() {
    LocalStorage.clearAll();
  }

  /**
   * Mô tả : Thực hiện kiểm tra trong session, nếu đã đăng nhập trước đó thì hiển thị luôn thông tin
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 15:49 08/08/2025
   */
  initLogin() {
    const data: string | null = STSession.getItem(SessionKey.StudentSocket);
    if (data) {
      const studentInfo: StudentInfo = JSON.parse(data);
      console.log(studentInfo);
    }
  }

  /**
   * Mô tả: Thực hiện login vào quản trị
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 03/04/2025
   */
  async login() {
    const data = await SessionService.getInforStudentSession(
      this.sessionCode,
      this.studentCode
    );
    if (data && data.session && data.student) {
      this.session = data.session;
      this.student = data.student;
      this.subject = data.session.subject;
      CommonFunction.showNotify("Đã tìm thấy ca thi", "positive");
      this.showSuccess = true;
    } else {
      CommonFunction.showNotify(
        "Không tìm thấy ca thi nào phù hợp với mã sinh viên của bạn",
        "warning"
      );
    }
  }

  /**
   * Mô tả : Xác nhận thông tin thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:28 07/08/2025
   */
  confirmTest() {
    // Thực hiện xác nhận thông tin đăng nhập ca thi
    if (this.session && this.session._id && this.student && this.student.code) {
      this.sessionSocket.joinRoomSession(this.session?._id, this.student?.code);
      this.isShowClose = false;
      // Nếu đang thi thì vào phòng thi luôn
      if (this.session.state._id === Enum.SessionState.doing) {
        // eslint-disable-next-line
        this.$router.push({
          name: Constant.router.studentDoing.name
        });
      }
    }
  }

  /**
   * Mô tả : Khởi tạo event socket
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 15:33 08/08/2025
   */
  initSocket() {
    this.sessionSocket.waitAccessToRoom(result => {
      if (result) {
        // Xác thực thông tin lưu dưới session
        STSession.setItem(SessionKey.StudentSocket, JSON.stringify(result));
        this.isShowClose = false;
      }
    });

    // Xác nhận chuyển vào trạng thái thi
    this.sessionSocket.waitToDoing(() => {
      // eslint-disable-next-line
      this.$router.push({
        name: Constant.router.studentDoing.name
      });
    });
  }

  /**
   * Mô tả : Xử lý không đúng thông tin đăng nhập
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:48 07/08/2025
   */
  existLogin() {
    CommonFunction.showNotify(
      "Cần nhập lại thông tin để tham dự thi",
      "warning"
    );
    this.showSuccess = false;
    this.studentCode = "";
  }
}
