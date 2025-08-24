/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Vue, Component, Model, Prop } from "vue-property-decorator";
import * as Enum from "src/common/enumeration";
import RoleServices from "src/services/RoleServices";
import IFeature from "src/model/dictionary/Features";
import CommonFunction from "src/common/functions/CommonFunction";
import IRole from "src/model/dictionary/Roles";

@Component
export default class AddRoleDialog extends Vue {
  // Hiển thị Diadog
  @Prop({ default: Enum.EditMode.add }) editMode!: Enum.EditMode;
  @Prop({ default: null }) role!: IRole;

  @Model("input", { type: Boolean, default: false }) show!: boolean;

  private maximizedToggle = true;
  private title = "Thêm quyền";
  private listSelectedRole: Array<string> = [];

  private isAdded = false;
  private features: Array<IFeature> = [];

  private nameRole = "";

  async created() {
    await this.initFeatures();
    if (this.editMode === Enum.EditMode.add) {
      this.title = "Thêm quyền";
    } else {
      this.title = "Cập nhật quyền";
      this.initUpdateData();
    }
  }

  /**
   * Mô tả : Khởi tạo dữ liệu cập nhật
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:56 19/08/2025
   */
  initUpdateData() {
    if (this.role) {
      this.nameRole = this.role.name;
      for (let index = 0; index < this.role.features.length; index++) {
        const element = this.role.features[index];
        this.listSelectedRole.push(element._id);
        if (element.childs && element.childs.length) {
          const data = element.childs.map(item => item._id);
          this.listSelectedRole = this.listSelectedRole.concat(data);
        }
      }
    }
  }

  /**
   * Mô tả : Khởi tạo danh sách quyền hạn
   * @param
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:05 19/08/2025
   */
  async initFeatures() {
    const data = await RoleServices.getFeatures();
    if (data) {
      this.features = data;
    }
  }

  /**
   * Mô tả : Check tên quyền
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:49 19/08/2025
   */
  checkNameRole() {
    // Thực hiện check tên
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

  addRoleFunc(event: any) {
    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "update"
    ) {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      this.updateRole();
      return;
    }

    this.isAdded = true;
    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "one"
    ) {
      // eslint-disable-next-line
      this.addRole();
    }

    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "multiple"
    ) {
      // a
    }
  }

  /**
   * Mô tả: Cập nhật thông tin bộ môn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 09/04/2025
   */
  async updateRole() {
    const data = await RoleServices.update(this.role._id, this.nameRole, this.listSelectedRole);
    if (data && data.message) {
      CommonFunction.showNotify(data.message);
      this.$emit("updateList", true);
      this.changeStatusDialog();
    }
  }

  /**
   * Mô tả: Cập nhật thông tin bộ môn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 09/04/2025
   */
  async addRole() {
    const data = await RoleServices.add(this.nameRole, this.listSelectedRole);
    if (data && data.message) {
      CommonFunction.showNotify(data.message);
      this.$emit("updateList", true);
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
