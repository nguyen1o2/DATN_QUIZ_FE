<style lang="scss" src="./RoleContent.scss"></style>
<template>
  <div class="role-content">
    <div class="tool-list q-mb-md">
      <q-btn v-show="selectedRole.length" color="negative" label="Xóa" />
      <q-btn class="q-ml-md" @click="addRole" color="secondary" label="Thêm mới" />
    </div>
    <st-team-table :loading="showLoadingTable" :selected.sync="selectedRole" selection="multiple" row-key="index" :columns="columns" :data="dataTable">
      <template v-slot:no-data>
        <nodata></nodata>
      </template>
     <template v-slot:body-cell-createrName="props">
        <td class="text-center">
          {{props.row.createdU.email}}
        </td>
      </template>
     <template v-slot:body-cell-createdD="props">
        <td class="text-center">
          {{props.row.createdD | date}}
        </td>
      </template>

      <template v-slot:body-cell-updateName="props">
        <td class="text-center">
          <span v-if="props.row.updatedU && props.row.updatedU.email">{{props.row.updatedU.email}}</span>
        </td>
      </template>
     <template v-slot:body-cell-updateDate="props">
        <td class="text-center">
          <span v-if="props.row.updatedD">{{props.row.updatedD | date}}</span>
        </td>
      </template>
      <template v-slot:body-cell-tool="props">
        <td class="tool-table">
          <q-icon @click="editRoleRow(props.row)" class="button-icon" name="edit" size="sm" color="primary">
            <q-tooltip>
              Sửa
          </q-tooltip>
          </q-icon>
           <q-icon @click="deleteStudentRow(props.row)" class="button-icon" name="delete" size="sm" color="red">
            <q-tooltip>
              Xóa
          </q-tooltip>
          </q-icon>
        </td>
      </template>
    </st-team-table>
    <add-role-dialog :editMode="editMode" :role="role" @updateList="getDataRole" v-model="isShowAddRole" v-if="isShowAddRole"></add-role-dialog>
  </div>
</template>

<script lang="ts" src="./RoleContent.ts"></script>
