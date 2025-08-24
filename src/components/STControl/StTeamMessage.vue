<style lang="scss">
.bottom-q-card__actions {
  border-top: 1px solid $gray;
}
</style>
<template>
  <q-dialog
    v-model="showDialog"
    transition-show="scale"
    transition-hide="scale"
    @hide ="updateDialog"
  >
    <q-card class="bg-white" style="width: 400px">
      <q-card-section>
        <div class="text-h6">{{title}}</div>
      </q-card-section>

      <q-card-section class="q-pt-none" v-html="message">
      </q-card-section>
      <q-card-actions
        align="right"
        class="bottom-q-card__actions bg-white text-teal"
      >
        <st-team-button v-show="isShowAccept" unelevated @click="accept" color="primary" label="Đồng ý" />
        <st-team-button
        color="negative"
        unelevated
          @click="cancelButton"
          label="Đóng"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import { Vue, Component, Model, Prop } from "vue-property-decorator";
@Component
export default class StTeamMessage extends Vue {
  @Model("input", { type: Boolean, default: false }) show!: boolean;
  @Prop({ type: String, default: "Đây là nội dung" }) message!: string;
  @Prop({ type: String, default: "Thông báo" }) title!: string;
  @Prop({ type: Boolean, default: true }) isShowAccept!: boolean;
  private inheritAttrs = false;

  get showDialog() {
    return this.show;
  }

  set showDialog(value) {
    this.$emit("input", false);
  }

  /**
   * Mô tả : Đồng ý xóa bản ghi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:00 15/08/2025
   */
  accept() {
    this.$emit("accept");
  }

  /**
   * Mô tả : Không xóa bản ghi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:00 15/08/2025
   */
  cancelButton() {
    this.$emit("input", false);
  }

  /**
  * Mô tả : Cập nhật trạng thái dialog
  * Created by: Nguyễn Văn Nguyên - 2020605636
  * Created date: 16:09 15/08/2025
  */
  updateDialog() {
    this.$emit("input", false);
  }
}
</script>
