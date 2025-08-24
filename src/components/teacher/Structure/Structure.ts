import AddStructureDialog from "components/teacher/Dialogs/AddStructure/AddStructure.vue";
import ApproveStructureDialog from "components/teacher/Dialogs/ApproveStructure/ApproveStructure.vue";
import * as Enum from "src/common/enumeration";
import IStructureResponse from "src/model/dictionary/StructureResponse";
import StructureService from "src/services/StructureService";
import { Component, Vue } from "vue-property-decorator";

@Component({
  components: {
    AddStructureDialog,
    ApproveStructureDialog
  }
})
export default class StudentContent extends Vue {
  private selectedStructure = [];
  private showLoadingTable = false; // Hiển thị loading table khi đang load dữ liệu
  private isShowAddStructure = false;
  private isShowApproveStructure = false;
  private editMode: Enum.EditMode = Enum.EditMode.add;
  private structure: IStructureResponse | null = null;
  private columns = [
    // {
    //   name: "index",
    //   label: "#",
    //   field: "code",
    //   sortable: false,
    //   align: "left"
    // },
    {
      name: "code",
      label: "Mã cấu trúc",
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
      name: "approved",
      label: "Tình trạng",
      field: "approved",
      sortable: false,
      align: "left"
    },
    {
      name: "advanceMode",
      label: "Thiết lập",
      field: "advanceMode",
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

  private dataTable: Array<IStructureResponse> = [];

  created() {
    // eslint-disable-next-line
    this.initListStructure();
  }

  /**
   * Mô tả : Khởi tạo danh sách cấu trúc đề thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:05 29/07/2025
   */
  async initListStructure() {
    const data = await StructureService.get();
    if (data && data.items && data.items.length) {
      this.dataTable = data.items;
    }
  }

  /**
   * Mô tả : Hiển thị dữ liệu binding cấu trúc câu hỏi
   * @param structure: Cấu trúc câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:19 29/07/2025
   */
  bindTooltipStructure(structure: IStructureResponse) {
    let html = "";

    if (structure.advanceMode) {
      let arrayChapper: string[] = [];
      Object.entries(structure.settings).forEach(setting => {
        arrayChapper.push(setting[0].slice(0, setting[0].indexOf("_")));
      });
      arrayChapper = Array.from(new Set(arrayChapper));
      if (
        arrayChapper &&
        arrayChapper.length &&
        structure &&
        structure.subject &&
        structure.subject.chapters &&
        structure.subject.chapters.length
      ) {
        for (let index = 0; index < arrayChapper.length; index++) {
          const idChapper = arrayChapper[index];
          const subject = structure.subject.chapters.find(
            item => item._id === idChapper
          );
          if (subject && subject.name) {
            html += `<div class="one-chapper-struture">Chương ${index + 1}: ${
              subject.name
            }`;
          }
          Object.entries(structure.settings).forEach(item => {
            if (item[0] && item[1] && item[0] === `${idChapper}_1`) {
              html += `<div>Dễ: ${item[1].quantity} câu (${item[1].scores} điểm)</div>`;
            }
            if (item[0] && item[1] && item[0] === `${idChapper}_2`) {
              html += `<div>Trung bình: ${item[1].quantity} câu (${item[1].scores} điểm)</div>`;
            }
            if (item[0] && item[1] && item[0] === `${idChapper}_3`) {
              html += `<div>Khó: ${item[1].quantity} câu (${item[1].scores} điểm)</div>`;
            }
          });
          html += "</div>";
        }
      }
    } else {
      if (structure.settings["1"]) {
        html += `<div>Dễ: {0} câu ({1} điểm)</div>`;
        html = html.formatText(
          structure.settings["1"].quantity,
          structure.settings["1"].scores
        );
      }

      if (structure.settings["2"]) {
        html += `<div>Trung bình: {0} câu ({1} điểm)</div>`;
        html = html.formatText(
          structure.settings["2"].quantity,
          structure.settings["2"].scores
        );
      }

      if (structure.settings["3"]) {
        html += `<div>Khó: {0} câu ({1} điểm)</div>`;
        html = html.formatText(
          structure.settings["3"].quantity,
          structure.settings["3"].scores
        );
      }
    }
    return html;
  }

  /**
   * Mô tả : Duyệt cấu trúc đề thi
   * @param structure cấu trúc đề thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:37 29/07/2025
   */
  approveStructureRow(structure: IStructureResponse) {
    this.structure = structure;
    this.isShowApproveStructure = true;
  }

  /**
   * Mô tả : Cập nhật cấu trúc thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:38 29/07/2025
   */
  editStructureRow(structure: IStructureResponse) {
    this.structure = structure;
  }

  /**
   * Mô tả : Xóa cấu trúc thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:38 29/07/2025
   */
  deleteStructureRow(structure: IStructureResponse) {
    this.structure = structure;
  }

  /**
   * Mô tả : Xóa cấu trúc thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:38 29/07/2025
   */
  deleteMultipleStructure(structure: IStructureResponse) {
    this.structure = structure;
  }

  /**
   * Mô tả : Thêm mới cấu trúc đề thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:26 29/07/2025
   */
  addStructure() {
    this.isShowAddStructure = true;
  }
}
