/* eslint-disable no-useless-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
// import CommonFunction from "src/common/functions/CommonFunction";
import Constant from "src/common/constant/Constant";
import * as Enum from "src/common/enumeration";
import CommonFunction from "src/common/functions/CommonFunction";
import StTeamEditor from "src/components/STControl/StTeamEditor/StTeamEditor.vue";
import IAnswer from "src/model/dictionary/Answer";
import IChaper from "src/model/dictionary/Chaper";
import IExamResponse from "src/model/dictionary/ExamResponse";
import ILevel from "src/model/dictionary/Level";
import ISessionResponse from "src/model/dictionary/SessionResponse";
import IStructureResponse from "src/model/dictionary/StructureResponse";
import ITeacher from "src/model/dictionary/Teacher";
import ISubject from "src/model/Subject";
import StudentService from "src/services/StudentService";
import CustomMixins from "src/common/mixins/CustomMixins.vue";
import { Component, Model, Prop, Vue } from "vue-property-decorator";
import ColumnType from "src/model/dictionary/ColumsType";
import SessionService from "src/services/SessionService";
import IStudent from "src/model/dictionary/Student";
import SessionSocket from "src/socket/SessionSocket";
import ExcelService from "src/services/ExcelService";
import FingerService from "src/services/FingerService";

@Component({
  components: {
    StTeamEditor
  },
  mixins: [CustomMixins]
})
export default class AddSessionDialog extends Vue {
  @Model("input", { type: Boolean, default: false }) show!: boolean;
  @Prop({ type: Number, default: Enum.EditMode.add }) editMode!: Enum.EditMode;
  @Prop({ type: Object })
  session!: ISessionResponse;

  private title = "Điều hành ca thi";
  private waitingSearchingText = "";
  private validSearchingText = "";
  private enumMode = Enum;
  private listStructureAll: Array<IStructureResponse> = [];
  private contentText: {
    content?: any;
    text: string;
  } | null = {
    text: "",
    content: {}
  };

  private answerList: Array<IAnswer> = [
    {
      id: CommonFunction.createUniqueID(),
      content: {
        content: {}
      },
      isRight: false,
      text: ""
    },
    {
      id: CommonFunction.createUniqueID(),
      content: {
        content: {}
      },
      isRight: false,
      text: ""
    }
  ];

  private subject: ISubject | null = null;
  private chapper: IChaper | null = null;
  private levelList: Array<ILevel> = [];
  private level: ILevel | null = null;
  private listSubject: Array<ISubject> = [];
  private listSubjectAll: Array<ISubject> = [];
  private listExam: Array<IExamResponse> = [];
  private listExamAll: Array<IExamResponse> = [];
  private exam: IExamResponse | null = null;
  private dateExam = "";
  private zoomExam = "";
  private parentGroupExam = ""; // Tổ thi
  private groupExam = ""; // Nhóm thi
  private listSemester = Constant.listSemester;
  private semester = Constant.listSemester[0];
  private currentSchoolYear = this.listSchoolYear[0];
  private listTeacher: Array<ITeacher> = [];
  private listStudentWaiting: Array<IStudent> = [];
  private listStudent: Array<IStudent> = [];
  private listStudentValid: Array<IStudent> = [];
  private updateTime = 0;
  private isShowWaiting = this.session.state._id !== Enum.SessionState.doing;

  private teacherColumns = [
    {
      name: "index",
      label: "#",
      field: "index",
      sortable: false,
      align: "left"
    },
    {
      name: "name",
      label: "Họ và tên",
      field: "name",
      sortable: false,
      align: "left"
    },
    {
      name: "department",
      label: "Bộ môn",
      field: "department",
      sortable: false,
      align: "left"
    }
  ];

  private studentColumnsFilter: Array<ColumnType> = [];

  private studentColumns: Array<ColumnType> = [
    {
      name: "index",
      label: "#",
      field: "index",
      sortable: false,
      align: "center"
    },
    {
      name: "code",
      label: "Mã sinh viên",
      field: "code",
      sortable: false,
      align: "center"
    },
    {
      name: "firstN",
      label: "Họ đệm",
      field: "firstN",
      sortable: false,
      align: "left"
    },
    {
      name: "lastN",
      label: "Tên",
      field: "lastN",
      sortable: false,
      align: "left"
    },
    {
      name: "classN",
      label: "Lớp",
      field: "classN",
      sortable: false,
      align: "left"
    },
    {
      name: "tool",
      label: "Tool",
      field: "tool",
      sortable: false,
      align: "center"
    }
  ];

  private studentColumnsValid: Array<ColumnType> = [
    {
      name: "index",
      label: "#",
      field: "index",
      sortable: false,
      align: "center"
    },
    {
      name: "code",
      label: "Mã sinh viên",
      field: "code",
      sortable: false,
      align: "center"
    },
    {
      name: "firstN",
      label: "Họ đệm",
      field: "firstN",
      sortable: false,
      align: "left"
    },
    {
      name: "lastN",
      label: "Tên",
      field: "lastN",
      sortable: false,
      align: "left"
    },
    {
      name: "classN",
      label: "Lớp",
      field: "classN",
      sortable: false,
      align: "left"
    },
    {
      name: "tool",
      label: "Tool",
      field: "tool",
      sortable: false,
      align: "center"
    }
  ];

  private sessionSocket = new SessionSocket();
  private studentLogined = 0;
  private isUsingFinger = true;

  created() {
    // eslint-disable-next-line
    this.checkEndTime();
    this.initTeacher();
    this.initStudent();
    // eslint-disable-next-line
    this.initState();
    this.initTime();
    this.initSocket();
  }

  mounted() {
    // something
  }

  /**
   * Mô tả : Mã ca thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:57 08/08/2025
   */
  get sessionCode() {
    return this.session._id.substr(this.session._id.length - 6).toUpperCase();
  }

  /**
   * Mô tả : Khởi tạo Socket thực hiện kiểm soát sinh viên đăng nhập
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 13:56 08/08/2025
   */
  initSocket() {
    this.sessionSocket.joinRoomSession(this.session._id, "");
    // Hứng sự kiện sinh viên tham gia, xác nhận vào ca thi
    this.sessionSocket.waitAccessToRoomStudent(result => {
      this.alertJoin(result);
    });
    // Sự kiện sinh viên thoát khỏi phòng thi
    this.sessionSocket.disconnectFromSession(result => {
      this.alertJoin(result, false);
    });
  }

  /**
   * Mô tả : Thông báo sinh viên đã tham gia phòng thi
   * @param roomResponse thông tin từ room
   * @param isLogin dạng login hay logout
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:01 12/08/2025
   */
  alertJoin(
    roomResponse: {
      studentCode: string;
      room: string;
      allStudent: Array<string>;
    },
    isLogin = true
  ) {
    const student = this.listStudentValid.find(
      item => item.code === roomResponse.studentCode
    );
    if (student) {
      const dataStudent = Array.from(new Set(roomResponse.allStudent));
      this.studentLogined = dataStudent.length;
      if (isLogin) {
        CommonFunction.showNotify(
          `Sinh viên ${student?.firstN} ${student?.lastN} đã tham gia phòng thi`
        );
      } else {
        CommonFunction.showNotify(
          `Sinh viên ${student?.firstN} ${student?.lastN} đã thoát khỏi phòng thi`,
          "negative"
        );
      }
    }
  }

  /**
   * Mô tả : Dựa vào trạng thái để  hiển thị
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:36 04/08/2025
   */
  initState() {
    this.studentColumnsFilter = this.studentColumns;
    if (this.session.state._id !== Enum.SessionState.prepare) {
      this.studentColumnsFilter = this.studentColumns.filter(item => {
        return item.field !== "finger";
      });
    }
    // if (this.session.state._id === Enum.SessionState.prepare) {
    //   this.isUsingFinger = true;
    //   await this.initFinger();
    // } else {
    //   this.isUsingFinger = false;
    // }
  }

  /**
   * Mô tả : Khởi tạo máy quét vân tay
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 08:14 27/08/2025
   */
  async initFinger() {
    if (!this.isUsingFinger) return;
    let fingerAllObject = this.listStudentWaiting.map(item => {
      return item.fingers;
    });

    fingerAllObject = fingerAllObject.filter(item => item && item.length);
    const data = await FingerService.getFinger(30000);
    if (data.status === Enum.httpStatus.ok && data.data.ErrorCode === 0) {
      const fingerCurrentStudent = data.data.TemplateBase64;

      for (let index = 0; index < fingerAllObject.length; index++) {
        const dataMatch = await FingerService.matchFingerStudent(
          fingerCurrentStudent,
          // fingerStudent
        );

        console.log("dataMatch", dataMatch);
      }

      CommonFunction.showNotify("Lấy vân tay thành công!");
    } else {
      if (!this.isUsingFinger) {
        // eslint-disable-next-line
        this.initFinger();
      }
    }
  }

  /**
   * Mô tả : Filter Môn học
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 15:48 01/08/2025
   */
  filterFn(val: string, update: any) {
    // eslint-disable-next-line
    update(() => {
      if (val === "") {
        this.listSubject = this.listSubjectAll;
      } else {
        const needle = val.toLowerCase();
        this.listSubject = this.listSubjectAll.filter(v => {
          return (
            v.name
              .toLowerCase()
              .removeAccents()
              .indexOf(needle.removeAccents()) > -1 ||
            v.name.getShortWord().toLowerCase() === needle
          );
        });
      }
    });
  }

  /**
   * Mô tả : Khởi tạo danh sách giáo viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17:15 01/08/2025
   */
  initTeacher() {
    if (this.session && this.session.teachers && this.session.teachers.length) {
      this.session.teachers.forEach((item, index) => {
        item.index = index + 1;
      });
    }
  }

  /**
   * Mô tả : Khởi tạo danh sách giáo viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17:15 01/08/2025
   */
  initStudent() {
    if (this.session && this.session.students && this.session.students.length) {
      this.listStudentWaiting = this.session.students.filter(item => {
        return !item.approved;
      });

      this.listStudentWaiting.forEach((item, index) => {
        item.index = index + 1;
      });
      this.listStudentValid = this.session.students.filter(item => {
        return item.approved;
      });
      this.listStudentValid.forEach((item, index) => {
        item.index = index + 1;
      });
    }
  }

  /**
   * Mô tả : Láy list danh sách năm học
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:29 01/08/2025
   */
  get listSchoolYear(): Array<string> {
    const date = new Date();
    let currentYear = date.getFullYear();
    const listYear = [];
    for (let index = 0; index < 5; index++) {
      listYear.push(`${currentYear - 1} - ${currentYear}`);
      currentYear++;
    }
    return listYear;
  }

  /**
   * Mô tả : Khởi tạo thời gian thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:17 01/08/2025
   */
  initDateExam() {
    const date = new Date();
    this.dateExam = CommonFunction.formatDate(date, "d-m-y");
  }

  /**
   * Mô tả : Khởi tạo chế độ cập nhật câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:00 20/07/2025
   */
  async initUpdateQuestion() {
    // some thing
  }

  /**
   * Mô tả : Thay đổi trạng thái Dialog
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:54 11/07/2025
   */
  changeStatusDialog() {
    this.destroySocket();
    this.$emit("input", !this.show);
    this.$emit("updateList", true);
  }

  hide() {
    // do something
  }

  /**
   * Mô tả : Hủy lắng nghe socket
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:50 11/08/2025
   */
  destroySocket() {
    this.sessionSocket.offWaitAccessToRoomStudent();
  }

  /**
   * Mô tả : Thực hiện upload tệp tin
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:47 01/08/2025
   */
  async uploadFile(file: Array<File>) {
    const data = await StudentService.import(file);
    if (data && data.items && data.items.length && data.message) {
      this.listStudent = data.items;
      this.listStudent.forEach((item, index) => {
        item.index = index + +1;
      });
      CommonFunction.showNotify(
        `Có ${this.listStudent.length} sinh viên được đọc từ tệp excel`,
        "positive"
      );
      file = [];
    }
  }

  /**
   * Mô tả : Xóa sinh viên trong dánh sách
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:09 02/08/2025
   */
  deleteStudentRow(code: string) {
    if (this.session && this.session.students && this.session.students.length) {
      this.session.students = this.session.students.filter(item => {
        return item.code !== code;
      });
      this.initStudent();
    }
  }

  /**
   * Mô tả : Xóa toàn bộ danh sách sinh viên đã import
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:11 02/08/2025
   */
  deleteStudentAll() {
    if (this.session && this.session.students && this.session.students.length) {
      this.session.students = [];
    }
  }

  /**
   * Mô tả : Điểm danh
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:06 03/08/2025
   */
  async actionSession() {
    switch (this.session.state._id) {
      case Enum.SessionState.waiting:
        await this.doAction(Enum.SessionState.prepare);
        break;

      case Enum.SessionState.prepare:
        await this.doAction(Enum.SessionState.doing);
        // Khi chuyển trạng thái, tất cả sinh viên đang tham gia hàng chờ sẽ tham gia vào thi
        this.sessionSocket.startSession(this.session._id);
        this.isShowWaiting = false;
        break;

      case Enum.SessionState.doing:
        this.sessionSocket.endSession(this.session._id);

        this.$q.loading.show();
        CommonFunction.showNotify("Sinh viên sẽ có 10 giây để lưu bài thi.");
        setTimeout(() => {
          // eslint-disable-next-line
          this.completeSession();
          this.$q.loading.hide();
        }, 10000);
        break;
      case Enum.SessionState.complete:
        // eslint-disable-next-line
        this.exportFile();
        break;
      default:
        break;
    }
  }

  /**
   * Mô tả : Hoàn thành ca thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:57 12/08/2025
   */
  async completeSession() {
    await this.doAction(Enum.SessionState.complete);
  }

  /**
   * Mô tả : Xuất file Excel
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:39 19/08/2025
   */
  async exportFile() {
    const data = await SessionService.exportPoint(this.session._id);
    ExcelService.dowloadFile(data);
  }

  /**
   * Mô tả :Chuyển trạng thái
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:43 04/08/2025
   */
  async doAction(state: Enum.SessionState) {
    const data = await SessionService.changeSate(this.session._id, state);
    if (data && data.item && data.message) {
      this.session = data.item;
      CommonFunction.showNotify(data.message, "positive");
    }
  }

  /**
   * Mô tả : Xác định có được hành động hay là không?
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:11 04/08/2025
   */
  get isValidToAction() {
    let value = false;
    if (this.session && this.session.state && this.session.state._id) {
      switch (this.session.state._id) {
        case Enum.SessionState.waiting:
          value = true;
          break;

        case Enum.SessionState.prepare:
          value = !!(this.approveStudent && this.approveStudent > 0);
          break;

        case Enum.SessionState.doing:
          value = true;
          break;

        case Enum.SessionState.complete:
          value = true;
          break;

        default:
          value = true;
          break;
      }
    }

    return value;
  }

  /**
   * Mô tả : Hiển thị tác vụ thay đổi trạng thái
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:51 03/08/2025
   */
  get titleAction() {
    let title = "";
    if (this.session && this.session.state && this.session.state._id) {
      switch (this.session.state._id) {
        case Enum.SessionState.waiting:
          title = "Bắt đầu điểm danh";
          break;

        case Enum.SessionState.prepare:
          title = "Bắt đầu làm bài";
          break;

        case Enum.SessionState.doing:
          title = "Đóng ca thi";
          break;

        case Enum.SessionState.complete:
          title = "Tải xuống file điểm";
          break;

        default:
          break;
      }
    }
    return title;
  }

  /**
   * Mô tả : Tìm kiếm sinh viên
   * @param type: 1 - tìm kiếm trong hàng chờ, 2 - tìm kiếm trong hàng đã cho vào
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 02:29 04/08/2025
   */
  filterStudentInList(type = 1) {
    if (type === 1) {
      this.listStudentWaiting = this.session.students.filter(item => {
        return (
          !item.approved &&
          (item.code.toString().includes(this.waitingSearchingText) ||
            this.waitingSearchingText === "")
        );
      });

      this.listStudentWaiting.forEach((item, index) => {
        item.index = index + 1;
      });
    } else {
      this.listStudentValid = this.session.students.filter(item => {
        return (
          item.approved &&
          (item.code.toString().includes(this.validSearchingText) ||
            this.validSearchingText === "")
        );
      });
      this.listStudentValid.forEach((item, index) => {
        item.index = index + 1;
      });
    }
  }

  /**
   * Mô tả : Lấy sinh viên trong hàng đợi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 02:39 04/08/2025
   */
  get waitingStudent() {
    const data = this.session.students.filter(item => {
      return !item.approved;
    });
    return data ? data.length : 0;
  }

  /**
   * Mô tả : Lấy sinh viên đã được duyệt
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 02:39 04/08/2025
   */
  get approveStudent() {
    const data = this.session.students.filter(item => {
      return item.approved;
    });
    return data ? data.length : 0;
  }

  /**
   * Mô tả : Cho toàn bộ sinh viên vào phòng thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17:47 15/08/2025
   */
  async approveAllStudentToSession(isApprove = true) {
    this.$q.loading.show();
    let dataStudent: Array<string> = this.session.students.map(
      item => item._id
    ) as Array<string>;
    dataStudent = dataStudent.filter(item => item);
    const data = await SessionService.approveStudents(
      this.session._id,
      dataStudent,
      isApprove
    );
    if (data) {
      this.session.students.forEach(student => {
        student.approved = isApprove;
      });
      this.initStudent();
    }
    this.$q.loading.hide();
  }

  /**
   * Mô tả : Cho sinh viên vào phong thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:07 05/08/2025
   */
  async approveStudentToSession(student: IStudent) {
    this.$q.loading.show();
    if (student && student._id) {
      const data = await SessionService.approveStudent(
        this.session._id,
        student._id
      );

      if (data && data.item) {
        CommonFunction.showNotify(
          `Sinh viên ${student.firstN} ${student.lastN} vào phòng thi thành công`
        );
        // Cập nhật lại dánh sách sinh viên
        const indexDelete = this.session.students.findIndex(item => {
          return item._id === student._id;
        });

        if (indexDelete > -1) {
          this.session.students.splice(indexDelete, 1);
          this.session.students.push(data.item);
          this.initStudent();
        }
      }
    }
    this.$q.loading.hide();
  }

  /**
   * Mô tả : Cho sinh viên vào phong thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:07 05/08/2025
   */
  async kickStudentFromSession(student: IStudent) {
    this.$q.loading.show();
    if (student && student._id) {
      const data = await SessionService.kickStudent(
        this.session._id,
        student._id
      );

      if (data && data.item) {
        CommonFunction.showNotify(
          `Sinh viên ${student.firstN} ${student.lastN} đã được chuyển sang danh sách chờ`
        );
        // Cập nhật lại dánh sách sinh viên
        const indexDelete = this.session.students.findIndex(item => {
          return item._id === student._id;
        });

        if (indexDelete > -1) {
          data.item.approved = false;
          this.session.students.splice(indexDelete, 1);
          this.session.students.push(data.item);
          this.initStudent();
        }
      }
    }
    this.$q.loading.hide();
  }

  /**
   * Mô tả : Lấy thời gian kết thúc
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:56 05/08/2025
   */
  get endTime() {
    const startTime = this.session.startedD;
    const date = new Date(startTime);
    const timeOut = this.session.exam.structure.time;
    const endTime = new Date(date.getTime() + timeOut * 60000);
    return endTime;
  }

  /**
   * Mô tả : Lấy thời gian còn lại của ca thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:02 05/08/2025
   */
  get remainTime() {
    // eslint-disable-next-line
    this.updateTime;
    const endTime = new Date(this.endTime).getTime();
    // const timeOut = this.session.exam.structure.time * 60000;
    const currentTime = new Date().getTime();
    const remainTime = endTime - currentTime;
    const minutes = Math.floor(remainTime / 60000);
    const minutesString = minutes < 10 ? `0${minutes}` : minutes;
    const second = Math.floor((remainTime * 60) / 60000 - minutes * 60);
    const secondString = second < 10 ? `0${second}` : second;
    return `${minutesString}:${secondString}`;
  }

  /**
   * Mô tả : Khởi tạo thời gian chạy
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:17 05/08/2025
   */
  initTime() {
    // eslint-disable-next-line
    const a = setInterval(async () => {
      this.updateTime++;
      if (a) {
        const result = await this.checkEndTime();
        if (result) {
          clearInterval(a);
        }
      }
    }, 1000);
  }

  /**
   * Mô tả : Kiểm tra xem đã hết giờ thi chưa
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 02:09 05/08/2025
   */
  async checkEndTime(): Promise<boolean> {
    if (this.session.state._id === Enum.SessionState.doing) {
      const endTime = new Date(this.endTime).getTime();
      // const timeOut = this.session.exam.structure.time * 60000;
      const currentTime = new Date().getTime();
      const remainTime = endTime - currentTime;

      // Nếu mà nhỏ hơn 0 thì tự hoàn thành ca thi
      if (remainTime <= 0) {
        await this.completeSession();
        this.sessionSocket.endSession(this.session._id);
        return true;
      }
      return false;
    }
    return true;
  }

  /**
   * Mô tả : Thêm sinh viên vào phòng thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:56 06/08/2025
   */
  addStudentMore() {
    this.isShowWaiting = !this.isShowWaiting;
    // do somthing
  }

  /**
   * Mô tả : Thêm thời gian
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:56 06/08/2025
   */
  addTimeMore() {
    // do somthing
  }
}
