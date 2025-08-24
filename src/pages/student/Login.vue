<style lang="scss" src="src/css/login.scss"></style>
<template>
  <q-page>
    <div class="login-page">
      <login-form></login-form>
    </div>
  </q-page>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import LoginForm from 'src/components/student/Login/Login.vue';
@Component({
  components: {
    LoginForm
  }
})
export default class LoginPage extends Vue {
}
</script>
