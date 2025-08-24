/* eslint-disable no-useless-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
// import CommonFunction from "src/common/functions/CommonFunction";
import StTeamEditor from "src/components/STControl/StTeamEditor/StTeamEditor.vue";
import IQuestionResponse from "src/model/dictionary/QuestionResponse";
import { Component, Model, Vue, Prop } from "vue-property-decorator";
import CustomMixins from "src/common/mixins/CustomMixins.vue";
import QuestionService from "src/services/QuestionService";
import CommonFunction from "src/common/functions/CommonFunction";

@Component({
  components: {
    StTeamEditor
  },
  mixins: [CustomMixins]
})
export default class ApproveQuestionDialog extends Vue {
  @Model("input", { type: Boolean, default: false }) show!: boolean;
  @Prop({ type: Object as () => IQuestionResponse, default: false })
  question!: IQuestionResponse;

  private title = "Duyệt câu hỏi";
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
   * Mô tả : Duyệt câu hỏi
   * @param {string} id: id câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:26 27/07/2025
   */
  async approveQuestion(id: string) {
    const data = await QuestionService.approveQuestion(id, true);
    if (data && data.message) {
      CommonFunction.showNotify("Duyệt câu hỏi thành công.", "positive");
      this.$emit("updateList", true);
      this.changeStatusDialog();
    } else {
      CommonFunction.showNotify("Đã có lỗi xảy ra.", "negative");
    }
  }

  /**
   * Mô tả : Bỏ duyệt câu hỏi
   * @param {string} id: id câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:26 27/07/2025
   */
  async unApproveQuestion(id: string) {
    const data = await QuestionService.approveQuestion(id, false);
    if (data && data.message) {
      CommonFunction.showNotify("Bỏ duyệt câu hỏi thành công.", "positive");
      this.$emit("updateList", true);
      this.changeStatusDialog();
    } else {
      CommonFunction.showNotify("Đã có lỗi xảy ra.", "negative");
    }
  }
}
