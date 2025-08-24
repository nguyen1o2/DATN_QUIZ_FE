import AddExam from "components/teacher/Dialogs/AddExam/AddExam.vue";
import ApproveStructureDialog from "components/teacher/Dialogs/ApproveStructure/ApproveStructure.vue";
import ViewExamDialog from "components/teacher/Dialogs/ViewExam/ViewExam.vue";
import * as Enum from "src/common/enumeration";
import IExamResponse from "src/model/dictionary/ExamResponse";
import ExamService from "src/services/ExamService";
import { Component, Vue } from "vue-property-decorator";

@Component({
  components: {
    AddExam,
    ApproveStructureDialog,
    ViewExamDialog
  }
})
export default class ExamContent extends Vue {
  private selectedExam = [];
  private showLoadingTable = false; // Hiển thị loading table khi đang load dữ liệu
  private isShowAddExam = false;
  private isShowViewExam = false;
  private editMode: Enum.EditMode = Enum.EditMode.add;
  private exam: IExamResponse | null = null;
  private columns = [
    {
      name: "code",
      label: "Mã đề thi",
      field: "code",
      sortable: false,
      align: "left"
    },
    {
      name: "subject",
      label: "Môn học",
      field: "subject",
      sortable: false,
      align: "left"
    },
    {
      name: "structure",
      label: "Cấu trúc đề thi",
      field: "structure",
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

  private dataTable: Array<IExamResponse> = [];

  created() {
    // eslint-disable-next-line
    this.initListExam();
  }

  /**
   * Mô tả : Khởi tạo danh sách cấu trúc đề thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:05 29/07/2025
   */
  async initListExam() {
    const data = await ExamService.get();
    if (data && data.items && data.items.length) {
      this.dataTable = data.items;
    }
  }

  /**
   * Mô tả : Cập nhật cấu trúc thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:38 29/07/2025
   */
  editExamRow(structure: IExamResponse) {
    this.exam = structure;
  }

  /**
   * Mô tả : Xóa cấu trúc thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:38 29/07/2025
   */
  deleteExamRow(structure: IExamResponse) {
    this.exam = structure;
  }

  /**
   * Mô tả : Xóa cấu trúc thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:38 29/07/2025
   */
  deleteMultipleExam(structure: IExamResponse) {
    this.exam = structure;
  }

  /**
   * Mô tả : Thêm mới cấu trúc đề thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:26 29/07/2025
   */
  addExam() {
    this.editMode = Enum.EditMode.add;
    this.isShowAddExam = true;
  }

  /**
   * Mô tả : Mở chi tiết đề thi
   * @param exam: Chi tiết đề thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:26 31/07/2025
   */
  showViewExam(exam: IExamResponse) {
    this.exam = exam;
    this.isShowViewExam = true;
  }
}
