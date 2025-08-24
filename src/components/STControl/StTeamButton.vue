<style lang="scss">
    .st-team-button{
        .q-btn__wrapper{
            padding: 3px 10px;
            .q-btn__content{
                font-size: 14px;
                text-transform: initial;
            }
        }
    }
</style>
<template>
  <q-btn class="st-team-button" dense v-bind="$attrs" v-on="$listeners" >
      <template v-for="(_, slot) of $scopedSlots" v-slot:[slot]="scope"><slot :name="slot" v-bind="scope"/></template>
  </q-btn>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
@Component
export default class StTeamButton extends Vue {
    private inheritAttrs = false;
}
</script>
