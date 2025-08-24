<script lang="ts">
import { Vue, Component } from "vue-property-decorator";

@Component({
  components: {},
  filters: {
    date: function (strDate: string) {
      const a = new Date(strDate);
      const date = a.getDate() < 10 ? `0${a.getDate()}` : a.getDate();
      const month = a.getMonth() + 1 < 10 ? `0${a.getMonth() + 1}` : a.getMonth() + 1;
      const year = a.getFullYear();
      const hour = a.getHours() < 10 ? `0${a.getHours()}` : a.getHours();
      const minutes =
        a.getMinutes() < 10 ? `0${a.getMinutes()}` : a.getMinutes();
      const second =
        a.getSeconds() < 10 ? `0${a.getSeconds()}` : a.getSeconds();
      return `${date}/${month}/${year} ${hour}:${minutes}:${second}`;
    },
    shortDate: function (strDate: string) {
      const a = new Date(strDate);
      const date = a.getDate();
      const month = a.getMonth() + 1;
      const year = a.getFullYear();
      return `${date}/${month}/${year}`;
    },
    time: function (strDate: string) {
      const a = new Date(strDate);
      const hour = a.getHours() < 10 ? `0${a.getHours()}` : a.getHours();
      const minutes =
        a.getMinutes() < 10 ? `0${a.getMinutes()}` : a.getMinutes();
      const second =
        a.getSeconds() < 10 ? `0${a.getSeconds()}` : a.getSeconds();
      return `${hour}:${minutes}:${second}`;
    },
    text: function (html: string) {
      return html.replace(/<[^>]*>?/gm, "");
    },
  },
})
export default class CustomMixins extends Vue {}
</script>
