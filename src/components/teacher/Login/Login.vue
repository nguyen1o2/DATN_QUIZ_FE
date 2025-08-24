<style lang="scss" src="./Login.scss"></style>
<template>
  <div class="login-form">
    <q-card class="login-form-card">
      <q-card-section>
        <q-form @submit="login" class="q-gutter-md">
          <q-input autofocus lazy-rules filled placeholder="Email" v-model="email" type="text" suffix="@gmail.com"
          :rules="[ val => val && val.length > 0 || 'Email không được để trống']"
          />
          <q-input lazy-rules filled placeholder="Mật khẩu" v-model="password" type="password"
          :rules="[ val => val && val.length > 0 || 'Mật khẩu không được để trống']"
          />
          <div class="tool-login q-m-auto">
            <q-btn class="w-100" color="secondary" type="submit" label="Đăng nhập" /><br /><br />
            <q-btn label="Quên mật khẩu" color="primary" flat class="w-100" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </div>
</template>

<script lang="ts" src="./Login.ts"></script>
