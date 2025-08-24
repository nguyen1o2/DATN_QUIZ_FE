<style lang="scss" src="./Session.scss"></style>
<template>
  <div class="question-content">
    <div class="tool-list q-mb-md">
      <!-- <q-btn v-show="selectedStudent.length" @click="deleteMultipleStudent" color="negative" label="Xóa" /> -->
      <!-- <q-btn class="q-ml-md" color="secondary" label="Nhập Excel" /> -->
      <q-btn
        @click="addSession"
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
      <!-- <template v-slot:body-cell-codeSession="props">
        <q-td>
          <span>{{getcodeSession(props.row)}}</span>
        </q-td>
      </template> -->
      <template v-slot:body-cell-state="props">
        <q-td>
          <span><st-team-chip square :color="props.row.state._id === 2 ? 'secondary' : props.row.state._id === 3 ? 'accent' : props.row.state._id === 4 ? 'warning' : 'positive'  " text-color="white">{{props.row.state.name}}</st-team-chip></span>
        </q-td>
      </template>
      <template v-slot:body-cell-subject="props">
        <q-td>
          <span><st-team-chip square color="primary" text-color="white">{{props.row.subject.name}}</st-team-chip></span>
        </q-td>
      </template>
      <template v-slot:body-cell-examD="props">
        <q-td>
          <span><st-team-chip square color="primary" text-color="white">{{props.row.examD | shortDate}}</st-team-chip></span>
        </q-td>
      </template>
      <template v-slot:body-cell-exam="props">
        <q-td>
          <span>{{props.row.exam.code}}</span>
        </q-td>
      </template>
      <template v-slot:body-cell-teacher="props">
        <q-td>
          <div :key="teacher._id" v-for="teacher in props.row.teachers">
            <st-team-chip square color="primary" text-color="white">{{teacher.name}}</st-team-chip>
          </div>
        </q-td>
      </template>

      <template v-slot:body-cell-tool="props">
        <td class="tool-table">
          <q-btn-dropdown @click="showSessionManage(props.row)" split color="secondary" no-caps label="Điều hành" >
            <q-list separator>
              <q-item clickable v-close-popup color="negative">
                <q-item-section>
                  <q-item-label >Sửa</q-item-label>
                </q-item-section>
              </q-item>
              <q-item clickable v-close-popup>
                <q-item-section>
                  <q-item-label >
                    <span style="color: red">Xóa</span>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>

        </td>
      </template>
    </st-team-table>
    <add-session-dialog
      @updateList="initSessionList"
      :question="question"
      :editMode="editMode"
      v-model="isShowAddQuestion"
      v-if="isShowAddQuestion"
    ></add-session-dialog>
    <session-manage-dialog
      :session="session"
      :editMode="editMode"
      v-model="isShowSessionManage"
      v-if="isShowSessionManage"
      @updateList="initSessionList"
    ></session-manage-dialog>
  </div>
</template>

<script lang="ts" src="./Session.ts"></script>
