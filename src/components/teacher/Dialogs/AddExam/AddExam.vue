<style lang="scss" src="./AddExam.scss"></style>
<template>
  <div>
    <base-dialog-form @input="changeStatusDialog" @hide="hide" :title="title" :value="show">
    <template v-slot:form-dialog>
      <q-form @submit="addExam" class="q-gutter-md" >
        <label  class="mt-5 iblock bold fs-14">Môn học (<span class="require">*</span>)</label>
        <st-team-select @input="changeSubject" :options="listSubject" v-model="subject" option-label="name">
        </st-team-select>
        <label  class=" iblock bold fs-14">Cấu trúc đề thi (<span class="require">*</span>)</label>
        <st-team-select :options="listStructure" v-model="structure" option-label="code"></st-team-select>
        <label  class=" iblock bold fs-14">Mã đề thi (<span class="require">*</span>)</label>
        <st-team-input v-model="codeExam" :rules="[ val => val && val.length > 0 || 'Mã đề thi không được để trống']" placeholder="Nhập mã đề thi..." dense filled :error="!isValidExamCode" @blur="validateExamCode">
          <template v-slot:error>
              {{errorStringStudentCode}}
          </template>
        </st-team-input>

        <div class="box-infor">
            Đề thi sẽ được sinh tự động (nếu đủ điều kiện) ngay sau khi giảng viên thêm/sửa.
        </div>
        <div>
            <hr>
            <div class="tool-add row justify-end" v-show="isAddMode">
            <q-btn label="Thêm mới" name="one" type="submit" color="secondary"/>
            <q-btn label="Thêm mới và tiếp tục" name="multiple" type="submit" color="secondary" class="q-ml-sm" />
            </div>

            <!-- <div class="tool-add row justify-end" v-show="isDeleteMode">
            <q-btn label="Lưu chỉnh sửa" name="update" type="submit" color="secondary" class="q-ml-sm" />
            <q-btn label="Đóng" @click="changeStatusDialog" outline color="red" class="q-ml-sm" />
            </div> -->
        </div>
      </q-form>
    </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./AddExam.ts">

</script>
