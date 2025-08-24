import StudentService from "src/services/StudentService";
import { Vue, Component } from "vue-property-decorator";
// import IResponsiveService from "src/model/services/ResponsiveService";
import StudentResponse from "src/model/services/StudentResponsive";
import * as Enum from "src/common/enumeration";

import AddStudentDialog from "components/teacher/Dialogs/AddStudent/AddStudent.vue";
import CommonFunction from "src/common/functions/CommonFunction";
import IStudent from "src/model/dictionary/Student";

@Component({
  components: {
    AddStudentDialog
  }
})
export default class StudentContent extends Vue {
  private selectedStudent = [];
  private showLoadingTable = false; // Hiển thị loading table khi đang load dữ liệu
  private isShowAddStudent = false;
  private isShowDelete = false;
  private messageDelete = "";
  private deleteId = "";
  private editMode: Enum.EditMode = Enum.EditMode.add;
  private student: StudentResponse | null = null;
  private deleteMode: Enum.DeleteMode = Enum.DeleteMode.one;
  private columns = [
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
      align: "center"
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
      label: "Công cụ",
      field: "tool",
      sortable: false,
      align: "center"
    }
  ];

  private dataTable: Array<StudentResponse> = [];

  /**
   * Mô tả: Lifecycle Hook
   * Created by: Nguyễn Văn Nguyên
   * Created date: 07/07/2025
   */
  async created() {
    await this.initListStudent();
  }

  /**
   * Mô tả : Khởi tạo danh sách sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:20 11/07/2025
   */
  async initListStudent(): Promise<void> {
    const dataResponse = await StudentService.get();
    if (dataResponse && dataResponse.items && dataResponse.items.length) {
      this.dataTable = dataResponse.items;
    }
  }

  /**
   * Mô tả : Thêm mới sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:50 11/07/2025
   */
  addStudent() {
    this.editMode = Enum.EditMode.add;
    this.isShowAddStudent = true;
  }

  /**
   * Mô tả :  Sửa thông tin sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:43 11/07/2025
   */
  editStudentRow(student: StudentResponse) {
    this.student = student;
    this.editMode = Enum.EditMode.edit;
    this.deleteMode = Enum.DeleteMode.one;
    this.isShowAddStudent = true;
  }

  /**
   * Mô tả : Xóa thông tin sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:43 11/07/2025
   */
  deleteStudentRow(student: IStudent) {
    if (student && student._id) {
      this.messageDelete = `Xác nhận xóa sinh viên <strong>${student.firstN} ${student.lastN}</strong>`;
      this.deleteId = student._id;
      this.isShowDelete = true;
    }
  }

  /**
   * Mô tả : Xóa dữ liệu sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17:22 15/08/2025
   */
  async deleteStudent() {
    if (this.deleteMode === Enum.DeleteMode.one) {
      const ids = [this.deleteId];
      await this.handleDeleteStudent(ids);
    } else {
      await this.handleDeleteStudent(this.selectedStudent, true);
    }
    this.isShowDelete = false;
  }

  /**
   * Mô tả : Thực hiện thao tác xóa
   * @param ids: danh sách id muốn xóa
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:46 11/07/2025
   */
  async handleDeleteStudent(ids: Array<string>, isMultiple = false) {
    const result: {
      message: string;
    } = await StudentService.deleteStudents(ids);
    if (result && result.message) {
      if (!isMultiple) {
        CommonFunction.showNotify("Xóa sinh viên thành công", "positive");
      } else {
        CommonFunction.showNotify(
          "Xóa sinh viên đã chọn thành công",
          "positive"
        );
      }
      await this.initListStudent();
    } else {
      CommonFunction.showNotify("Đã có lỗi xảy ra", "negative");
    }
  }

  /**
   * Mô tả : Xóa danh sách sinh viên đã chọn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:54 11/07/2025
   */
  deleteMultipleStudent() {
    this.deleteMode = Enum.DeleteMode.all;
    this.messageDelete = `Xác nhận xóa danh sách sinh viên đã chọn`;
    this.isShowDelete = true;
    // this.$q
    //   .dialog({
    //     title: "Xác nhận xóa",
    //     message: "Bạn có chắc chắn xóa dữ liệu đã chọn?",
    //     persistent: true,
    //     ok: {
    //       push: true,
    //       label: "Xóa dữ liệu",
    //       color: "negative"
    //     },
    //     cancel: {
    //       push: true,
    //       label: "Hủy thao tác"
    //     }
    //   })
    //   .onCancel(() => {
    //     // nothing
    //   })
    //   .onOk(async () => {
    //     await this.handleDeleteStudent(this.selectedStudent, true);
    //     this.selectedStudent.length = 0;
    //   });
  }
}
