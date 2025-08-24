<template>
  <q-page padding>
    <account></account>
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import Account from 'src/components/teacher/Account/Account.vue';

@Component({
  components: {
    Account
  }
})
export default class AccountPage extends Vue {
}
</script>
