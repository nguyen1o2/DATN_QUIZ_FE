/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import CommonFunction from "src/common/functions/CommonFunction";
import DepartmentSerivces from "src/services/DepartmentSerivces";
import { Vue, Component, Model, Prop } from "vue-property-decorator";
import * as Enum from "src/common/enumeration";
type dataAddDepartment = {
  message: string;
};
@Component
export default class AddDepartmentDialog extends Vue {
  // Hiển thị Diadog
  @Prop({ default: Enum.EditMode.none }) editMode!: Enum.EditMode;

  @Prop({ type: String, default: "" }) currentId!: string;
  @Prop({ type: String, default: "" }) currentName!: string;

  @Model("input", { type: Boolean, default: false }) show!: boolean;

  private maximizedToggle = true;
  private title = "Thêm mới bộ môn";

  private isAdded = false;

  private nameDepartment = "";

  created() {
    this.nameDepartment =
      this.currentName && this.currentName.length ? this.currentName : "";
    if (this.editMode === Enum.EditMode.add) {
      this.title = "Thêm mới bộ môn";
    } else {
      this.title = "Cập nhật bộ môn";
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

  async addDepartment(event: any) {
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
      const data: dataAddDepartment = await DepartmentSerivces.add(
        this.nameDepartment
      );
      if (data && data.message) {
        CommonFunction.showNotify(data.message, "positive");
        this.changeStatusDialog();
        this.$emit("updateData", true);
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
      this.$emit("updateData", true);
      this.changeStatusDialog();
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
