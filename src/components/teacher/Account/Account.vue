<style lang="scss" src="./Account.scss"></style>
<template>
   <div class="department-content">
    <div class="tool-list q-mb-md">
      <q-btn v-show="selectedDepartment.length" @click="deleteDepartment" color="negative" label="Xóa" />
      <q-btn class="q-ml-md" color="secondary" @click="addDepartment" label="Thêm mới" />
    </div>
    <st-team-table :fieldSearch="['email','name','departmentN']" :loading="showLoadingTable" row-key="index" :columns="columns" :data="dataTable">
      <template v-slot:no-data>
        <nodata></nodata>
      </template>
      <template v-slot:body-cell-subjects="props">
        <td style="max-width: 200px">
          <span>{{props.row.subjects.length}} môn <q-icon v-if="props && props.row && props.row.subjects && props.row.subjects.length" name="info" color="primary"></q-icon>
            <q-tooltip v-if="props && props.row && props.row.subjects && props.row.subjects.length">
              <div class="list-subject">
                <div :key="subject._id" v-for="subject in props.row.subjects">{{subject.name}}</div>
              </div>
            </q-tooltip>
          </span>
        </td>
      </template>
      <template v-slot:body-cell-roles="props">
        <td style="max-width: 200px">
          <span>{{props.row.roles.length}} quyền <q-icon v-if="props && props.row && props.row.roles && props.row.roles.length" name="info" color="primary"></q-icon>
            <q-tooltip v-if="props && props.row && props.row.roles && props.row.roles.length">
              <div class="list-subject">
                <div :key="subject._id" v-for="subject in props.row.roles">{{subject.name}}</div>
              </div>
            </q-tooltip>
          </span>
        </td>
      </template>
      <template v-slot:body-cell-created="props">
        <td>
          <span v-if="props && props.row && props.row.createdU">{{props.row.createdU.email}}</span>
        </td>
      </template>
      <template v-slot:body-cell-updated="props">
        <td>
          <span v-if="props && props.row && props.row.updatedU">{{props.row.updatedU.email}}</span>
        </td>
      </template>
      <template v-slot:body-cell-tool="props">
        <td class="tool-table">
          <q-btn-dropdown style="width: 150px" clickable split @click="activeAccount(props.row)" :color="props.row.active ? 'negative' : 'secondary'" no-caps :label="props.row.active ? 'Vô hiệu hóa' : 'Kích hoạt'" >
            <q-list separator>
              <q-item clickable v-close-popup color="negative">
                <q-item-section>
                  <q-item-label>Đổi mật khẩu</q-item-label>
                </q-item-section>
              </q-item>
              <q-item clickable v-close-popup @click="editAccountRow(props.row)">
                <q-item-section>
                  <q-item-label >
                    <span>Sửa</span>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>
        </td>
      </template>
    </st-team-table>

    <!-- Dialog thêm bộ môn -->
    <add-account-dialog @updateData="updateData" v-model="isShowAddAccount" v-if="isShowAddAccount" :editMode="editMode" :account="account"></add-account-dialog>
    <!-- <st-team-delete @delete="deleteAccountRow" v-model="showDelete"></st-team-delete> -->
  </div>
</template>

<script lang="ts" src="./Account.ts">

</script>
