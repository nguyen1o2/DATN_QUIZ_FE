<style lang="scss">
.st-team-box {
  padding: 10px;
  border-radius: 5px;
  border-width: 0 5px;
    border-style: solid;

  &.st-type-infor {
    background-color: #daf8e1;
    border-color: #9cedaf;
  }
  &.st-type-warning {
    background-color: #fcf2d7;
    border-color: #f9e09b;
  }
}
</style>
<template>
  <div class="st-team-box" :class="classBox">
    <slot></slot>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop } from "vue-property-decorator";
@Component
export default class StTeamBox extends Vue {
  @Prop({ type: String, default: "info" }) type!: string;
  private inheritAttrs = false;

  /**
   * Mô tả : Binding dữ liệu class
   * @param
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 14:35 31/07/2025
   */
  get classBox() {
    if (this.type === "info") {
      return "st-type-infor";
    }
    if (this.type === "warning") {
      return "st-type-warning";
    }
    return "st-type-infor";
  }
}
</script>
