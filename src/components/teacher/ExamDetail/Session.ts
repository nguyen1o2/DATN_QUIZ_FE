import AddSessionDialog from "components/teacher/Dialogs/AddSession/AddSession.vue";
import SessionManageDialog from "components/teacher/Dialogs/SessionManage/SessionManage.vue";
import * as Enum from "src/common/enumeration";
import CustomMixins from "src/common/mixins/CustomMixins.vue";
import IQuestionResponse from "src/model/dictionary/QuestionResponse";
import ISessionResponse from "src/model/dictionary/SessionResponse";
import SessionService from "src/services/SessionService";
import { Component, Vue } from "vue-property-decorator";

// import CommonFunction from "src/common/functions/CommonFunction";

@Component({
  components: {
    AddSessionDialog,
    SessionManageDialog
  },
  mixins: [CustomMixins]
})
export default class Question extends Vue {
  private selectedStudent = [];
  private showLoadingTable = false; // Hiển thị loading table khi đang load dữ liệu
  private isShowAddStudent = false;
  private editMode: Enum.EditMode = Enum.EditMode.add;
  private isShowAddQuestion = false;
  private isShowSessionManage = false;
  private session: ISessionResponse | null = null;
  private columns = [
    {
      name: "codeSession",
      label: "Mã ca thi",
      field: "codeSession",
      sortable: false,
      align: "left"
    },
    {
      name: "state",
      label: "Trạng thái",
      field: "state",
      sortable: false,
      align: "left"
    },
    {
      name: "subject",
      label: "Môn học",
      field: "subject",
      sortable: false,
      align: "center"
    },
    {
      name: "examD",
      label: "Ngày thi",
      field: "examD",
      sortable: false,
      align: "left"
    },
    {
      name: "examRoom",
      label: "Phòng thi",
      field: "examRoom",
      sortable: false,
      align: "center"
    },
    {
      name: "group",
      label: "Tổ thi",
      field: "group",
      sortable: false,
      align: "center"
    },
    {
      name: "group2",
      label: "Nhóm thi",
      field: "group2",
      sortable: false,
      align: "center"
    },
    {
      name: "semester",
      label: "Kỳ thi",
      field: "semester",
      sortable: false,
      align: "center"
    },
    {
      name: "schoolYear",
      label: "Năm học",
      field: "schoolYear",
      sortable: false,
      align: "center"
    },
    {
      name: "exam",
      label: "Đề thi",
      field: "exam",
      sortable: false,
      align: "center"
    },
    {
      name: "teacher",
      label: "Giảng viên trông thi",
      field: "teacher",
      sortable: false,
      align: "center"
    },
    // {
    //   name: "updatedDate",
    //   label: "Tạo mới",
    //   field: "updatedDate",
    //   sortable: false,
    //   align: "center"
    // },
    {
      name: "tool",
      label: "Công cụ",
      field: "tool",
      sortable: false,
      align: "center"
    }
  ];

  private question: IQuestionResponse | null = null;

  private dataTable: Array<ISessionResponse> = [];

  async created() {
    await this.initSessionList();
  }

  /**
   * Mô tả : Lấy mã ca thi
   * @param session : Chi tiết ca thi
   * @return Mã ca thi đã được rút gọn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:45 31/07/2025
   */
  getcodeSession(session: ISessionResponse) {
    return session._id.substr(session._id.length - 6).toUpperCase();
  }

  /**
   * Mô tả : Lấy danh sách bộ câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:41 11/07/2025
   */
  async initSessionList() {
    const data = await SessionService.get();
    if (data && data.items && data.items.length) {
      this.dataTable = data.items;
      this.dataTable.forEach(item => {
        item.codeSession = item._id.substr(item._id.length - 6).toUpperCase();
      })
    }
  }

  /**
   * Mô tả : Bổ sung thêm ca thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:14 13/07/2025
   */
  addSession() {
    this.editMode = Enum.EditMode.add;
    this.isShowAddQuestion = true;
  }

  /**
   * Mô tả : Hiển thị giao diện điều hành
   * @param session: Chi tiết ca thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:35 03/08/2025
   */
  showSessionManage(session: ISessionResponse) {
    this.session = session;
    this.isShowSessionManage = true;
  }
}
