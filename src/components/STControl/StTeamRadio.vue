<template>
  <q-radio v-bind="$attrs" v-on="$listeners" color="teal">
    <template v-for="(_, slot) of $scopedSlots" v-slot:[slot]="scope"
      ><slot :name="slot" v-bind="scope" /></template
  ></q-radio>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
@Component
export default class StTeamRadio extends Vue {
  private inheritAttrs = false;
}
</script>
