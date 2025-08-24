import SessionKey from "src/common/constant/SessionKey";
import STSession from "src/common/functions/Session";
import CustomMixins from "src/common/mixins/CustomMixins.vue";
import SessionService from "src/services/SessionService";
import ISessionResponse from "src/model/dictionary/SessionResponse";
import IQuestionResponse from "src/model/dictionary/QuestionResponse";
import IAnswer from "src/model/dictionary/Answer";
import IStudent from "src/model/dictionary/Student";
import { Component, Vue } from "vue-property-decorator";
import CommonFunction from "src/common/functions/CommonFunction";
import StTeamWatch from "src/components/STControl/StTeamWatch.vue";
import ISubject from "src/model/Subject";
import IExamResponse from "src/model/dictionary/ExamResponse";
import Constant from "src/common/constant/Constant";
import SessionSocket from "src/socket/SessionSocket";
import { Notify } from "quasar";
import * as Enum from "src/common/enumeration";

@Component({
  components: {
    StTeamWatch
  },
  mixins: [CustomMixins]
})
export default class StudentDoing extends Vue {
  private session: ISessionResponse | null = null;
  private student: IStudent | null = null;
  private subject: ISubject | null = null;
  private exam: IExamResponse | null = null;
  private questions: Array<IQuestionResponse> = [];
  private commonFunction = CommonFunction;
  private autoSave: any = 0;
  private isShowTogglePanel = false;
  private isShowPoint = false;
  private showMessageGiveTest = false;
  private timeRemain = "00:00";
  private updateTime = 0;
  private messeageEnd =
    "Ca thi sẽ kết thúc trong vòng <strong>{0} giây</strong> nữa. Hãy kiểm tra kỹ bài thi.";

  private sessionSocket = new SessionSocket();

  async created() {
    await this.initQuestion();
    this.initTime();
    this.initTimeUpdate();
    this.initSocketStudent();
    this.initAutoSave();
  }

  beforeDestroy() {
    this.offSocket();
    if (this.autoSave) {
      clearInterval(this.autoSave);
    }
  }

  /**
   * Mô tả : Khởi tạo thời gian
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:58 16/08/2025
   */
  initTime() {
    if (this.session && this.exam && this.exam.structure) {
      const startTime = this.session.startedD;
      const date = new Date(startTime);
      const timeOut = this.exam.structure.time;
      const endTimeM = new Date(date.getTime() + timeOut * 60000);
      const endTime = endTimeM.getTime();

      const currentTime = new Date().getTime();
      const remainTime = endTime - currentTime;
      const minutes = Math.floor(remainTime / 60000);
      const minutesString = minutes < 10 ? `0${minutes}` : minutes;
      const second = Math.floor((remainTime * 60) / 60000 - minutes * 60);
      const secondString = second < 10 ? `0${second}` : second;
      // return `${minutesString}:${secondString}`;
      this.timeRemain = `${minutesString}:${secondString}`;
    } else {
      this.timeRemain = "00:00";
    }
  }

  /**
   * Mô tả : Cập nhật time
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:08 16/08/2025
   */
  initTimeUpdate() {
    setInterval(() => {
      this.initTime();
    }, 1000);
  }

  /**
   * Mô tả : Xử lý off các event
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:03 15/08/2025
   */
  offSocket() {
    this.sessionSocket.offWaitEndSession();
  }

  /**
   * Mô tả : Khởi tạo sự kiện hứng socket từ session
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:55 15/08/2025
   */
  initSocketStudent() {
    if (this.session && this.student) {
      this.sessionSocket.joinRoomSession(this.session._id, this.student.code);
      this.sessionSocket.waitEndSession(() => {
        // eslint-disable-next-line
        this.handleEndSessionFromTeacher();
      });
    }
  }

  /**
   * Mô tả : Xử lý sự kiện kết thúc bài thi từ phía giáo viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:59 15/08/2025
   */
  async handleEndSessionFromTeacher() {
    await this.saveTest();
    let time = 10;

    const endNotify = Notify.create({
      color: "primary",
      group: false, // required to be updatable
      message: this.messeageEnd.formatText(time),
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      position: "top",
      timeout: 1,
      html: true
    });

    const a = setInterval(() => {
      time = time - 1;
      endNotify({
        message: this.messeageEnd.formatText(time)
      });
    }, 1000);
    setTimeout(() => {
      clearTimeout(a);
      this.$q.loading.show();
      setTimeout(() => {
        // eslint-disable-next-line
        this.initQuestion();
        this.$q.loading.hide();
      }, 5000);
    }, 10000);
  }

  /**
   * Mô tả : Bật tắt panel câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:56 11/08/2025
   */
  togglePanel() {
    this.isShowTogglePanel = !this.isShowTogglePanel;
  }

  /**
   * Mô tả : Scroll tới câu hỏi cần
   * @param id câu hỏi cần tơi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:08 11/08/2025
   */
  scrollToQuestion(id: string) {
    const elm = document.getElementById(id);
    if (elm) {
      elm.classList.add("blink-question");
      setTimeout(() => {
        elm.classList.remove("blink-question");
      }, 600);
      elm.scrollIntoView({
        // behavior: "smooth"
      });
    }
  }

  /**
   * Mô tả : Thực hiện tự động lưu bài của sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:26 08/08/2025
   */
  initAutoSave() {
    this.autoSave = setInterval(() => {
      // eslint-disable-next-line
      this.saveTest();
    }, 30000);
  }

  /**
   * Mô tả : Lưu bài thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:26 09/08/2025
   */
  async saveTest(byHand = false) {
    if (
      this.session &&
      this.session._id &&
      this.student &&
      this.student.code &&
      this.student.exam
    ) {
      const data = await SessionService.saveTest(
        this.session?._id,
        this.student?.code,
        this.student?.exam,
        byHand
      );
      if (data) {
        console.log("success");
      }
    }
  }

  /**
   * Mô tả : Khởi tạo danh sách câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:51 08/08/2025
   */
  async initQuestion() {
    const session: string | null = STSession.getItem(SessionKey.StudentSocket);
    // Nếu tồn tại ca thi, thực hiện binding dữ liệu
    if (session && session.length) {
      const room: {
        room: string;
        studentCode: string;
      } = JSON.parse(session);
      const roomInfo = await SessionService.getInforStudentSession(
        room.room.substr(room.room.length - 6).toLowerCase(),
        room.studentCode
      );

      if (
        roomInfo &&
        (roomInfo.session.state._id === Enum.SessionState.doing ||
          roomInfo.session.state._id === Enum.SessionState.complete) &&
        roomInfo.student &&
        roomInfo.student.exam &&
        roomInfo.student.exam.questions &&
        roomInfo.student.exam.questions.length
      ) {
        this.session = roomInfo.session;
        this.student = roomInfo.student;
        this.subject = roomInfo.session.subject;
        this.exam = roomInfo.session.exam;
        this.questions = roomInfo.student.exam.questions;
        for (let index = 0; index < this.questions.length; index++) {
          if (
            this.questions[index] &&
            this.questions[index].answers &&
            this.questions[index].answers.length
          ) {
            this.questions[index].remain = false;
            if (this.checkIsMultipleAnswer(this.questions[index].answers)) {
              this.$set(this.questions[index], "successQuestion", false);
            }
            for (
              let index2 = 0;
              index2 < this.questions[index].answers.length;
              index2++
            ) {
              if (
                this.questions[index].answers[index2].checked === undefined ||
                this.questions[index].answers[index2].checked === null
              ) {
                this.$set(
                  this.questions[index].answers[index2],
                  "checked",
                  false
                );
              }
            }
          }
        }
        if (
          roomInfo.session.state._id === Enum.SessionState.complete ||
          roomInfo.student.exam.isEnd
        ) {
          this.isShowPoint = true;
        }
      } else {
        // eslint-disable-next-line
        this.$router.push({
          name: Constant.router.studentLogin.name
        });
      }
    } else {
      // Nếu không chuyển hướng về đăng nhập
      // eslint-disable-next-line
      this.$router.push({
        name: Constant.router.studentLogin.name
      });
    }
  }

  /**
   * Mô tả : Mô tả code
   * @param answers: Danh sách các câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:46 08/08/2025
   */
  checkIsMultipleAnswer(answers: Array<IAnswer>) {
    const right = answers.filter(item => item.isRight);
    return !!(right.length > 1);
  }

  /**
   * Mô tả : Nộp bài thi (popup)
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:49 08/08/2025
   */
  giveTest() {
    this.showMessageGiveTest = true;
  }

  /**
   * Mô tả : Nộp bài thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:49 08/08/2025
   */
  async sendTest() {
    await this.saveTest(true);
    // eslint-disable-next-line
    this.initQuestion();
  }

  updateValueQuestion(questionId: string, answersId: string) {
    const index = this.questions.findIndex(item => {
      return item._id === questionId;
    });
    if (index > -1) {
      if (this.questions[index] && this.questions[index].answers) {
        const index2 = this.questions[index].answers.findIndex(item => {
          return item._id === answersId;
        });

        this.questions[index].answers.forEach(item => {
          item.checked = false;
        });

        if (index2 > -1) {
          this.questions[index].answers[index2].checked = true;
        }
      }
    }
  }

  /**
   * Mô tả : Kiểm tra em có câu trả lời hay là chưa
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:46 11/08/2025
   */
  hasQuestion(question: IQuestionResponse) {
    let className = "";

    if (question && question.answers && question.answers.length) {
      const hasAnswer = question.answers.some(item => {
        return item.checked;
      });
      if (hasAnswer) {
        className = "active";
      }

      if (question.remain) {
        className = `${className} remain`;
      } else {
        className = `${className}`;
      }
    }
    return className;
  }

  /**
   * Mô tả : Lấy số câu hỏi đã trả lời
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:28 12/08/2025
   */
  get answeredByStudent() {
    if (this.questions && this.questions.length) {
      const all = this.questions.length;
      const did = this.questions.filter(item => {
        return item.answers.some(item2 => {
          return item2.checked;
        });
      });
      return `${did.length}/${all}`;
    }
    return "";
  }
}
