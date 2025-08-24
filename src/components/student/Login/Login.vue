<style lang="scss" src="./Login.scss"></style>
<template>
  <div class="login-form">
    <q-card class="login-form-card">
      <q-card-section>
        <q-form @submit="login" class="q-gutter-md">
          <q-input autofocus lazy-rules filled placeholder="Mã ca thi" v-model="sessionCode" type="text"
          :rules="[ val => val && val.length > 0 || 'Mã ca thi không được để trống']"
          />
          <q-input lazy-rules filled placeholder="Mã sinh viên" v-model="studentCode" type="text"
          :rules="[ val => val && val.length > 0 || 'Mã sinh viên không được để trống']"
          />
          <div class="tool-login q-m-auto">
            <st-team-button class="w-100" color="secondary" type="submit" label="Đăng nhập" /><br /><br />
            <st-team-box class="mt-10">Sinh viên hỏi giảng viên coi thi để biết mã ca thi</st-team-box>
          </div>
        </q-form>
      </q-card-section>
    </q-card>

    <q-dialog v-model="showSuccess" v-if="session" persistent >
      <q-card style="min-width: 600px">
        <q-bar>
          <!-- <q-icon name="network_wifi" /> -->
          <!-- <q-icon name="network_cell" /> -->
          <!-- <q-icon name="battery_full" /> -->

          <div>Xác nhận thông tin - {{new Date() | time}}</div>

          <q-space />

          <q-btn dense flat icon="close" v-close-popup v-show="isShowClose">
            <q-tooltip>Đóng</q-tooltip>
          </q-btn>
        </q-bar>

        <q-card-section>
          <div class="box-confirm">
            <label class="iblock bold fs-16 mb-10">Thông tin sinh viên:</label>
            <div class="row-infor">
              <div class="student-info">
                <div class="mb-10">Họ và tên: {{student.firstN ? student.firstN : ''}} {{student.lastN ? student.lastN : ''}}</div>
                <div class="mb-10">Mã sinh viên: {{student.code}}</div>
              </div>
              <div class="student-info">
                <div class="mb-10">Ngày sinh: {{student.date}}</div>
                <div class="mb-10">Lớp: {{student.classN}}</div>
              </div>
            </div>
            <hr>
            <label class="iblock bold fs-16 mb-10">Thông tin ca thi:</label>
            <div class="row-infor">
              <div class="student-info">
                <div class="mb-10">Môn thi: {{subject.name}}</div>
                <div class="mb-10">Phòng thi: {{session.examRoom}}</div>
                <div class="mb-10">Tổ thi: {{session.group}}</div>
                <div class="mb-10">Nhóm thi: {{session.group}}</div>
              </div>
              <div class="student-info">
                <div class="mb-10">Số câu hỏi: {{session.exam.questions.length}}</div>
                <div class="mb-10">Thời gian làm bài: {{session.exam.structure.time}}</div>
              </div>
            </div>
            <hr>
            <div class="tool-add row justify-end add-question-tool" v-if="isShowClose">
              <st-team-button label="Thông tin không chính xác" class="mr-10" color="negative" @click="existLogin" />
              <st-team-button label="Xác nhận" color="primary" @click="confirmTest" />
            </div>
            <div class="text-center" v-if="!isShowClose">
              <div class="alert-waiting"><q-spinner-hourglass color="primary" size="2em" /> Vui lòng đợi giảng viên coi thi bắt đầu ca thi!</div>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script lang="ts" src="./Login.ts"></script>
