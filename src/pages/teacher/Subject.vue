<template>
  <q-page padding>
    <subject />
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import Subject from 'components/teacher/Subject/Subject.vue';

@Component({
  components: {
    Subject
  }
})
export default class SubjectPage extends Vue {
}
</script>
