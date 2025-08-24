<style lang="scss" src="./Structure.scss"></style>
<template>
  <div class="student-content">
    <div class="tool-list q-mb-md">
      <q-btn v-show="selectedStructure.length" @click="deleteMultipleStructure" color="negative" label="Xóa" />
      <q-btn @click="addStructure" class="q-ml-md" color="secondary" label="Thêm mới" />
    </div>
    <st-team-table :loading="showLoadingTable" :selected.sync="selectedStructure" selection="multiple" row-key="code" :columns="columns" :data="dataTable">
      <template v-slot:no-data>
        <nodata></nodata>
      </template>
      <template v-slot:body-cell-approved="props">
        <td>
            <st-team-chip square :color="props.row.approved ? 'positive' : 'red'" text-color="white">
            {{ props.row.approved ? 'Đã duyệt' : 'Chưa duyệt'}}
          </st-team-chip>
        </td>
      </template>
      <template v-slot:body-cell-code="props">
        <td>
            <span>
                 {{props.row.code}}
                <q-tooltip
              anchor="center right"
              self="center left"
              :offset="[10, 10]"
            >
              <strong>Thời gian</strong>: {{ props.row.time }} phút
              <br />
              <strong>Cấu trúc</strong>:
                <div class="list-structure" v-html="bindTooltipStructure(props.row)">
                </div>
            </q-tooltip>
            </span>
        </td>
      </template>
      <template v-slot:body-cell-advanceMode="props">
        <td>
            <st-team-chip square :color="props.row.advanceMode ? 'red' : 'positive'" text-color="white">
            {{ props.row.advanceMode ? 'Nâng cao' : 'Đơn giản'}}
          </st-team-chip>
        </td>
      </template>
      <template v-slot:body-cell-subject="props">
        <td>
            {{props.row.subject.name}}
        </td>
      </template>
      <template v-slot:body-cell-tool="props">
        <td class="tool-table">
           <q-icon
            @click="approveStructureRow(props.row)"
            class="button-icon"
            name="check_circle"
            size="sm"
            color="positive"
            v-show="!props.row.approved"
          >
            <q-tooltip> Duyệt </q-tooltip>
          </q-icon>
          <q-icon
            @click="approveStructureRow(props.row)"
            class="button-icon"
            name="cancel"
            size="sm"
            color="negative"
            v-show="props.row.approved"
          >
            <q-tooltip> Bỏ duyệt </q-tooltip>
          </q-icon>
          <q-icon @click="editStructureRow(props.row)" class="button-icon" name="edit" size="sm" color="primary">
            <q-tooltip>
              Sửa
          </q-tooltip>
          </q-icon>
           <q-icon @click="deleteStructureRow(props.row._id)" class="button-icon" name="delete" size="sm" color="red">
            <q-tooltip>
              Xóa
          </q-tooltip>
          </q-icon>
        </td>
      </template>
    </st-team-table>
    <add-structure-dialog @updateList="initListStructure" :editMode="editMode" v-model="isShowAddStructure" v-if="isShowAddStructure"></add-structure-dialog>
    <approve-structure-dialog @updateList="initListStructure" :structure="structure" v-model="isShowApproveStructure"></approve-structure-dialog>
  </div>
</template>

<script lang="ts" src="./Structure.ts"></script>
