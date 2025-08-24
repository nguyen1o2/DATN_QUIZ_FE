<template>
  <q-page padding>
    <department></department>
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import Department from 'src/components/teacher/Department/Department.vue';

@Component({
  components: {
    Department
  }
})
export default class DepartmentPage extends Vue {
}
</script>
