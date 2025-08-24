/* eslint-disable @typescript-eslint/no-floating-promises */
import DepartmentSerivces from "src/services/DepartmentSerivces";
import { Vue, Component } from "vue-property-decorator";
import CommonFunction from "src/common/functions/CommonFunction";
import AddDepartmentDialog from "src/components/teacher/Dialogs/AddDepartment/AddDepartment.vue";
import * as Enum from "src/common/enumeration";
import IDepartment from "src/model/dictionary/Department";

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
    AddDepartmentDialog
  }
})
export default class ComponentName extends Vue {
  private selectedDepartment: Array<DepartmentTable> = [];
  private showLoadingTable = false;
  private idDelete = "";
  private dataTable: Array<DepartmentTable> = [];
  private editMode: Enum.EditMode = Enum.EditMode.none;
  private deleteMode: Enum.DeleteMode = Enum.DeleteMode.one;
  private messageDelete = "";
  private columns = [
    {
      name: "index",
      label: "#",
      field: "index",
      sortable: true,
      classes: "index-table",
      align: "center"
    },
    {
      name: "name",
      label: "Tên bộ môn",
      field: "name",
      sortable: true,
      align: "left"
    },
    {
      name: "createrName",
      label: "Người tạo mới",
      field: "createrName",
      sortable: true,
      align: "left"
    },
    {
      name: "createrDate",
      label: "Ngày tạo mới",
      field: "createrDate",
      sortable: true,
      align: "center"
    },
    {
      name: "updateName",
      label: "Người cập nhật",
      field: "updateName",
      sortable: true,
      align: "left"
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

  private isShowAddDepartment = false;
  private showDelete = false;
  private currentId = "";
  private currentName = "";

  created() {
    this.initDataDepartment();
  }

  /**
   * Mô tả: Khởi tạo dữ liệu bộ môn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 05/04/2025
   */
  async initDataDepartment() {
    this.dataTable = [];
    const data = await DepartmentSerivces.get();
    let itemsData: Array<IDepartment> = [];
    if (data.items) itemsData = data.items;
    if (itemsData.length) {
      for (let index = 0; index < itemsData.length; index++) {
        const element: IDepartment = itemsData[index];
        const createrName = element.createdU.email;
        const createrDate = CommonFunction.formatDate(
          new Date(element.createdD)
        );
        let updateName = "";
        let updateDate = "";
        if (element.updatedU && element.updatedU.email) {
          updateName = element.updatedU.email;
        }
        if (element.updatedD) {
          updateDate = CommonFunction.formatDate(new Date(element.updatedD));
        }

        this.dataTable.push({
          _id: element._id,
          index: index + 1,
          name: element.name,
          createrName,
          createrDate,
          updateName,
          updateDate
        });
      }
    }
  }

  /**
   * Mô tả: Cập nhật dữ liệu lên table
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 05/04/2025
   */
  updateData(value: boolean) {
    if (value) {
      this.initDataDepartment();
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
    this.isShowAddDepartment = !this.isShowAddDepartment;
  }

  /**
   * Mô tả: Chỉnh sửa bộ môn
   * @param {type} id:ID của bộ môn cần chỉnh sửa
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 09/04/2025
   */
  editDepartmentRow(id: string) {
    this.currentId = id;
    const currentRow = this.dataTable.find(item => item._id === id);
    if (currentRow && currentRow.name) this.currentName = currentRow.name;
    this.editMode = Enum.EditMode.edit;
    this.isShowAddDepartment = !this.isShowAddDepartment;
  }

  /**
   * Mô tả: Xóa một bộ môn theo dòng
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 06/04/2025
   */
  deleteDepartmentRow(department: IDepartment) {
    this.deleteMode = Enum.DeleteMode.one;
    this.messageDelete = `Xác nhận xóa bộ môn <strong>${department.name}</strong>.`;
    this.showDelete = true;
    this.idDelete = department._id;
  }

  /**
   * Mô tả : Xóa bản ghi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:42 15/08/2025
   */
  deleteDepartmentID() {
    if (this.deleteMode === Enum.DeleteMode.one) {
      const ids = [this.idDelete];
      this.deleteByIds(ids);
    } else {
      this.handleDeleteDepartment();
    }
  }

  /**
   * Mô tả: Xóa bộ môn đã chọn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 06/04/2025
   */
  deleteDepartment() {
    this.deleteMode = Enum.DeleteMode.all;
    this.messageDelete = `Xác nhận xóa danh sách bộ môn đã chọn.`;
    this.showDelete = true;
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
      this.showDelete = false;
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
