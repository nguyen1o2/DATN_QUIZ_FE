<style lang="scss" src="src/css/login.scss"></style>
<template>
  <q-page>
    <div class="doing-page">
      <student-doing></student-doing>
    </div>
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import StudentDoing from 'src/components/student/Doing/Doing.vue';
@Component({
  components: {
    StudentDoing
  }
})
export default class DoingPage extends Vue {
}
</script>
