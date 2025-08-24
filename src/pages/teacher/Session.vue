<template>
  <q-page padding>
    <session-content></session-content>
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import SessionContent from 'src/components/teacher/ExamDetail/Session.vue';

@Component({
  components: {
    SessionContent
  }
})
export default class SessionPage extends Vue {
}
</script>
