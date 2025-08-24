<style lang="scss" src="./AddAccount.scss"></style>
<template>
  <div>
    <base-dialog-form @input="changeStatusDialog" @hide="hide" :title="title" :value="show">
    <template v-slot:form-dialog>
      <q-form autocomplete="off" @submit="addAccount" class="q-gutter-md" >
        <div class="add-dialog">
          <label class="mt-5 iblock bold fs-14">Email (<span class="require">*</span>)</label>
          <st-team-input :error="isErrorEmail" v-model="accountParam.email" @blur="changeAccount" suffix="@gmail.com" class="mt-0" dense autofocus filled  lazy-rules :rules="[ val => val && val.length > 0 || 'Email không được để trống']" >
            <template v-slot:error>
              Email đã được sử dụng
            </template>
          </st-team-input>
          <div class="box-user row wrap justify-between">
              <div class="box-field wp-49">
                  <label  class="mt-5 iblock bold fs-14">Họ đệm (<span class="require">*</span>)</label>
                  <st-team-input v-model="accountParam.firstN" class="mt-0" dense filled  lazy-rules :rules="[ val => val && val.length > 0 || 'Họ đệm không được để trống']" />
              </div>
              <div class="box-field wp-49">
                  <label  class="mt-5 iblock bold fs-14">Tên (<span class="require">*</span>)</label>
                  <st-team-input v-model="accountParam.lastN" class="mt-0" dense filled  lazy-rules :rules="[ val => val && val.length > 0 || 'Tên không được để trống']" />
              </div>
              <template v-if="enumMode.EditMode.add === editMode">
                <div class="box-field wp-49">
                  <label class="mt-5 iblock bold fs-14">Mật khẩu (<span class="require">*</span>)</label>
                  <st-team-input autocomplete="new-password" type="password" v-model="accountParam.password" class="mt-0" dense filled  lazy-rules :rules="[ val => val && val.length > 0 || 'Mật khẩu không được để trống']" />
              </div>
              <div class="box-field wp-49">
                  <label  class="mt-5 iblock bold fs-14">Nhập lại mật khẩu (<span class="require">*</span>)</label>
                  <st-team-input  type="password" :error="isErrorRePassword" @blur="changeRepassword" v-model="accountParam.confirmPassword" class="mt-0" dense filled  lazy-rules :rules="[ val => val && val.length > 0 || 'Nhập lại mật khẩu được để trống']" >
                    <template v-slot:error>
                      Mật khẩu nhập lại không trùng khớp
                    </template>
                  </st-team-input>
              </div>
              </template>
          </div>
          <div class="list-department">
            <label class="mt-5 iblock bold fs-14">Danh sách bộ môn (<span class="require">*</span>)</label>
            <br>
            <div :key="department._id" v-for="department in departments"><st-team-radio :val="department._id" v-model="accountParam.department" :label="department.name"></st-team-radio></div>
          </div>
          <div class="list-roles">
            <label  class="mt-5 iblock bold fs-14">Danh sách quyền (<span class="require">*</span>)</label>
            <br>
            <div :key="role._id" v-for="role in roles"><st-team-checkbox :label="role.name" :val="role._id" v-model="accountParam.roles"></st-team-checkbox></div>
          </div>
          <div class="list-roles">
            <label  class="mt-5 iblock bold fs-14">Danh môn học (<span class="require">*</span>)</label>
            <br>
            <div :key="subject._id" v-for="subject in subjects"><st-team-checkbox :val="subject._id" v-model="accountParam.subjects" :label="subject.name"></st-team-checkbox></div>
          </div>
          <hr>
        </div>
        <div class="tool-add row justify-end add-question-tool" style="padding: 0 10px">
            <st-team-button
              label="Thêm mới"
              name="one"
              type="submit"
              color="secondary"
              :disabled="!isValidToAdd"
              v-if="editMode === enumMode.EditMode.add"
            />
            <st-team-button
              label="Cập nhật"
              name="update"
              type="submit"
              color="secondary"
              :disabled="!isValidToUpdate"
              v-if="editMode === enumMode.EditMode.edit"
            />
              <!-- @click="addNewSession" -->
            <!-- <st-team-button
              label="Thêm mới và tiếp tục"
              name="multiple"
              type="submit"
              color="secondary"
              class="q-ml-sm"
            /> -->
          </div>
      </q-form>
    </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./AddAccount.ts">

</script>
