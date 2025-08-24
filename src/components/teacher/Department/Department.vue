<template>
   <div class="department-content">
    <div class="tool-list q-mb-md">
      <q-btn v-show="selectedDepartment.length" @click="deleteDepartment" color="negative" label="Xóa" />
      <q-btn class="q-ml-md" color="secondary" @click="addDepartment" label="Thêm mới" />
    </div>
    <st-team-table :loading="showLoadingTable" :selected.sync="selectedDepartment" selection="multiple" row-key="index" :columns="columns" :data="dataTable">
      <template v-slot:no-data>
        <nodata></nodata>
      </template>
      <template v-slot:body-cell-tool="props">
        <td class="tool-table">
          <q-icon @click="editDepartmentRow(props.row._id)" class="button-icon" name="edit" size="sm" color="primary">
            <q-tooltip>
              Sửa
          </q-tooltip>
          </q-icon>
           <q-icon @click="deleteDepartmentRow(props.row)" class="button-icon" name="delete" size="sm" color="red">
            <q-tooltip>
              Xóa
          </q-tooltip>
          </q-icon>
        </td>
      </template>
    </st-team-table>
    <!-- Dialog thêm bộ môn -->
    <add-department-dialog v-if="isShowAddDepartment" @updateData="updateData" v-model="isShowAddDepartment" :editMode="editMode" :currentName="currentName" :currentId="currentId"></add-department-dialog>
    <st-team-delete :message="messageDelete" @delete="deleteDepartmentID" v-model="showDelete"></st-team-delete>
  </div>
</template>

<script lang="ts" src="./Department.ts">

</script>
