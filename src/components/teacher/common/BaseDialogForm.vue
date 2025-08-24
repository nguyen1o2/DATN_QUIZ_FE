<template>
  <q-dialog
      :value="value"
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
      @input="changeStatusDialog"
      @hide="hide"
    >
      <q-card class="bg-white text-black base-card-form" :class="contentClass">
        <q-bar>
          <q-space />
          <q-btn dense flat icon="close" v-close-popup>
            <q-tooltip content-class="bg-white text-primary">Đóng</q-tooltip>
          </q-btn>
        </q-bar>
        <q-card-section>
          <div class="add-popup">
            <h5 class="title-form">{{title}}</h5>
            <hr>
            <slot name="form-dialog"></slot>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
</template>

<script lang="ts">
import { Vue, Component, Prop } from 'vue-property-decorator'
@Component
export default class BaseDialogForm extends Vue {
  @Prop({ type: String, default: "" }) title!: string;
  @Prop({ type: Boolean, default: true }) maximizedToggle!: boolean;
  @Prop({ type: Boolean, default: false }) value!: boolean;
  @Prop({ type: String, default: '' }) contentClass!: string;
  /**
   * Mô tả: Sự kiện subject
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17/04/2025
   */
  onSubmit() {
    this.$emit('submit', true);
  }

  hide() {
    this.$emit("hide", true);
  }

  changeStatusDialog() {
    this.$emit('input', !this.value);
  }
}
</script>
