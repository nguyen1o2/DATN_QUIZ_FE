<style lang="scss" src="./Exam.scss"></style>
<template>
  <div class="student-content">
    <div class="tool-list q-mb-md">
      <q-btn v-show="selectedExam.length" @click="deleteMultipleExam" color="negative" label="Xóa" />
      <q-btn @click="addExam" class="q-ml-md" color="secondary" label="Thêm mới" />
    </div>
    <st-team-table :loading="showLoadingTable" :selected.sync="selectedExam" selection="multiple" row-key="code" :columns="columns" :data="dataTable">
      <template v-slot:no-data>
        <nodata></nodata>
      </template>
      <template v-slot:body-cell-code="props">
        <td @click="showViewExam(props.row)">
          <span class="click-able">{{props.row.code}}</span>
        </td>
      </template>
      <template v-slot:body-cell-subject="props">
        <td>
          {{props.row.subject.name}}
        </td>
      </template>
      <template v-slot:body-cell-structure="props">
        <td>
          {{props.row.structure.code}}
        </td>
      </template>
      <template v-slot:body-cell-tool="props">
        <td class="tool-table">
           <q-icon @click="deleteStructureRow(props.row._id)" class="button-icon" name="delete" size="sm" color="red">
            <q-tooltip>
              Xóa
          </q-tooltip>
          </q-icon>
        </td>
      </template>
    </st-team-table>
    <add-exam @updateList="initListExam" :editMode="editMode" v-model="isShowAddExam" v-if="isShowAddExam"></add-exam>
    <view-exam-dialog :exam="exam" v-model="isShowViewExam"></view-exam-dialog>
  </div>
</template>

<script lang="ts" src="./Exam.ts"></script>
