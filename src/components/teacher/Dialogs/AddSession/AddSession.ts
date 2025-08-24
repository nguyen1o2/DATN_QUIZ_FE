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
import IQuestionResponse from "src/model/dictionary/QuestionResponse";
import ISessionParam from "src/model/dictionary/SessionParam";
import IStructureResponse from "src/model/dictionary/StructureResponse";
// import ITeacher from "src/model/dictionary/Teacher";
import IUser from "src/model/dictionary/User";
import ISubject from "src/model/Subject";
import ExamService from "src/services/ExamService";
import SessionService from "src/services/SessionService";
import StudentService from "src/services/StudentService";
import UserServices from "src/services/UserServices";
import { Component, Model, Prop, Vue } from "vue-property-decorator";

@Component({
  components: {
    StTeamEditor
  }
})
export default class AddSessionDialog extends Vue {
  @Model("input", { type: Boolean, default: false }) show!: boolean;
  @Prop({ type: Number, default: Enum.EditMode.add }) editMode!: Enum.EditMode;
  @Prop({ type: Object })
  question!: IQuestionResponse;

  private title = "Thêm mới ca thi";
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
  private listTeacher: Array<IUser> = [];
  private listTeacherSelection: Array<IUser> = [];
  private listStudent: Array<{
    index?: number;
    classN: string;
    code: string;
    firstN: string;
    lastN: string;
  }> = [];

  private teacherColumns = [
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

  private studentColumns = [
    {
      name: "index",
      label: "#",
      field: "index",
      sortable: false,
      align: "left"
    },
    {
      name: "code",
      label: "Mã sinh viên",
      field: "code",
      sortable: false,
      align: "left"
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

  async created() {
    if (this.question && this.editMode === Enum.EditMode.edit) {
      //   await this.initUpdateQuestion();
    } else {
      // eslint-disable-next-line
      this.initTeacher();
      this.initDateExam();
      await this.initExam();
      // eslint-disable-next-line
      this.initSubject();
    }
  }

  mounted() {
    // something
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
  async initTeacher() {
    const data = await UserServices.get();
    if (data && data.items && data.items.length) {
      this.listTeacher = data.items;
      // this.listTeacher = this.listTeacher.filter(item => item.active);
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
   * Mô tả : Khởi tạo danh sách môn học
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:38 14/07/2025
   */
  initSubject() {
    if (this.listExamAll && this.listExamAll.length) {
      const listSubject: Array<ISubject> = [];
      this.listExamAll.forEach(exam => {
        if (exam && exam.subject) {
          const subject = exam.subject;
          if (!listSubject.some(item => item._id === subject._id)) {
            listSubject.push(subject);
          }
        }
      });
      this.listSubject = listSubject;
      this.listSubjectAll = listSubject;
      if (this.listSubject[0]) {
        this.subject = this.listSubject[0];
        this.initExamSubject();
      }
    }
  }

  /**
   * Mô tả : Khởi tạo exam theo subject
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:50 01/08/2025
   */
  initExamSubject() {
    this.listExam = this.listExamAll.filter(item => {
      return item.subject._id === this.subject?._id;
    });
    this.exam = this.listExam[0];
  }

  /**
   * Mô tả : Khởi tạo danh sách ca thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:48 01/08/2025
   */
  async initExam() {
    const data = await ExamService.get();
    if (data && data.items && data.items.length) {
      this.listExamAll = data.items;
    }
  }

  /**
   * Mô tả : Sự kiện thay đổi môn học
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:47 14/07/2025
   */
  changeSubject() {
    if (this.subject && this.subject.chapters && this.subject.chapters.length) {
      this.chapper = this.subject.chapters[0];
    }
  }

  /**
   * Mô tả : Thay đổi trạng thái Dialog
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:54 11/07/2025
   */
  changeStatusDialog() {
    this.$emit("input", !this.show);
  }

  hide() {
    // do something
  }

  /**
   * Mô tả : Check điều kiện xem có disable button đi hay là không?
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:46 14/07/2025
   */
  get isValidToSave() {
    const hasCorrectAnswer =
      this.answerList &&
      this.answerList.length >= 2 &&
      this.answerList.some(item => {
        return item.isRight;
      });
    return (
      this.contentText?.text.length &&
      this.subject &&
      this.level &&
      this.chapper &&
      hasCorrectAnswer
    );
  }

  /**
   * Mô tả : Thêm mới câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:35 15/07/2025
   */
  async addNewSession() {
    if (this.subject && this.exam) {
      const param: ISessionParam = {
        subject: this.subject?._id,
        examD: this.dateExam,
        examRoom: this.zoomExam,
        schoolYear: this.currentSchoolYear,
        exam: this.exam._id,
        group: this.parentGroupExam,
        semester: this.semester,
        students: this.listStudent.map(item => {
          return {
            code: item.code,
            firstN: item.firstN,
            lastN: item.lastN,
            classN: item.classN
          };
        }),
        teachers: this.listTeacherSelection.map(item => item._id)
      };
      const result = await SessionService.add(param);
      if (result && result.message) {
        this.changeStatusDialog();
        CommonFunction.showNotify("Thêm ca thi thành công", "positive");
        this.$emit("updateList", true);
      } else {
        CommonFunction.showNotify("Đã có lỗi xảy ra", "negative");
      }
    }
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
   * Mô tả : Được phép thêm ca thi hay là không?
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:22 01/08/2025
   */
  get isValidAddAble() {
    return !!(
      this.subject &&
      this.dateExam.length &&
      this.zoomExam &&
      this.zoomExam.length &&
      this.parentGroupExam &&
      this.parentGroupExam.length &&
      this.groupExam &&
      this.groupExam.length &&
      this.semester &&
      this.currentSchoolYear &&
      this.exam &&
      this.listTeacherSelection &&
      this.listTeacherSelection.length &&
      this.listStudent.length
    );
  }

  get isEmptySubject() {
    if (this.subject) return CommonFunction.isEmptyObject(this.subject);
    return true;
  }

  /**
   * Mô tả : Xóa sinh viên trong dánh sách
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:09 02/08/2025
   */
  deleteStudentRow(code: string) {
    this.listStudent = this.listStudent.filter(item => {
      return item.code !== code;
    });
  }

  /**
   * Mô tả : Xóa toàn bộ danh sách sinh viên đã import
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:11 02/08/2025
   */
  deleteStudentAll() {
    this.listStudent = [];
  }
}
