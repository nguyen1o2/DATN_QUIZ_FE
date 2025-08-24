/* eslint-disable no-useless-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
// import CommonFunction from "src/common/functions/CommonFunction";
import { Vue, Component, Model, Prop } from "vue-property-decorator";
import * as Enum from "src/common/enumeration";
import Constant from "src/common/constant/Constant";
import SubjectService from "src/services/SubjectService";
import CommonFunction from "src/common/functions/CommonFunction";
import ISubject from "src/model/Subject";
// type dataAddDepartment = {
//   message: string;
// };
@Component
export default class AddSubjectDialog extends Vue {
  // Hiển thị Diadog
  @Prop({ default: Enum.EditMode.none }) editMode: Enum.EditMode | undefined;

  @Prop({ type: String, default: "" }) currentId = "";
  @Prop({ type: String, default: "" }) currentName = "";
  @Prop({ type: Object as () => ISubject, default: {} }) subject!: ISubject;

  @Model("input", { type: Boolean, default: false }) show!: boolean;

  private title = "Thêm mới";
  private maximizedToggle = true;
  private optionCreditSubject = Constant.creditSubject;
  private creditSubject? = 1;
  private codeSubject: string | undefined = "";
  private nameSubject = "";
  private arrCreditSubject?: Array<{ name: string }> = [];

  updated() {
    this.resetForm();
  }

  changeStatusDialog() {
    this.$emit("input", !this.show);
  }

  addSubject(event: any) {
    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "one"
    ) {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      this.handleAddingSubject();
      return;
    }

    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "multiple"
    ) {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      this.handleAddingSubject(true);
      return;
    }

    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "update"
    ) {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      this.handleUpdateSubjet();
      return;
    }
  }

  /**
   * Mô tả: Cập nhật môn học
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23/04/2025
   */
  async handleUpdateSubjet() {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const params: any = {
      _id: this.subject._id,
      code: this.codeSubject,
      name: this.nameSubject,
      chapters: this.arrCreditSubject,
      credits: this.creditSubject
    };
    const data = await SubjectService.update(params);
    if (data.message) {
      CommonFunction.showNotify(data.message, "positive");
      this.changeStatusDialog();
    } else {
      CommonFunction.showNotify("Đã có lỗi xảy ra", "negative");
    }
  }

  /**
   * Mô tả: Xóa chương môn học
   * @param {Number} index: Index chương muốn xóa
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 19/04/2025
   */
  deleteCredit(index: number) {
    if (this.arrCreditSubject && this.arrCreditSubject[index]) {
      this.arrCreditSubject.splice(index, 1);
    }
  }

  /**
   * Mô tả: Bổ sung thêm credit cho môn học
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 19/04/2025
   */
  addCredit() {
    if (this.arrCreditSubject) {
      this.arrCreditSubject.push({
        name: ""
      });
    }
  }

  /**
   * Mô tả: Xóa toàn bộ Credit
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 19/04/2025
   */
  deleteAllCredit() {
    this.arrCreditSubject = [];
  }

  /**
   * Mô tả: Reset form thêm thông tin
   * @param {type} param1: Mô tả
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21/04/2025
   */
  resetForm() {
    if (this.editMode === Enum.EditMode.add) {
      this.codeSubject = "";
      this.nameSubject = "";
      this.creditSubject = 1;
      this.deleteAllCredit();
    }

    if (this.editMode === Enum.EditMode.edit) {
      this.codeSubject = this.subject.code;
      this.nameSubject = this.subject.name;
      this.creditSubject = this.subject.credits;
      this.arrCreditSubject = this.subject.chapters;
    }
  }

  /**
   * Mô tả: Thêm mới môn học
   * @param {boolean} isContinue Có tiếp tục thêm nữa không
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17/04/2025
   */
  async handleAddingSubject(isContinue = false) {
    const dataResponsive = await SubjectService.add(
      this.codeSubject,
      this.nameSubject,
      this.creditSubject,
      this.arrCreditSubject
    );
    if (dataResponsive.message) {
      CommonFunction.showNotify(dataResponsive.message, "positive");
      if (!isContinue) {
        this.$emit('updateData', true);
        this.changeStatusDialog();
      } else {
        this.resetForm();
      }
    }
  }

  hide() {
    //
  }

  /**
   * Mô tả: Xử lý ẩn hiện form thêm thông tin
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22/04/2025
   */
  handleFormTool(mode: Enum.EditMode) {
    if (this.editMode === mode) return true;
    if (this.editMode === mode) return true;
    return false;
  }
}
