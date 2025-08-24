<template>
  <div class="subject-content">
    <div class="tool-list q-mb-md">
      <q-btn v-show="selectedSubject.length" @click="deleteSubject" color="negative" label="Xóa" />
      <q-btn class="q-ml-md" color="secondary" @click="addSubject" label="Thêm mới" />
    </div>
    <st-team-table :loading="showLoadingTable" :selected.sync="selectedSubject" selection="multiple" row-key="index" :columns="columns" :data="dataTable">
      <template v-slot:no-data>
        <nodata></nodata>
      </template>
      <template v-slot:body-cell-tool="props">
        <td class="tool-table">
          <q-icon @click="editSubjectRow(props.row)" class="button-icon" name="edit" size="sm" color="primary">
            <q-tooltip>
              Sửa
          </q-tooltip>
          </q-icon>
           <q-icon @click="deleteSubjectRow(props.row._id)" class="button-icon" name="delete" size="sm" color="red">
            <q-tooltip>
              Xóa
          </q-tooltip>
          </q-icon>
        </td>
      </template>
    </st-team-table>

    <!-- Dialog thêm bộ môn -->
    <add-subject-dialog @updateData="initSubject" :subject="currentSubject" :editMode="editMode" v-model="isShowAddSubject"></add-subject-dialog>
  </div>
</template>

<script lang="ts" src="./Subject.ts"></script>
