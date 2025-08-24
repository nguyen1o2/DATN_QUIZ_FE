/* eslint-disable no-useless-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
// import CommonFunction from "src/common/functions/CommonFunction";
import CommonFunction from "src/common/functions/CommonFunction";
import AddingStudentParams from "src/model/dictionary/AddingStudentParams";
import AddingStudentResponse from "src/model/dictionary/AddingStudentResponse";
import StudentResponse from "src/model/services/StudentResponsive";
import StudentService from "src/services/StudentService";
import FingerService from "src/services/FingerService";
import IFinger from "src/model/dictionary/FingerResponse";
import * as Enum from "src/common/enumeration";
import { Vue, Component, Model, Prop } from "vue-property-decorator";
// type dataAddDepartment = {
//   message: string;
// };
@Component
export default class AddStudentDialog extends Vue {
  @Model("input", { type: Boolean, default: false }) show!: boolean;
  @Prop({ type: Number, default: Enum.EditMode.add }) editMode!: Enum.EditMode;
  @Prop({ type: Object, default: null }) student!: StudentResponse;

  private modeAdding = ["addByHand", "addByExcel"];

  private title = "Thêm sinh viên";

  // Mã sinh viên
  private codeStudent = "";
  private classStudent = "";
  private firstNameStudent = "";
  private lastNameStudent = "";
  private errorStringStudentCode = "Mã sinh viên đã tồn tại";
  private isValidStudentCode = true;
  private updateFinger = 0;
  private isFingerShow = true;
  private fingers: Array<IFinger | null> = [];

  private tab: string = this.modeAdding[0];

  created() {
    this.isValidStudentCode = true;
    if (this.editMode === Enum.EditMode.edit && this.student) {
      this.title = "Cập nhật thông tin";
      this.codeStudent = this.student.code;
      this.classStudent = this.student.classN;
      this.firstNameStudent = this.student.firstN;
      this.lastNameStudent = this.student.lastN;
      this.fingers = JSON.parse(JSON.stringify(this.student.fingers));
      this.handleFinger();
    }
  }

  /**
   * Mô tả : Xử lý dữ liệu đầu vào của finger
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:23 18/08/2025
   */
  handleFinger() {
    for (let index = 0; index < 4; index++) {
      if (!this.fingers[index]) {
        this.fingers[index] = null;
      }
    }
  }

  get isAddStudentMode() {
    return this.editMode === Enum.EditMode.add;
  }

  /**
   * Mô tả : Lấy vân tay
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:48 17/08/2025
   */
  getFinger() {
    this.isFingerShow = !this.isFingerShow;
  }

  /**
   * Mô tả : Lấy toàn bộ vân tay
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:13 18/08/2025
   */
  async getAllFinger(index = 0) {
    if (index < 4) {
      await this.getFingerDemo(index);
      await this.getAllFinger(index + 1);
    }
  }

  /**
   * Mô tả : Láy vân tay demo
   * @param index: Số thứ tự vân tay muốn lấy
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:50 17/08/2025
   */
  async getFingerDemo(index: number) {
    this.fingers[index] = { status: 1 };
    this.updateFinger++;
    const data = await FingerService.getFinger();
    if (data.status === Enum.httpStatus.ok && data.data.ErrorCode === 0) {
      this.fingers[index] = data.data;
      CommonFunction.showNotify("Lấy vân tay thành công!");
    } else {
      this.fingers[index] = null;
      CommonFunction.showNotify(
        "Đã có lỗi xảy ra khi lấy vân tay!",
        "negative"
      );
    }
    this.updateFinger++;
  }

  /**
   * Mô tả : Lấy thông tin ảnh dựa vào BMPBase64
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:37 18/08/2025
   */
  getBaseImage(BMPBase64: string) {
    return `data:image/bmp;base64,${BMPBase64}`;
  }

  /**
   * Mô tả : Thay đổi trạng thái Dialog
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:54 11/07/2025
   */
  changeStatusDialog() {
    this.resetData();
    this.$emit("input", !this.show);
  }

  /**
   * Mô tả : Reset dữ liệu
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:26 11/07/2025
   */
  resetData() {
    this.codeStudent = "";
    this.classStudent = "";
    this.firstNameStudent = "";
    this.lastNameStudent = "";
  }

  /**
   * Mô tả : Focus vào input đầu tiên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:29 11/07/2025
   */
  forcusFirstInput() {
    if (this.$refs && this.$refs.studentCode) {
      const inputElement = this.$refs.studentCode as Vue;
      if (inputElement && inputElement.$el) {
        const element = inputElement.$el as HTMLLabelElement;
        if (element && typeof element.focus === "function") element.focus();
      }
    }
  }

  hide() {
    // do something
  }

  /**
   * Mô tả : Thêm sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 15:05 11/07/2025
   */
  addStudent(event: any) {
    if (
      !this.codeStudent.toString().length ||
      !this.classStudent.length ||
      !this.firstNameStudent.length ||
      !this.lastNameStudent.length
    ) {
      return;
    }
    if (!this.isValidStudentCode) {
      if (this.$refs && this.$refs.studentCode) {
        const inputElement = this.$refs.studentCode as Vue;
        if (inputElement && inputElement.$el) {
          const element = inputElement.$el as HTMLLabelElement;
          if (element && typeof element.focus === "function") element.focus();
        }
      }
    }
    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "one"
    ) {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      this.handleAddingStudent();
      return;
    }

    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "multiple"
    ) {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      this.handleAddingStudent(true);
      return;
    }

    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "update"
    ) {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      this.handleUpdateStudent();
      return;
    }
  }

  /**
   * Mô tả : Cập nhật thông tin sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:27 11/07/2025
   */
  async handleUpdateStudent() {
    const dataClone: StudentResponse = CommonFunction.removeReferenceObject(
      this.student
    );
    dataClone.code = this.codeStudent;
    dataClone.classN = this.classStudent;
    dataClone.firstN = this.firstNameStudent;
    dataClone.lastN = this.lastNameStudent;
    if (this.fingers && this.fingers.length) {
      dataClone.fingers = FingerService.getFingerShortHand(this.fingers);
    }

    const result: { message: string } = await StudentService.update(dataClone);
    if (result && result.message) {
      CommonFunction.showNotify("Cập nhật thành công", "positive");
    } else {
      CommonFunction.showNotify("Đã có lỗi xảy ra", "negative");
    }
  }

  /**
   * Mô tả : Xử ký thêm Sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 15:29 11/07/2025
   */
  async handleAddingStudent(isContinue = false) {
    const params: Array<AddingStudentParams> = [
      {
        code: this.codeStudent,
        classN: this.classStudent,
        firstN: this.firstNameStudent,
        lastN: this.lastNameStudent
      }
    ];
    const result: AddingStudentResponse = await StudentService.add(params);
    // Thêm thành công
    if (result && result.message) {
      CommonFunction.showNotify("Thêm sinh viên thành công", "positive");

      if (!isContinue) {
        this.resetData();
        this.$emit("input", false);
      } else {
        this.resetData();
        this.forcusFirstInput();
      }
    }
  }

  /**
   * Mô tả : Validate mã sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:06 11/07/2025
   */
  async validateStudentCode() {
    if (this.codeStudent && this.codeStudent.toString().length) {
      const params: {
        code: string;
        _id?: string;
      } = {
        code: this.codeStudent
      };
      if (this.editMode === Enum.EditMode.edit) {
        params._id = this.student._id;
      }
      const data = await StudentService.checkStudentCode(params);
      if (!data) {
        this.errorStringStudentCode = "Mã sinh viên đã tồn tại";
        this.isValidStudentCode = false;
      }
    } else {
      this.errorStringStudentCode = "Mã sinh viên không được để trống";
      this.isValidStudentCode = false;
    }
  }

  /**
   * Mô tả : Sự kiện thay đổi dữ liệu mã sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:57 11/07/2025
   */
  changeDataStudentCode() {
    this.isValidStudentCode = true;
  }
}
