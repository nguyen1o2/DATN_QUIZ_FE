/* eslint-disable no-useless-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
// import CommonFunction from "src/common/functions/CommonFunction";
import * as Enum from "src/common/enumeration";
import { Vue, Component, Model, Prop } from "vue-property-decorator";
import StTeamEditor from "src/components/STControl/StTeamEditor/StTeamEditor.vue";
import CommonFunction from "src/common/functions/CommonFunction";
import ISubject from "src/model/Subject";
import QuestionService from "src/services/QuestionService";
import SubjectService from "src/services/SubjectService";
import IChaper from "src/model/dictionary/Chaper";
import ILevel from "src/model/dictionary/Level";
import IQuestionParam from "src/model/dictionary/QuestionParams";
import IQuestionResponse from "src/model/dictionary/QuestionResponse";
import IAnswer from "src/model/dictionary/Answer";

@Component({
  components: {
    StTeamEditor
  }
})
export default class AddQuestionDialog extends Vue {
  @Model("input", { type: Boolean, default: false }) show!: boolean;
  @Prop({ type: Number, default: Enum.EditMode.add }) editMode!: Enum.EditMode;
  @Prop({ type: Object })
  question!: IQuestionResponse;

  private title = "Thêm câu hỏi";
  private enumMode = Enum;
  private contentText: {
    content?: any;
    text: string;
  } | null = {
    text: "",
    content: {}
  };

  private answerList: Array<IAnswer> = [
    {
      id: CommonFunction.createUniqueID(),
      content: {
        content: {}
      },
      isRight: false,
      text: ""
    },
    {
      id: CommonFunction.createUniqueID(),
      content: {
        content: {}
      },
      isRight: false,
      text: ""
    }
  ];

  private subject: ISubject | null = null;
  private chapper: IChaper | null = null;
  private levelList: Array<ILevel> = [];
  private level: ILevel | null = null;
  private listSubject: Array<ISubject> = [];

  mounted() {
    // something
  }

  async created() {
    if (this.question && this.editMode === Enum.EditMode.edit) {
      await this.initUpdateQuestion();
    } else {
      // eslint-disable-next-line
      this.initLevel();
      // eslint-disable-next-line
      this.initSubject();
    }
  }

  /**
   * Mô tả : Khởi tạo chế độ cập nhật câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:00 20/07/2025
   */
  async initUpdateQuestion() {
    if (
      this.question &&
      this.question.answers &&
      this.question.answers.length
    ) {
      this.question.answers.forEach(as => {
        as.id = as._id;
        as.content.text = as.text;
      });

      // Câu hỏi
      this.contentText = {
        text: this.question.text
        // content: this.question.text
      };
      await this.initSubject();
      await this.initLevel();
      this.subject = this.question.subject;
      this.chapper = this.question.chapter;
      this.level = this.question.level;
      // Cập nhật nội dung đáp án
      this.answerList = this.question.answers;
    }
  }

  /**
   * Mô tả : Lấy danh sách level cho câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:24 14/07/2025
   */
  async initLevel() {
    this.levelList = await QuestionService.getLevel();
    if (this.levelList && this.levelList.length) {
      this.level = this.levelList[0];
    }
  }

  /**
   * Mô tả : Khởi tạo danh sách môn học
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:38 14/07/2025
   */
  async initSubject() {
    const data = await SubjectService.get();
    if (data && data.items && data.items.length) {
      this.listSubject = data.items;
      this.subject = this.listSubject[0];
      this.chapper = this.subject.chapters[0];
    }
  }

  /**
   * Mô tả : Sự kiện thay đổi môn học
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:47 14/07/2025
   */
  changeSubject() {
    if (this.subject && this.subject.chapters && this.subject.chapters.length) {
      this.chapper = this.subject.chapters[0];
    }
  }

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
   * Mô tả : Thêm mới câu trả lời cho đáp án
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:42 13/07/2025
   */
  addMoreAnswer() {
    this.answerList.push({
      id: CommonFunction.createUniqueID(),
      content: {
        content: {}
      },
      isRight: false,
      text: ""
    });
  }

  /**
   * Mô tả : Xóa câu trả lời
   * @param index : index của câu trả lời
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:00 13/07/2025
   */
  deleteAnswer(id: string) {
    this.answerList = this.answerList.filter(item => item.id !== id);
  }

  /**
   * Mô tả : Check điều kiện xem có disable button đi hay là không?
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:46 14/07/2025
   */
  get isValidToSave() {
    const hasCorrectAnswer =
      this.answerList &&
      this.answerList.length >= 2 &&
      this.answerList.some(item => {
        return item.isRight;
      });
    return (
      this.contentText?.text.length &&
      this.subject &&
      this.level &&
      this.chapper &&
      hasCorrectAnswer
    );
  }

  /**
   * Mô tả : Thêm mới câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:35 15/07/2025
   */
  async addNewQuestion(isContinue: false) {
    // CHuẩn bị param
    this.answerList.forEach(item => {
      if (item.content.text) item.text = item.content.text;
    });
    const param: IQuestionParam = {
      subject: this.subject?._id || "",
      chapter: this.chapper?._id || "",
      level: this.level?._id || 1,
      content: this.contentText?.content,
      text: this.contentText?.text || "",
      answers: this.answerList
    };
    if (this.editMode === Enum.EditMode.add) {
      if (isContinue) {
        const data = await QuestionService.addQuestion(param);
        if (data && data.message) {
          CommonFunction.showNotify("Thêm câu hỏi thành công.", "positive");

          // Reset data
          this.contentText = null;
          this.answerList.forEach(item => {
            item.content = { content: {} };
            item.text = "";
            item.isRight = false;
          })
        } else {
          CommonFunction.showNotify("Đã có lỗi xảy ra.", "negative");
        }
      } else {
        const data = await QuestionService.addQuestion(param);
        if (data && data.message) {
          CommonFunction.showNotify("Thêm câu hỏi thành công.", "positive");
        } else {
          CommonFunction.showNotify("Đã có lỗi xảy ra.", "negative");
        }
        this.$emit("updateList", true);
        this.changeStatusDialog();
      }
    }

    if (this.editMode === Enum.EditMode.edit) {
      param._id = this.question._id;
      const data = await QuestionService.updateQuestion(param);
      if (data && data.message) {
        CommonFunction.showNotify("Cập nhật hỏi thành công.", "positive");
      } else {
        CommonFunction.showNotify("Đã có lỗi xảy ra.", "negative");
      }
      this.$emit("updateList", true);
      this.changeStatusDialog();
    }
  }
}
