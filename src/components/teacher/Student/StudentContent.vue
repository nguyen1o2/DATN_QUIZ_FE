<style lang="scss" src="./StudentContent.scss"></style>
<template>
  <div class="student-content">
    <div class="tool-list q-mb-md">
      <q-btn v-show="selectedStudent.length" @click="deleteMultipleStudent" color="negative" label="Xóa" />
      <q-btn class="q-ml-md" color="secondary" label="Nhập Excel" />
      <q-btn @click="addStudent" class="q-ml-md" color="secondary" label="Thêm mới" />
    </div>
    <st-team-table :loading="showLoadingTable" :selected.sync="selectedStudent" selection="multiple" row-key="code" :columns="columns" :data="dataTable">
      <template v-slot:no-data>
        <nodata></nodata>
      </template>
      <template v-slot:body-cell-tool="props">
        <td class="tool-table">
          <q-icon @click="editStudentRow(props.row)" class="button-icon" name="edit" size="sm" color="primary">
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
    <add-student-dialog :editMode="editMode" :student="student" v-model="isShowAddStudent" v-if="isShowAddStudent"></add-student-dialog>
    <st-team-delete @delete="deleteStudent" :message="messageDelete" v-model="isShowDelete"></st-team-delete>
  </div>
</template>

<script lang="ts" src="./StudentContent.ts"></script>
