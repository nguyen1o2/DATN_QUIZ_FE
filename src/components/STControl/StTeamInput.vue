<template>
  <q-input dense filled @focus="onFocusInput" v-bind="$attrs" v-on="$listeners" >
      <template v-for="(_, slot) of $scopedSlots" v-slot:[slot]="scope"><slot :name="slot" v-bind="scope"/></template>
  </q-input>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
@Component
export default class StTeamInput extends Vue {
    private inheritAttrs = false;

    /**
    * Mô tả :Xử lý chọn khi focus vào ô input
    * @param $event
    * Created by: Nguyễn Văn Nguyên - 2020605636
    * Created date: 17:35 11/07/2025
    */
    onFocusInput($event: FocusEvent) {
      if ($event) {
        const target = $event.target as HTMLInputElement;
        if (target && typeof target.select === 'function') {
          target.select();
        }
      }
    }
}
</script>
