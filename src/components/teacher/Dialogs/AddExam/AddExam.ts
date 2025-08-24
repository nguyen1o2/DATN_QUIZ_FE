/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import CommonFunction from "src/common/functions/CommonFunction";
import DepartmentSerivces from "src/services/DepartmentSerivces";
import { Vue, Component, Model, Prop } from "vue-property-decorator";
import * as Enum from "src/common/enumeration";
import ISubject from "src/model/Subject";
import SubjectService from "src/services/SubjectService";
import IStructureResponse from "src/model/dictionary/StructureResponse";
import StructureService from "src/services/StructureService";
import ExamService from "src/services/ExamService";
type dataAddDepartment = {
  message: string;
};
@Component
export default class AddDepartmentDialog extends Vue {
  // Hiển thị Diadog
  @Prop({ default: Enum.EditMode.none }) editMode!: Enum.EditMode;

  @Prop({ type: String, default: "" }) currentId = "";
  @Prop({ type: String, default: "" }) currentName = "";

  @Model("input", { type: Boolean, default: false }) show!: boolean;

  private maximizedToggle = true;
  private listSubject: Array<ISubject> = [];
  private listStructure: Array<IStructureResponse> = [];
  private listStructureAll: Array<IStructureResponse> = [];
  private subject: ISubject | null = null;
  private structure: IStructureResponse | null = null;
  private title = "Thêm mới đề thi";
  private codeExam = "";
  private isValidExamCode = true;
  private errorStringStudentCode = "";

  private isAdded = false;

  private nameDepartment =
    this.currentName && this.currentName.length ? this.currentName : "";

  async created() {
    await this.initStructure();
    await this.initListSubject();
  }

  /**
   * Mô tả : Khởi tạo cấu trúc đề thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:32 31/07/2025
   */
  async initListSubject() {
    const data = await SubjectService.get();
    if (data && data.items && data.items.length) {
      this.listSubject = data.items.filter(item => {
        return this.listStructureAll.some(item2 => {
          return item._id === item2.subject._id;
        });
      });
      if (this.listSubject && this.listSubject.length) {
        this.subject = this.listSubject[0];
        this.initFirstValueStructure();
      }
    }
  }

  /**
   * Mô tả : Validate exam code
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 02:13 31/07/2025
   */
  async validateExamCode() {
    if (this.codeExam && this.codeExam.toString().length) {
      const data = await ExamService.check(this.codeExam);
      if (!data) {
        this.errorStringStudentCode = "Mã đề thi đã tồn tại";
        this.isValidExamCode = false;
      } else {
        this.isValidExamCode = true;
      }
    } else {
      this.errorStringStudentCode = "Mã đề thi không được để trống";
      this.isValidExamCode = false;
    }
  }

  /**
   * Mô tả : Khởi tạo cấu trúc đề thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:32 31/07/2025
   */
  async initStructure() {
    const data = await StructureService.get();
    if (data && data.items && data.items.length) {
      this.listStructureAll = data.items;
      this.listStructureAll = this.listStructureAll.filter(item => {
        return item.approved;
      })
    }
  }

  /**
   * Mô tả : Khởi tạo giá trị đầu tiên cho cấu trúc
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:47 31/07/2025
   */
  initFirstValueStructure() {
    this.listStructure = this.listStructureAll.filter(item => {
      return item.subject._id === this.subject?._id;
    });
    this.structure = this.listStructure[0];
  }

  /**
   * Mô tả : Sự kiện thay đổi môn học dẫn đến cấu trúc môn thay đổi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:36 31/07/2025
   */
  changeSubject() {
    this.listStructure = this.listStructureAll.filter(item => {
      return item.subject._id === this.subject?._id;
    });
    if (this.listStructure && this.listStructure.length) {
      this.structure = this.listStructure[0];
    } else {
      this.structure = null;
    }
  }

  /**
   * Mô tả: Kiểm tra có phải thêm không
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 09/04/2025
   */
  get isAddMode() {
    return this.editMode === Enum.EditMode.add;
  }

  /**
   * Mô tả: Kiểm tra có phải sửa không
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 09/04/2025
   */
  get isDeleteMode() {
    return this.editMode === Enum.EditMode.edit;
  }

  /**
   * Mô tả: thay đổi thuộc tính của dialog
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 05/04/2025
   */
  changeStatusDialog() {
    this.$emit("input", !this.show);
  }

  async addExam(event: any) {
    if (!this.isValidExamCode) {
      CommonFunction.showNotify(this.errorStringStudentCode, "negative");
      return;
    }
    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "update"
    ) {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      this.updateDepartment();
      return;
    }

    this.isAdded = true;
    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "one"
    ) {
      const code = this.codeExam;
      const structure = this.structure?._id || "";
      const subject = this.subject?._id || "";
      const data = await ExamService.add(code, structure, subject);
      if (data && data.message) {
        CommonFunction.showNotify(data.message, "positive");
        this.$emit("updateList", true);
        this.changeStatusDialog();
      } else if (data && data.status === Enum.httpStatus.bad && data.data) {
        CommonFunction.showNotify(data.data.data, "negative");
      }
    }

    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "multiple"
    ) {
      const data: dataAddDepartment = await DepartmentSerivces.add(
        this.nameDepartment
      );
      if (data && data.message) {
        CommonFunction.showNotify(data.message, "positive");
      }
    }
  }

  /**
   * Mô tả: Cập nhật thông tin bộ môn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 09/04/2025
   */
  async updateDepartment() {
    const updateResponsive = await DepartmentSerivces.update(this.currentId, {
      name: this.nameDepartment
    });

    if (updateResponsive && updateResponsive.message) {
      CommonFunction.showNotify(updateResponsive.message);
    }
  }

  /**
   * Mô tả: Xử lý sau khi form bị tắt
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 05/04/2025
   */
  hide() {
    this.$emit("updateData", this.isAdded);
    this.$nextTick(() => {
      this.isAdded = false;
    });
  }
}
