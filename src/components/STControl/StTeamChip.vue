<style lang="scss">
    .st-team-chip {
        font-size: 12px;
        padding: 5px 10px;
    }
</style>
<template>
  <q-chip class="st-team-chip" dense v-bind="$attrs" v-on="$listeners" >
    <template v-for="(_, slot) of $scopedSlots" v-slot:[slot]="scope"><slot :name="slot" v-bind="scope"/></template>
  </q-chip>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
@Component
export default class StTeamChip extends Vue {
    private inheritAttrs = false;
}
</script>
