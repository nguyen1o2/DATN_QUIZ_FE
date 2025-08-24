import { Vue, Component } from "vue-property-decorator";
import SubjectServices from "src/services/SubjectService";
import CommonFunction from "src/common/functions/CommonFunction";
import AddSubjectDialog from "components/teacher/Dialogs/AddSubject/AddSubject.vue";
import * as Enum from "src/common/enumeration";
import ISubject from "src/model/Subject";

@Component({
  components: {
    AddSubjectDialog
  }
})
export default class Subject extends Vue {
  private showLoadingTable = false;
  private selectedSubject = [];
  private currentSubject: ISubject | null = null;
  private dataTable: Array<ISubject> = [];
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
      name: "code",
      label: "Mã môn học",
      field: "code",
      sortable: true,
      align: "left"
    },
    {
      name: "name",
      label: "Tên môn học",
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

  private isShowAddSubject = false;
  private editMode: Enum.EditMode = Enum.EditMode.none;
  created() {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    this.initSubject();
  }

  /**
   * Mô tả: Hàm lấy danh sách môn học
   * @param {type} param1: Mô tả
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17/04/2025
   */
  async initSubject() {
    this.dataTable = [];
    const dataSubjects = await SubjectServices.get();
    if (dataSubjects && dataSubjects.items && dataSubjects.items.length) {
      const itemsData = dataSubjects.items;
      for (let index = 0; index < itemsData.length; index++) {
        const element = itemsData[index];
        const createrName = element.createdU?.email || "";
        const chapters = element.chapters;
        const credits = element.credits;
        const createdD = CommonFunction.formatDate(new Date(element.createdD));
        let updateName = "";
        let updateDate = "";
        if (element.updatedU && element.updatedU?.email) {
          updateName = element.updatedU?.email;
        }
        if (element.updatedD) {
          updateDate = CommonFunction.formatDate(new Date(element.updatedD));
        }

        this.dataTable.push({
          _id: element._id,
          code: element.code,
          index: index + 1,
          name: element.name,
          createrName,
          createdD,
          updateName,
          updateDate,
          chapters,
          credits
        });
      }
    }
  }
  /**
   * Mô tả: Xóa môn học
   * @param {type} param1: Mô tả
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17/04/2025
   */

  deleteSubject() {
    // Do something
  }

  /**
   * Mô tả:Thêm mới môn học
   * @param {type} param1: Mô tả
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17/04/2025
   */
  addSubject() {
    this.editMode = Enum.EditMode.add;
    this.isShowAddSubject = true;
  }

  /**
   * Mô tả:
   * @param {string} id: ID môn học cần phải xóa
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17/04/2025
   */
  editSubjectRow(subject: ISubject) {
    this.editMode = Enum.EditMode.edit;
    this.isShowAddSubject = true;
    this.currentSubject = subject;
  }

  /**
   * Mô tả:
   * @param {type} param1: Mô tả
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17/04/2025
   */
  deleteSubjectRow() {
    // Do something
  }
}
