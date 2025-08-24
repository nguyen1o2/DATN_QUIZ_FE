import IRole from "src/model/dictionary/Roles";
import RoleServices from "src/services/RoleServices";
import AddRoleDialog from "src/components/teacher/Dialogs/AddRole/AddRole.vue";
import CustomMixins from "src/common/mixins/CustomMixins.vue";
import { Component, Vue } from "vue-property-decorator";
import * as Enum from "src/common/enumeration";

@Component({
  components: {
    AddRoleDialog
  },
  mixins: [CustomMixins]
})
export default class RoleContent extends Vue {
  private selectedRole = [];
  private showLoadingTable = false; // Hiển thị loading table khi đang load dữ liệu
  private isShowAddRole = false;
  private role: IRole | null = null;
  // Khai báo column cho bảng
  private columns = [
    {
      name: "index",
      label: "#",
      field: "index",
      sortable: false,
      classes: "index-table"
    },
    {
      name: "name",
      label: "Tên quyền",
      field: "name",
      sortable: true,
      align: "left"
    },
    {
      name: "createrName",
      label: "Người tạo mới",
      field: "createrName",
      sortable: true,
      align: "center"
    },
    {
      name: "createdD",
      label: "Ngày tạo mới",
      field: "createdD",
      sortable: true,
      align: "center"
    },
    {
      name: "updateName",
      label: "Người cập nhật",
      field: "updateName",
      sortable: true,
      align: "center"
    },
    {
      name: "updateDate",
      label: "Ngày cập nhật",
      field: "updateDate",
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

  private dataTable: Array<IRole> = [];
  private editMode = Enum.EditMode.add;

  async created() {
    await this.getDataRole();
  }

  /**
   * Mô tả : Lấy danh sách quyền
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:45 18/08/2025
   */
  async getDataRole() {
    this.showLoadingTable = true;
    const dataRes = await RoleServices.get();
    if (dataRes && dataRes.items && dataRes.items.length) {
      const items = dataRes.items;
      this.dataTable = items;
      for (let index = 0; index < this.dataTable.length; index++) {
        this.dataTable[index].index = index + 1;
      }
    }

    // Tắt loading
    this.showLoadingTable = false;
  }

  /**
   * Mô tả : Sửa thông tin role
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:52 19/08/2025
   */
  editRoleRow(value: IRole) {
    this.role = value;
    this.editMode = Enum.EditMode.edit;
    this.isShowAddRole = true;
  }

  /**
   * Mô tả : Bật form hiển thị quyền
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:51 18/08/2025
   */
  addRole() {
    this.editMode = Enum.EditMode.add;
    this.isShowAddRole = true;
  }
}
