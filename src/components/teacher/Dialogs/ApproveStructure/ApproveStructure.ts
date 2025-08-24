/* eslint-disable no-useless-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
// import CommonFunction from "src/common/functions/CommonFunction";
import StTeamEditor from "src/components/STControl/StTeamEditor/StTeamEditor.vue";
import { Component, Model, Vue, Prop } from "vue-property-decorator";
import CustomMixins from "src/common/mixins/CustomMixins.vue";
import IStructureResponse from "src/model/dictionary/StructureResponse";
import ISubject from "src/model/Subject";
import SubjectService from "src/services/SubjectService";
import StructureService from "src/services/StructureService";
import CommonFunction from "src/common/functions/CommonFunction";

@Component({
  components: {
    StTeamEditor
  },
  mixins: [CustomMixins]
})
export default class ApproveStructureDialog extends Vue {
  @Model("input", { type: Boolean, default: false }) show!: boolean;
  @Prop({ type: Object as () => IStructureResponse, default: false })
  structure!: IStructureResponse;

  private title = "Duyệt cấu trúc đề thi";

  private subjects: Array<ISubject> = [];

  /**
   * Mô tả : Thay đổi trạng thái Dialog
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:54 11/07/2025
   */
  changeStatusDialog() {
    this.$emit("input", !this.show);
  }

  hide() {
    // do something
  }

  /**
   * Mô tả : Khởi tạo môn học
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:05 30/07/2025
   */
  async initSubject() {
    const data = await SubjectService.get();
    if (data && data.items && data.items.length) {
      this.subjects = data.items;
    }
  }

  /**
   * Mô tả : Duyệt/bỏ duyệt cấu trúc
   * @param {boolean} approve: duyệt hay không duyệt cấu trúc
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:26 27/07/2025
   */
  async approveQuestion(approve: boolean) {
    const result = await StructureService.approveStructure(
      approve,
      this.structure._id
    );
    if (result && result.message) {
      CommonFunction.showNotify("Duyệt trúc đề thành công", "positive");
      this.$emit("updateList", true);
      this.changeStatusDialog();
    }
  }

  /**
   * Mô tả : Lấy tổng số câu hỏi dễ
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:43 29/07/2025
   */
  get totalScores() {
    let total = 0;
    Object.entries(this.structure.settings).forEach(item => {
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
  get totalQuantity() {
    let total = 0;
    Object.entries(this.structure.settings).forEach(item => {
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
    if (this.totalQuantity === 0) return 0;
    return (this.structure.time / this.totalQuantity).toFixed(2);
  }

  /**
   * Mô tả : Lấy các chương đăng ký môn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:53 30/07/2025
   */
  get chapperStructure(): Array<string> {
    let arrayChapper: string[] = [];
    Object.entries(this.structure.settings).forEach(setting => {
      arrayChapper.push(setting[0].slice(0, setting[0].indexOf("_")));
    });
    arrayChapper = Array.from(new Set(arrayChapper));
    return arrayChapper;
  }

  /**
   * Mô tả : Hiển thị tên chương dựa vào ID
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:10 30/07/2025
   */
  bindNameChapper(idChapper: string) {
    if (
      this.structure &&
      this.structure.subject &&
      this.structure.subject.chapters &&
      this.structure.subject.chapters.length
    ) {
      const index = this.structure.subject.chapters.findIndex(item => {
        return item._id === idChapper;
      });

      return `Chương ${index + 1}: ${
        this.structure.subject.chapters[index].name
      }`;
    }
    return "";
  }
}
