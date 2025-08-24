/* eslint-disable @typescript-eslint/no-floating-promises */
import * as Enum from "src/common/enumeration";
import CommonFunction from "src/common/functions/CommonFunction";
import AddAccountDialog from "src/components/teacher/Dialogs/AddAccount/AddAccount.vue";
import IUser from "src/model/dictionary/User";
import DepartmentSerivces from "src/services/DepartmentSerivces";
import UserServices from "src/services/UserServices";
import { Component, Vue } from "vue-property-decorator";

type DepartmentTable = {
  _id: string;
  index: number;
  name: string;
  createrName: string;
  createrDate: string;
  updateName: string;
  updateDate: string;
};
@Component({
  components: {
    AddAccountDialog
  }
})
export default class ComponentName extends Vue {
  private selectedDepartment: Array<DepartmentTable> = [];
  private showLoadingTable = false;
  private dataTable: Array<IUser> = [];
  private editMode: Enum.EditMode = Enum.EditMode.none;
  private columns = [
    {
      name: "index",
      label: "#",
      field: "index",
      sortable: false,
      classes: "index-table",
      align: "center"
    },
    {
      name: "email",
      label: "Email",
      field: "email",
      sortable: true,
      align: "left"
    },
    {
      name: "name",
      label: "Tên giảng viên",
      field: "name",
      sortable: true,
      align: "left"
    },
    {
      name: "departmentN",
      label: "Bộ môn",
      field: "departmentN",
      sortable: true,
      align: "center"
    },
    {
      name: "subjects",
      label: "Môn giảng dạy",
      field: "subjects",
      sortable: true,
      align: "left"
    },
    {
      name: "roles",
      label: "Quyền",
      field: "roles",
      sortable: true,
      align: "center"
    },
    {
      name: "created",
      label: "Tạo mới",
      field: "created",
      sortable: true,
      align: "center"
    },
    {
      name: "updated",
      label: "Cập nhật",
      field: "updated",
      sortable: true,
      align: "center"
    },
    {
      name: "tool",
      label: "Công cụ",
      field: "tool",
      sortable: false,
      align: "center"
    }
  ];

  private isShowAddAccount = false;
  private currentId = "";
  private currentName = "";
  private showDelete = false;
  private account: IUser | null = null;

  created() {
    this.initUser();
  }

  /**
   * Mô tả: Khởi tạo dữ liệu bộ môn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 05/04/2025
   */
  async initUser() {
    this.dataTable = [];
    const data = await UserServices.get();
    if (data && data.items) {
      data.items.forEach((item, index) => {
        if (
          item &&
          item.department &&
          item.department.name &&
          item.department.name.length
        ) {
          item.departmentN = item.department.name;
        }
        item.index = index + 1;
      });
      this.dataTable = data.items;
    }
  }

  /**
   * Mô tả: Cập nhật dữ liệu lên table
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 05/04/2025
   */
  updateData(value: boolean) {
    if (value) {
      this.initUser();
    }
  }

  /**
   * Mô tả: Thêm bộ môn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 04/04/2025
   */
  addDepartment() {
    this.currentId = "";
    this.currentName = "";
    this.editMode = Enum.EditMode.add;
    this.isShowAddAccount = !this.isShowAddAccount;
  }

  /**
   * Mô tả: Chỉnh sửa bộ môn
   * @param {type} id:ID của bộ môn cần chỉnh sửa
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 09/04/2025
   */
  editAccountRow(account: IUser) {
    this.account = account;
    this.editMode = Enum.EditMode.edit;
    this.isShowAddAccount = !this.isShowAddAccount;
  }

  /**
   * Mô tả : Kích hoạt tài khoản
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:20 15/08/2025
   */
  async activeAccount(account: IUser) {
    if (account) {
      const active = account?.active;
      const data = await UserServices.active(!active, account?._id);
      if (data && data.message) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        account.active = !active;
        if (active) {
          CommonFunction.showNotify(data.message, "negative");
        } else {
          CommonFunction.showNotify(data.message);
        }
      }
    }
  }

  /**
   * Mô tả: Xóa bộ môn đã chọn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 06/04/2025
   */
  deleteDepartment() {
    this.$q
      .dialog({
        title: "Xác nhận xóa",
        message: "Bạn có chắc chắn xóa dữ liệu đã chọn?",
        persistent: true,
        ok: {
          push: true,
          label: "Xóa dữ liệu",
          color: "negative"
        },
        cancel: {
          push: true,
          label: "Hủy thao tác"
        }
      })
      .onCancel(() => {
        // nothing
      })
      .onOk(() => {
        this.handleDeleteDepartment();
      });
  }

  /**
   * Mô tả: Xử lý xóa dữ liệu
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 06/04/2025
   */
  handleDeleteDepartment() {
    let ids: Array<string> = [];
    ids = this.selectedDepartment.map(item => {
      return item._id;
    });
    this.deleteByIds(ids);
  }

  /**
   * Mô tả: Xóa bộ môn theo mảng
   * @param {type} ids: Mảng _id cần xóa
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 06/04/2025
   */
  async deleteByIds(ids: Array<string>) {
    const data = await DepartmentSerivces.delete(ids);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (data && data.message) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      CommonFunction.showNotify(data.message);
      this.resetSelected();
      this.updateData(true);
    }
  }

  /**
   * Mô tả: Reset dữ liệu được chọn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 06/04/2025
   */
  resetSelected() {
    this.selectedDepartment = [];
  }
}
