<style lang="scss" src="src/css/login.scss"></style>
<template>
  <q-page padding>
    <question></question>
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import Question from 'components/teacher/Question/Question.vue';
@Component({
  components: {
    Question
  }
})
export default class QuestionPage extends Vue {
}
</script>
