<template>
  <q-page padding>
    <exam-content></exam-content>
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import ExamContent from 'components/teacher/Exam/Exam.vue';

@Component({
  components: {
    ExamContent
  }
})
export default class ExamPage extends Vue {
}
</script>
