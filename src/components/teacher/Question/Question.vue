<style lang="scss" src="./Question.scss"></style>
<template>
  <div class="question-content">
    <div class="tool-list q-mb-md">
      <!-- <q-btn v-show="selectedStudent.length" @click="deleteMultipleStudent" color="negative" label="Xóa" /> -->
      <!-- <q-btn class="q-ml-md" color="secondary" label="Nhập Excel" /> -->
      <q-btn
        @click="addQuestion"
        class="q-ml-md"
        color="secondary"
        label="Thêm mới"
      />
    </div>
    <st-team-table
      class="table-sticky"
      :loading="showLoadingTable"
      :selected.sync="selectedStudent"
      selection="multiple"
      row-key="code"
      :columns="columns"
      :data="dataTable"
    >
      <template v-slot:body-cell-text="props">
        <q-td>
          {{props.row.text | text}}
        </q-td>
      </template>
      <template v-slot:body-cell-subject="props">
        <q-td>
          <st-team-chip color="primary" text-color="white">
            {{ props.row.subject.name}}
            <q-tooltip
              anchor="center right"
              self="center left"
              :offset="[10, 10]"
            >
              <strong>Môn học</strong>: {{ props.row.subject.name }}
              <br />
              <strong>Số tín chỉ</strong>: {{ props.row.subject.credits }}
            </q-tooltip>
          </st-team-chip>
        </q-td>
      </template>
      <template v-slot:body-cell-chapter="props">
        <q-td>
          <st-team-chip
            v-if="
              props &&
              props.row.chapter &&
              props.row.chapter.name
            "
            color="primary"
            text-color="white"
          >
            {{  props.row.chapter.name }}
          </st-team-chip>
        </q-td>
      </template>
      <template v-slot:body-cell-level="props">
        <q-td>
          <st-team-chip
            v-if="props && props.row && props.row.level && props.row.level.name"
            square
            :color="props.row.level._id === 1 ? 'positive' : props.row.level._id === 2 ? 'warning' : 'red'"
            text-color="white"
          >
            {{ props.row.level.name }}
          </st-team-chip>
        </q-td>
      </template>
      <template v-slot:body-cell-approve="props">
        <q-td>
          <template>
            <st-team-chip
              square
              :color="props.row.approved ? 'green' : 'red'"
              text-color="white"
            >
              {{ props.row.approved ? "Đã duyệt" : "Chưa duyệt" }}
              <q-tooltip
                v-show="props.row.approved"
                anchor="center right"
                self="center left"
                :offset="[10, 10]"
                v-if="props && props.row && props.row.approvedU && props.row.approvedU.firstN && props.row.approvedU.email && props.row.approvedD"
              >
                <strong>{{props.row.approved ? 'Người duyệt' : 'Người bỏ duyệt'}}</strong>: {{ props.row.approvedU.firstN }} -
                {{ props.row.approvedU.email }}
                <br />
                <strong>{{props.row.approved ? 'Ngày duyệt' : 'Ngày bỏ duyệt'}}</strong>: {{ props.row.approvedD | date }}
              </q-tooltip>
            </st-team-chip>
          </template>
        </q-td>
      </template>
      <template v-slot:body-cell-createdBy="props">
        <q-td class="center">
          <template
            v-if="props.row && props.row.createdU && props.row.createdU.email"
          >
            <span
              >{{ props.row.createdU.email }}
            </span>
          </template>
        </q-td>
      </template>
      <template v-slot:body-cell-createdDate="props">
        <q-td class="center">
          <span>{{ props.row.createdD | date }}</span>
        </q-td>
      </template>
      <template v-slot:body-cell-updatedBy="props">
        <q-td
          class="center"
        >
          <span
          v-if="props.row.updatedU && props.row.updatedU.email"
            >{{ props.row.updatedU.email }}
          </span>
        </q-td>
      </template>
      <template v-slot:body-cell-updatedDate="props">
        <q-td class="center">
          <span v-if="props && props.row && props.row.updatedD">{{ props.row.updatedD | date }}</span>
        </q-td>
      </template>
      <template v-slot:body-cell-tool="props">
        <td class="tool-table">
           <q-icon
            @click="approveQuestionRow(props.row)"
            class="button-icon"
            name="check_circle"
            size="sm"
            color="positive"
            v-show="!props.row.approved"
          >
            <q-tooltip> Duyệt </q-tooltip>
          </q-icon>
          <q-icon
            @click="approveQuestionRow(props.row)"
            class="button-icon"
            name="cancel"
            size="sm"
            color="negative"
            v-show="props.row.approved"
          >
            <q-tooltip> Bỏ duyệt </q-tooltip>
          </q-icon>
          <q-icon
            @click="editQuestionRow(props.row)"
            class="button-icon"
            name="edit"
            size="sm"
            color="primary"
          >
            <q-tooltip> Sửa </q-tooltip>
          </q-icon>
          <q-icon
            @click="deleteStudentRow(props.row._id)"
            class="button-icon"
            name="delete"
            size="sm"
            color="red"
          >
            <q-tooltip> Xóa </q-tooltip>
          </q-icon>
        </td>
      </template>
    </st-team-table>
    <add-question-dialog
      @updateList="initQuestionList"
      :question="question"
      :editMode="editMode"
      v-model="isShowAddQuestion"
      v-if="isShowAddQuestion"
    ></add-question-dialog>
    <approve-question-dialog
      v-model="isShowApproveQuestion"
      :question="question"
      @updateList="initQuestionList"
    ></approve-question-dialog>
  </div>
</template>

<script lang="ts" src="./Question.ts"></script>
