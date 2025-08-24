<template>
  <q-page padding>
    <role-content></role-content>
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import RoleContent from 'components/teacher/RoleContent/RoleContent.vue';

@Component({
  components: {
    RoleContent
  }
})
export default class RolePage extends Vue {
}
</script>
