<style lang="scss" src="./MainLayout.scss"></style>
<template>
  <q-layout view="lHh lpR lFf">

    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn dense flat round icon="menu" @click="left = !left" />

        <q-toolbar-title>
          Phần mềm thi trắc nghiệm Online
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

  <q-drawer class="sidebar-left" show-if-above v-model="left" side="left" elevated>
    <div class="sider-bar-header">

    </div>
    <q-list bordered>
      <q-item clickable v-ripple :class="$route.name == 'admin' ? 'active' : ''"  @click="gotoManage('admin')">
        <q-item-section avatar>
          <q-icon color="primary" name="home" :size="iconSize" />
        </q-item-section>

        <q-item-section>Trang chủ</q-item-section>
      </q-item>

      <!-- <q-item clickable v-ripple>
        <q-item-section avatar>
          <q-icon color="primary" name="pie_chart" :size="iconSize" />
        </q-item-section>

        <q-item-section>Báo cáo</q-item-section>
      </q-item> -->

       <q-separator />

      <q-item clickable v-ripple :class="$route.name == 'admin-department' ? 'active' : ''"  @click="goToLink('admin-department')">
        <q-item-section avatar>
          <q-icon color="primary" name="location_city" :size="iconSize" />
        </q-item-section>

        <q-item-section>Quản lý bộ môn</q-item-section>
      </q-item>

      <q-item clickable v-ripple :class="$route.name == 'admin-subject' ? 'active' : ''" @click="goToLink('admin-subject')">
        <q-item-section avatar>
         <q-icon color="primary" name="subject" :size="iconSize" />
        </q-item-section>
        <q-item-section>Quản lý môn học</q-item-section>
      </q-item>

      <q-item clickable v-ripple :class="$route.name == 'admin-question' ? 'active' : ''" @click="goToLink('admin-question')">
        <q-item-section avatar>
          <q-icon color="primary" name="live_help" :size="iconSize" />
        </q-item-section>
        <q-item-section>Quản lý câu hỏi</q-item-section>
      </q-item>

      <q-item clickable v-ripple :class="$route.name == 'admin-structure' ? 'active' : ''" @click="goToLink('admin-structure')">
        <q-item-section avatar>
          <q-icon color="primary" name="account_tree" :size="iconSize" />
        </q-item-section>
        <q-item-section>Quản lý cấu trúc đề thi</q-item-section>
      </q-item>

      <q-item clickable v-ripple :class="$route.name == 'admin-exam' ? 'active' : ''" @click="goToLink('admin-exam')">
        <q-item-section avatar>
          <q-icon color="primary" name="quiz" :size="iconSize" />
        </q-item-section>
        <q-item-section>Quản lý đề thi</q-item-section>
      </q-item>

      <q-item clickable v-ripple :class="$route.name == 'admin-session' ? 'active' : ''" @click="goToLink('admin-session')">
        <q-item-section avatar>
          <q-icon color="primary" name="play_lesson" :size="iconSize" />
        </q-item-section>
        <q-item-section>Quản lý ca thi</q-item-section>
      </q-item>

      <q-separator />

      <q-item clickable v-ripple :class="$route.name == 'admin-role' ? 'active' : ''" @click="goToLink('admin-role')">
        <q-item-section avatar>
          <q-icon color="primary" name="gavel" :size="iconSize" />
        </q-item-section>
        <q-item-section>Quản lý quyền</q-item-section>
      </q-item>

      <q-item clickable v-ripple :class="$route.name == 'admin-student' ? 'active' : ''" @click="goToLink('admin-student')">
        <q-item-section avatar>
          <q-icon color="primary" name="person" :size="iconSize" />
        </q-item-section>
        <q-item-section>Quản lý sinh viên</q-item-section>
      </q-item>

      <q-item clickable v-ripple :class="$route.name == 'admin-account' ? 'active' : ''" @click="goToLink('admin-account')">
        <q-item-section avatar>
          <q-icon color="primary" name="group" :size="iconSize" />
        </q-item-section>
        <q-item-section>Quản lý tài khoản</q-item-section>
      </q-item>

      <q-separator />

      <!-- <q-item clickable v-ripple>
        <q-item-section avatar>
            <q-icon color="primary" name="settings_suggest" :size="iconSize" />
        </q-item-section>
        <q-item-section>Cấu hình hệ thống</q-item-section>
      </q-item> -->
      <q-item clickable v-ripple @click="logout">
        <q-item-section avatar>
            <q-icon color="primary" name="logout" :size="iconSize" />
        </q-item-section>
        <q-item-section>Đăng xuất</q-item-section>
      </q-item>

    </q-list>
  </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

  <q-footer elevated class="bg-grey-8 text-white" style="justify-content: center;">
      <q-toolbar style="justify-content: center;">
          <div class="text-right">Nguyễn Văn Nguyên - 2020605636 - HAUI</div>
      </q-toolbar>
    </q-footer>
  </q-layout>
</template>

<script lang="ts" src="./MainLayout.ts"></script>
