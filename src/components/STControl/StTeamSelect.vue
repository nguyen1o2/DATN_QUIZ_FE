<template>
  <q-select
    transition-show="jump-up"
    transition-hide="jump-up"
    filled
    dense
    v-bind="$attrs"
    v-on="$listeners"
  >
    <template v-for="(_, slot) of $scopedSlots" v-slot:[slot]="scope"
      ><slot :name="slot" v-bind="scope" /></template
  ></q-select>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
@Component
export default class StTeamSelect extends Vue {
  private inheritAttrs = false;
}
</script>
