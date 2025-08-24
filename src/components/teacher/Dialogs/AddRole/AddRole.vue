<style lang="scss" src="./AddRole.scss"></style>
<template>
  <div>
    <base-dialog-form
      @input="changeStatusDialog"
      @hide="hide"
      :title="title"
      :value="show"
    >
      <template v-slot:form-dialog>
        <q-form @submit="addRoleFunc" class="q-gutter-md">
          <div class="add-dialog">
            <br />
            <label class="iblock bold fs-14"
              >Tên quyền (<span class="require">*</span>)</label
            >
            <st-team-input
              @blur="checkNameRole"
              autofocus
              filled
              placeholder="Nhập tên quyền"
              v-model="nameRole"
              lazy-rules
              :rules="[
                (val) =>
                  (val && val.length > 0) || 'Tên quyền không được để trống',
              ]"
            />
            <div class="box-role">
              <div class="box-title">
                <label class="iblock bold fs-14"
                  >Danh sách chức năng (<span class="require">*</span>)</label
                >
              </div>
              <div class="box-content-role">
                <div
                  class="row-role"
                  :key="feature._id"
                  v-for="feature in features"
                >
                  <st-team-checkbox
                    :val="feature._id"
                    v-model="listSelectedRole"
                    :label="feature.label"
                  />
                  <div
                    class="child-role"
                    v-if="
                      feature.childs &&
                      feature.childs.length &&
                      listSelectedRole.includes(feature._id)
                    "
                  >
                    <div
                      :key="childfeature._id"
                      v-for="childfeature in feature.childs"
                    >
                      <st-team-checkbox
                        :val="childfeature._id"
                        v-model="listSelectedRole"
                        :label="childfeature.label"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <hr />
            <div class="tool-add row justify-end" v-if="isAddMode">
              <st-team-button
                label="Thêm mới"
                name="one"
                type="submit"
                color="secondary"
              />
              <st-team-button
                label="Thêm mới và tiếp tục"
                name="multiple"
                type="submit"
                color="secondary"
                class="q-ml-sm"
              />
            </div>

            <div class="tool-add row justify-end" v-if="isDeleteMode">
              <q-btn
                label="Lưu chỉnh sửa"
                name="update"
                type="submit"
                color="secondary"
                class="q-ml-sm"
              />
              <q-btn
                label="Đóng"
                @click="changeStatusDialog"
                outline
                color="red"
                class="q-ml-sm"
              />
            </div>
          </div>
        </q-form>
      </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./AddRole.ts">
</script>
