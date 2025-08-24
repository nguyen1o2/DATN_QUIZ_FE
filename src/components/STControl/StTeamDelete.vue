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
        <div class="text-h6">Xóa bản ghi</div>
      </q-card-section>

      <q-card-section class="q-pt-none" v-html="message">
      </q-card-section>
      <q-card-actions
        align="right"
        class="bottom-q-card__actions bg-white text-teal"
      >
        <st-team-button @click="accept" flat color="negative" label="Đồng ý" />
        <st-team-button
          @click="cancelButton"
          flat
          label="Hủy thao tác"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import { Vue, Component, Model, Prop } from "vue-property-decorator";
@Component
export default class StTeamDelete extends Vue {
  @Model("input", { type: Boolean, default: false }) show!: boolean;
  @Prop({ type: String, default: "Xác nhận xóa bản ghi này!" }) message!: string;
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
    this.$emit("delete");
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
