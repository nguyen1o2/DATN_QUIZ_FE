<template>
  <q-page padding>
    <img style="position: absolute;
    left: 50%;
    top: 30%;
    transform: translateX(-50%) translateY(-50%);
}" :src="logoUrl">
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
@Component
export default class DashBoardPage extends Vue {
  private logoUrl = `logo/top-logo.gif`;
}
</script>
