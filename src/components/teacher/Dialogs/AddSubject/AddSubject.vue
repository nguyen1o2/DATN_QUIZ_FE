<style lang="scss" src="./AddSubject.scss"></style>
<template>
  <div>
    <base-dialog-form @input="changeStatusDialog" @hide="hide" :title="title" :value="show">
    <template v-slot:form-dialog>
      <q-form @submit="addSubject" class="q-gutter-md" >
      <div class="content-form">
      <label  class="mt-5 iblock bold fs-14">Mã môn học (<span class="require">*</span>)</label>
      <q-input class="mt-0" dense autofocus filled v-model="codeSubject"  lazy-rules :rules="[ val => val && val.length > 0 || 'Tên bộ môn không được để trống']" />
      <label class="mt-5 iblock bold fs-14">Tên môn học (<span class="require">*</span>)</label>
      <q-input  class="mt-0" dense filled v-model="nameSubject"  lazy-rules :rules="[ val => val && val.length > 0 || 'Tên bộ môn không được để trống']" />
      <label  class="mt-5 iblock bold fs-14">Số tín chỉ (<span class="require">*</span>)</label>
      <q-select class="mt-0" dense filled :rules="[ val => val && val > 0 || 'Bắt buộc phải chọn số tín chỉ']" v-model="creditSubject"  :options="optionCreditSubject" behavior="menu" />
      <!-- Thêm chương cho môn học -->
      <label  class="mt-5 iblock bold fs-14">Chương môn học (<span class="require">*</span>)</label>
      <div class="tool-subject">
        <div class="add-credit" @click="addCredit">Thêm</div>
        <div class="delete-credit" @click="deleteAllCredit">Xóa tất cả</div>
      </div>
      <div class="row-delete-inline" v-for="(credit, index) in arrCreditSubject" :key="index">
        <q-input autofocus class="has-prefix" dense outlined v-model="credit.name" type="text" :prefix="'Chương ' + Number(index + 1)">  </q-input>
        <div @click="deleteCredit(index)" class="delete-button-suffix">Xóa</div>
      </div>

      </div>
      <div>
        <hr>
        <div class="tool-add row justify-end" v-show="handleFormTool(1)">
          <q-btn label="Thêm mới" name="one" type="submit" color="secondary"/>
          <q-btn label="Thêm mới và tiếp tục" name="multiple" type="submit" color="secondary" class="q-ml-sm" />
        </div>

        <div class="tool-add row justify-end" v-show="handleFormTool(2)">
          <q-btn label="Lưu chỉnh sửa" name="update" type="submit" color="secondary" class="q-ml-sm" />
          <q-btn label="Đóng" @click="changeStatusDialog" outline color="red" class="q-ml-sm" />
        </div>
      </div>
      </q-form>
    </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./AddSubject.ts">

</script>
