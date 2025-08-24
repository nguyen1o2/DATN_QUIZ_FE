<template>
  <q-page padding>
    <student-content></student-content>
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import StudentContent from 'components/teacher/Student/StudentContent.vue';

@Component({
  components: {
    StudentContent
  }
})
export default class StudentPage extends Vue {
}
</script>
