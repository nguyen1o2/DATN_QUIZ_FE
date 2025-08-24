import AddQuestionDialog from "components/teacher/Dialogs/AddQuestion/AddQuestion.vue";
import ApproveQuestionDialog from "components/teacher/Dialogs/ApproveQuestion/ApproveQuestion.vue";
import * as Enum from "src/common/enumeration";
import CustomMixins from "src/common/mixins/CustomMixins.vue";
import IQuestionResponse from "src/model/dictionary/QuestionResponse";
import QuestionService from "src/services/QuestionService";
import { Component, Vue } from "vue-property-decorator";

// import CommonFunction from "src/common/functions/CommonFunction";

@Component({
  components: {
    AddQuestionDialog,
    ApproveQuestionDialog
  },
  mixins: [CustomMixins]
})
export default class Question extends Vue {
  private selectedStudent = [];
  private showLoadingTable = false; // Hiển thị loading table khi đang load dữ liệu
  private isShowAddStudent = false;
  private editMode: Enum.EditMode = Enum.EditMode.add;
  private isShowAddQuestion = false;
  private isShowApproveQuestion = false;
  private columns = [
    {
      name: "index",
      label: "#",
      field: "index",
      sortable: false,
      align: "left"
    },
    {
      name: "text",
      label: "Câu hỏi",
      field: "text",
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
      name: "chapter",
      label: "Chương môn học",
      field: "chapter",
      sortable: false,
      align: "center"
    },
    {
      name: "level",
      label: "Độ khó",
      field: "level",
      sortable: false,
      align: "left"
    },
    {
      name: "approve",
      label: "Tình trạng",
      field: "approve",
      sortable: false,
      align: "center"
    },
    {
      name: "createdBy",
      label: "Người tạo mới",
      field: "createdBy",
      sortable: false,
      align: "center"
    },
    {
      name: "createdDate",
      label: "Ngày tạo mới",
      field: "createdDate",
      sortable: false,
      align: "center"
    },
    {
      name: "updatedBy",
      label: "Người cập nhật",
      field: "updatedBy",
      sortable: false,
      align: "center"
    },
    {
      name: "updatedDate",
      label: "Ngày cập nhật",
      field: "updatedDate",
      sortable: false,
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

  private question: IQuestionResponse | null = null;

  private dataTable: Array<IQuestionResponse & { index: number }> = [];

  async created() {
    await this.initQuestionList();
  }

  /**
   * Mô tả : Lấy danh sách bộ câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:41 11/07/2025
   */
  async initQuestionList() {
    const data = await QuestionService.getListQuestion();
    if (data && data.items && data.items.length) {
      this.dataTable = data.items as Array<
        IQuestionResponse & { index: number }
      >;
      this.dataTable.forEach((item, index) => {
        item.index = index + 1;
      });
    }
  }

  /**
   * Mô tả : Bổ sung thêm câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:14 13/07/2025
   */
  addQuestion() {
    this.editMode = Enum.EditMode.add;
    this.isShowAddQuestion = true;
  }

  /**
   * Mô tả : Chỉnh sửa câu hỏi
   * @param question: Chi tiết câu hỏi cần chỉnh sửa
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:46 19/07/2025
   */
  editQuestionRow(question: IQuestionResponse) {
    this.editMode = Enum.EditMode.edit;
    this.question = question;
    this.isShowAddQuestion = true;
  }

  /**
   * Mô tả : Duyệt câu hỏi
   * @param question: chi tiết câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:37 27/07/2025
   */
  approveQuestionRow(question: IQuestionResponse) {
    this.question = question;
    this.isShowApproveQuestion = true;
  }
}
