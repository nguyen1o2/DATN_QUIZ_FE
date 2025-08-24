<style lang="scss" src="./AddDepartment.scss"></style>
<template>
  <div>
    <base-dialog-form @input="changeStatusDialog" @hide="hide" :title="title" :value="show">
    <template v-slot:form-dialog>
      <q-form @submit="addDepartment" class="q-gutter-md" >
        <br>
      <label  class="mt-5 iblock bold fs-14">Tên bộ môn (<span class="require">*</span>)</label>
      <st-team-input autofocus filled v-model="nameDepartment" lazy-rules :rules="[ val => val && val.length > 0 || 'Tên bộ môn không được để trống']" />
        <div>
          <hr>
          <div class="tool-add row justify-end" v-if="isAddMode">
            <q-btn label="Thêm mới" name="one" type="submit" color="secondary"/>
            <q-btn label="Thêm mới và tiếp tục" name="multiple" type="submit" color="secondary" class="q-ml-sm" />
          </div>

          <div class="tool-add row justify-end" v-if="isDeleteMode">
            <q-btn label="Lưu chỉnh sửa" name="update" type="submit" color="secondary" class="q-ml-sm" />
            <q-btn label="Đóng" @click="changeStatusDialog" outline color="red" class="q-ml-sm" />
          </div>
        </div>
      </q-form>
    </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./AddDepartment.ts">

</script>
