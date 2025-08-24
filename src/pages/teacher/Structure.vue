<template>
  <q-page padding>
    <structure></structure>
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import Structure from 'components/teacher/Structure/Structure.vue';

@Component({
  components: {
    Structure
  }
})
export default class StructurePage extends Vue {
}
</script>
