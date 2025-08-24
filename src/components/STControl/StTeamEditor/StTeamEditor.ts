/* eslint-disable */
import { Vue, Component, Prop, Model } from "vue-property-decorator";
type ContentType = {
  content?: any;
  text: string;
};
declare var Quill: any;
@Component
export default class StTeamInput extends Vue {
  @Prop({ type: String, default: "Nhập nội dung" }) placeholder!: string;
  @Prop({ type: String, default: "editor" }) code!: string;
  @Model("input", { type: Object as () => ContentType, default: "" })
  contentEditor!: ContentType;
  created() {
    const me = this;
    setTimeout(() => {
      // eslint-disable-next-line
      const toolbarOptions = [
        [{ font: [] }],
        [{ size: ["small", false, "large", "huge"] }], // custom dropdown
        ["bold", "italic", "underline", "strike"], // toggled buttons
        ["blockquote", "code-block"],

        [{ header: 1 }, { header: 2 }], // custom button values
        [{ list: "ordered" }, { list: "bullet" }],

        [{ indent: "-1" }, { indent: "+1" }], // outdent/indent
        [{ direction: "rtl" }], // text direction

        [{ color: [] }, { background: [] }], // dropdown with defaults from theme

        [{ align: [] }],
        ["image", "video"],
        ["formula", { script: "sub" }, { script: "super" }], // superscript/subscript
        ["clean"] // remove formatting button
      ];
      var quill = new Quill(`#${me.code}`, {
        placeholder: me.placeholder,
        modules: {
          toolbar: toolbarOptions
        },
        theme: "snow"
      });
      if (this.contentEditor && this.contentEditor.text) {
        quill.clipboard.dangerouslyPasteHTML(0, this.contentEditor.text);
      }
      quill.on("text-change", function () {
        const content = {
          text: "",
          content: null
        };
        content.text = quill.root.innerHTML;
        content.content = quill.getContents();
        me.$emit("input", content);
      });
    }, 0);
  }
}
