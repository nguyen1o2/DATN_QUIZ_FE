/* eslint-disable no-useless-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
// import CommonFunction from "src/common/functions/CommonFunction";
import CommonFunction from "src/common/functions/CommonFunction";
import AddingStudentParams from "src/model/dictionary/AddingStudentParams";
import AddingStudentResponse from "src/model/dictionary/AddingStudentResponse";
import StudentResponse from "src/model/services/StudentResponsive";
import StudentService from "src/services/StudentService";
import * as Enum from "src/common/enumeration";
import { Vue, Component, Model, Prop } from "vue-property-decorator";
import ISubject from "src/model/Subject";
import SubjectService from "src/services/SubjectService";
import StructureService from "src/services/StructureService";

@Component
export default class AddStructureDialog extends Vue {
  @Model("input", { type: Boolean, default: false }) show!: boolean;
  @Prop({ type: Number, default: Enum.EditMode.add }) editMode!: Enum.EditMode;
  @Prop({ type: Object, default: null }) student!: StudentResponse;

  private modeAdding = ["addByHand", "addByExcel"];

  private title = "Thêm cấu trúc đề thi";

  // Mã sinh viên
  private codeStudent = "";
  private classStudent = "";
  private firstNameStudent = "";
  private lastNameStudent = "";
  private errorStringStudentCode = "Mã sinh viên đã tồn tại";
  private isValidStudentCode = true;
  private listSubject: Array<ISubject> = [];
  private codeStructure = ""; // Mã cấu trúc
  private timeOfStructure = 45; // Thời gian làm bài
  private currentSubject: ISubject | null = null;

  // Cấu trúc đề dễ
  private structureSimple = {
    1: {
      quantity: 0,
      scores: 0
    },
    2: {
      quantity: 0,
      scores: 0
    },
    3: {
      quantity: 0,
      scores: 0
    }
  };

  private structureAdvanceMode: Record<
    string,
    {
      quantity: number;
      scores: number;
    }
  > = {};

  private tab: string = this.modeAdding[0];

  async created() {
    await this.initSubject();
    this.initAdvanceModeStructe();
  }

  changeSubject() {
    this.initAdvanceModeStructe();
  }

  /**
   * Mô tả : Khởi tạo cấu trúc câu hỏi nâng cao dựa vào chapper
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:04 30/07/2025
   */
  initAdvanceModeStructe() {
    if (
      this.currentSubject &&
      this.currentSubject.chapters &&
      this.currentSubject.chapters.length
    ) {
      this.currentSubject.chapters.forEach(item => {
        this.$set(this.structureAdvanceMode, `${item._id}_1`, {
          quantity: 0,
          scores: 0
        });
        this.$set(this.structureAdvanceMode, `${item._id}_2`, {
          quantity: 0,
          scores: 0
        });
        this.$set(this.structureAdvanceMode, `${item._id}_3`, {
          quantity: 0,
          scores: 0
        });
      });
    }
  }

  /**
   * Mô tả : Lấy tổng số câu hỏi dễ
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:43 29/07/2025
   */
  get totalQuantitySimple() {
    let total = 0;
    Object.entries(this.structureSimple).forEach(item => {
      const t = item[1].quantity ? item[1].quantity : 0;
      total += +t;
    });
    return total;
  }

  /**
   * Mô tả : Lấy thời gian số câu hỏi trên 1 phút
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:47 29/07/2025
   */
  get timePerMinutes() {
    if (this.totalQuantitySimple === 0) return 0;
    return (this.timeOfStructure / this.totalQuantitySimple).toFixed(2);
  }

  /**
   * Mô tả : Lấy tổng số câu hỏi dễ
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:43 29/07/2025
   */
  get totalScoresSimple() {
    let total = 0;
    Object.entries(this.structureSimple).forEach(item => {
      const t = item[1].scores ? item[1].scores : 0;
      total += +t;
    });
    return total;
  }

  /**
   * Mô tả : Lấy tổng số câu hỏi nâng cao
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:43 29/07/2025
   */
  get totalQuantityAdvance() {
    let total = 0;
    Object.entries(this.structureAdvanceMode).forEach(item => {
      const t = item[1].quantity ? item[1].quantity : 0;
      total += +t;
    });
    return total;
  }

  /**
   * Mô tả : Lấy tổng điểm câu hỏi nâng cao
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:43 29/07/2025
   */
  get totalScoresAdvance() {
    let total = 0;
    Object.entries(this.structureAdvanceMode).forEach(item => {
      const t = item[1].scores ? item[1].scores : 0;
      total += +t;
    });
    return total;
  }

  /**
   * Mô tả : Lấy thời gian số câu hỏi trên 1 phút
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:47 29/07/2025
   */
  get timePerMinutesAdvance() {
    if (this.totalQuantityAdvance === 0) return 0;
    return (this.timeOfStructure / this.totalQuantityAdvance).toFixed(2);
  }

  /**
   * Mô tả : Tính tổng số câu hỏi nâng cao của 1 chương
   * @param id: id của chương muốn tính
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:54 30/07/2025
   */
  sumTotalQuantityAdvance(id: string) {
    let total = 0;
    const arrayData = Object.entries(this.structureAdvanceMode).filter(item => {
      return item[0].includes(id);
    });
    total = arrayData.reduce((sum, item) => {
      return (sum += +item[1].quantity);
    }, 0);
    return total;
  }

  /**
   * Mô tả : Tính tổng số câu hỏi nâng cao của 1 chương
   * @param id: id của chương muốn tính
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:54 30/07/2025
   */
  sumTotalScoresAdvance(id: string) {
    let total = 0;
    const arrayData = Object.entries(this.structureAdvanceMode).filter(item => {
      return item[0].includes(id);
    });
    total = arrayData.reduce((sum, item) => {
      return (sum += +item[1].scores);
    }, 0);

    return total;
  }

  /**
   * Mô tả : Khởi tạo môn học
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:36 29/07/2025
   */
  async initSubject() {
    const data = await SubjectService.get();
    if (data && data.items && data.items.length) {
      this.listSubject = data.items;
      this.currentSubject = this.listSubject[0];
    }
  }

  get isAddStudentMode() {
    return this.editMode === Enum.EditMode.add;
  }

  /**
   * Mô tả : Thay đổi trạng thái Dialog
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:54 11/07/2025
   */
  changeStatusDialog() {
    this.$emit("input", !this.show);
  }

  /**
   * Mô tả : Reset dữ liệu
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:26 11/07/2025
   */
  resetData() {
    this.codeStudent = "";
    this.classStudent = "";
    this.firstNameStudent = "";
    this.lastNameStudent = "";
  }

  /**
   * Mô tả : Focus vào input đầu tiên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:29 11/07/2025
   */
  forcusFirstInput() {
    if (this.$refs && this.$refs.studentCode) {
      const inputElement = this.$refs.studentCode as Vue;
      if (inputElement && inputElement.$el) {
        const element = inputElement.$el as HTMLLabelElement;
        if (element && typeof element.focus === "function") element.focus();
      }
    }
  }

  hide() {
    // do something
  }

  /**
   * Mô tả : Thêm caasu trúc đề thi đơn giản
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 15:05 11/07/2025
   */
  addStructureSimple() {
    // eslint-disable-next-line
    this.addStructureCommon(false);
  }

  /**
   * Mô tả : Thêm caasu trúc đề thi nâng cao
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:53 30/07/2025
   */
  addStructureAddvance() {
    // eslint-disable-next-line
    this.addStructureCommon(true);
  }

  /**
   * Mô tả : Thêm cấu trúc đề thi chung
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:54 30/07/2025
   */
  async addStructureCommon(isAdvance: boolean) {
    const setting = isAdvance
      ? this.structureAdvanceMode
      : this.structureSimple;
    if (this.currentSubject) {
      const result = await StructureService.add(
        isAdvance,
        this.codeStructure,
        setting,
        this.currentSubject._id,
        this.timeOfStructure
      );
      if (result && result.message) {
        CommonFunction.showNotify("Thêm cấu trúc đề thành công", "positive");
        this.$emit("updateList", true);
        this.changeStatusDialog();
      } else {
        CommonFunction.showNotify("Đã có lỗi xảy ra", "negative");
      }
    }
  }

  /**
   * Mô tả : Xử ký thêm Sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 15:29 11/07/2025
   */
  async handleAddingStudent(isContinue = false) {
    const params: Array<AddingStudentParams> = [
      {
        code: this.codeStudent,
        classN: this.classStudent,
        firstN: this.firstNameStudent,
        lastN: this.lastNameStudent
      }
    ];
    const result: AddingStudentResponse = await StudentService.add(params);
    // Thêm thành công
    if (result && result.message) {
      CommonFunction.showNotify("Thêm sinh viên thành công", "positive");

      if (!isContinue) {
        this.resetData();
        this.$emit("input", false);
      } else {
        this.resetData();
        this.forcusFirstInput();
      }
    }
  }

  /**
   * Mô tả : Sự kiện thay đổi dữ liệu mã sinh viên
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:57 11/07/2025
   */
  changeDataStudentCode() {
    this.isValidStudentCode = true;
  }
}
