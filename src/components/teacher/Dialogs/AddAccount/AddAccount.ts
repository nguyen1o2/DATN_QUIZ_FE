/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import Constant from "src/common/constant/Constant";
import * as Enum from "src/common/enumeration";
import CommonFunction from "src/common/functions/CommonFunction";
import AddAccountParam from "src/model/dictionary/AddAccountParam";
import IDepartment from "src/model/dictionary/Department";
import IRole from "src/model/dictionary/Roles";
import IUser from "src/model/dictionary/User";
import ISubject from "src/model/Subject";
import DepartmentSerivces from "src/services/DepartmentSerivces";
import RoleServices from "src/services/RoleServices";
import SubjectService from "src/services/SubjectService";
import UserServices from "src/services/UserServices";
import { Component, Model, Prop, Vue } from "vue-property-decorator";

@Component
export default class AddAccountDialog extends Vue {
  // Hiển thị Diadog
  @Prop({ default: Enum.EditMode.none }) editMode!: Enum.EditMode;

  @Prop({ type: String, default: "" }) currentId = "";

  @Prop({ type: Object, default: "" }) account!: IUser;

  @Model("input", { type: Boolean, default: false }) show!: boolean;

  private maximizedToggle = true;
  private title = "Thêm mới tài khoản";
  private enumMode = Enum;
  private roles: Array<IRole> = [];
  private departments: Array<IDepartment> = [];
  private subjects: Array<ISubject> = [];
  private isAdded = false;
  private isErrorEmail = false;
  private isErrorRePassword = false;
  private accountParam: AddAccountParam = {
    email: "",
    firstN: "",
    lastN: "",
    password: "",
    confirmPassword: "",
    roles: [],
    subjects: [],
    department: ""
  };

  async created() {
    await this.initField();
  }

  /**
   * Mô tả : Khả dụng thêm hay không?
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:29 15/08/2025
   */
  get isValidToAdd() {
    const dataAccountParam: Record<string, string | string[]> = (this
      .accountParam as unknown) as Record<string, string | string[]>;
    for (const property in dataAccountParam) {
      // eslint-disable-next-line
      const data: string | Array<string> = dataAccountParam[property];
      if (!data.length) {
        return false;
      }
    }
    if (this.isErrorEmail) return false;
    if (this.isErrorRePassword) return false;
    return true;
  }

  /**
   * Mô tả : Khả dụng cập nhật hay không?
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:29 15/08/2025
   */
  get isValidToUpdate() {
    const dataAccountParam: Record<string, string | string[]> = (this
      .accountParam as unknown) as Record<string, string | string[]>;
    for (const property in dataAccountParam) {
      // eslint-disable-next-line
      const data: string | Array<string> = dataAccountParam[property];
      if (
        !data.length &&
        property !== "password" &&
        property !== "confirmPassword"
      ) {
        return false;
      }
    }
    if (this.isErrorEmail) return false;
    if (this.isErrorRePassword) return false;
    return true;
  }

  /**
   * Mô tả : Reset dữ liệu form
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:13 15/08/2025
   */
  resetData() {
    this.accountParam = {
      email: "",
      firstN: "",
      lastN: "",
      password: "",
      confirmPassword: "",
      roles: [],
      subjects: [],
      department: ""
    };
  }

  /**
   * Mô tả : Lấy các thông tin binding lên danh sách để tạo user
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:28 15/08/2025
   */
  async initField() {
    const data = await SubjectService.get();
    if (data && data.items) {
      this.subjects = data.items;
    }

    const data2 = await RoleServices.get();
    if (data2 && data2.items) {
      this.roles = data2.items;
    }

    const data3 = await DepartmentSerivces.get();
    if (data3 && data3.items) {
      this.departments = data3.items;
    }

    // Gán thông tin cần cập nhật
    if (this.editMode === Enum.EditMode.edit) {
      const indexSuff = this.account.email.indexOf(Constant.suffixEmail);
      if (indexSuff > -1) {
        this.accountParam.email = this.account.email.slice(0, indexSuff);
      } else {
        this.accountParam.email = "";
      }
      this.accountParam.firstN = this.account.firstN;
      this.accountParam.lastN = this.account.lastN;
      this.accountParam.department = this.account.department._id;
      this.accountParam.roles = this.account.roles.map(item => item._id);
      this.accountParam.subjects = this.account.subjects.map(item => item._id);
    }
  }

  /**
   * Mô tả : Sự kiện thay đổi mật khẩu
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:09 15/08/2025
   */
  changeRepassword() {
    if (this.accountParam.password === this.accountParam.confirmPassword) {
      this.isErrorRePassword = false;
    } else {
      this.isErrorRePassword = true;
    }
  }

  /**
   * Mô tả : Sự kiện thay đổi tài khoản
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 13:54 15/08/2025
   */
  async changeAccount() {
    const email: string = this.accountParam.email;
    let data = null;
    if (this.editMode === Enum.EditMode.edit) {
      data = await UserServices.check(email, this.account._id);
    } else {
      data = await UserServices.check(email);
    }
    if (data.status === Enum.httpStatus.ok) {
      this.isErrorEmail = false;
    } else {
      this.isErrorEmail = true;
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
    this.$emit("updateData", true);
    this.$emit("input", !this.show);
  }

  /**
   * Mô tả : Cập nhật tài khoản
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 15:36 15/08/2025
   */
  async updateAccount() {
    const param = {
      roles: this.accountParam.roles,
      subjects: this.accountParam.subjects,
      active: this.account.active,
      logs: this.account.logs,
      isAdmin: this.account.isAdmin,
      _id: this.account._id,
      email: this.accountParam.email,
      firstN: this.accountParam.firstN,
      lastN: this.accountParam.lastN,
      department: this.accountParam.department,
      name: this.account.name,
      id: this.account._id
    };
    const data = await UserServices.update(param);
    if (data && data.message) {
      CommonFunction.showNotify(data.message, "positive");
      // this.changeStatusDialog();
    } else {
      CommonFunction.showNotify(Constant.errorMessage, "positive");
    }
  }

  /**
   * Mô tả : Thêm tài khoản
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:44 15/08/2025
   */
  async addAccount(event: any) {
    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "update"
    ) {
      // eslint-disable-next-line
      this.updateAccount();
      return;
    }

    this.isAdded = true;
    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "one"
    ) {
      const data = await UserServices.add(this.accountParam);
      if (data && data.message) {
        CommonFunction.showNotify(data.message, "positive");
        this.changeStatusDialog();
      } else if (
        data &&
        data.status &&
        data.status === Enum.httpStatus.notAllowed
      ) {
        CommonFunction.showNotify("Email không đúng định dạng", "negative");
      } else {
        CommonFunction.showNotify("Đã có lỗi xảy ra", "negative");
      }
    }

    if (
      event.submitter &&
      event.submitter.name &&
      event.submitter.name === "multiple"
    ) {
      const data = await UserServices.add(this.accountParam);
      if (data && data.message) {
        CommonFunction.showNotify(data.message, "positive");
      }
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
