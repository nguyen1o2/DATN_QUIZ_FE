/* eslint-disable no-useless-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
// import CommonFunction from "src/common/functions/CommonFunction";
import StTeamEditor from "src/components/STControl/StTeamEditor/StTeamEditor.vue";
import { Component, Model, Vue, Prop } from "vue-property-decorator";
import CustomMixins from "src/common/mixins/CustomMixins.vue";
import IExamResponse from "src/model/dictionary/ExamResponse";
import ISubject from "src/model/Subject";

@Component({
  components: {
    StTeamEditor
  },
  mixins: [CustomMixins]
})
export default class ViewExamDialog extends Vue {
  @Model("input", { type: Boolean, default: false }) show!: boolean;
  @Prop({ type: Object as () => IExamResponse, default: {} })
  exam!: IExamResponse;

  private title = "Nội dung đề thi";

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
}
