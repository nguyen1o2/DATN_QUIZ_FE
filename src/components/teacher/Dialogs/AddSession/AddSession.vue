<style lang="scss" src="./AddSession.scss"></style>
<template>
  <div>
    <base-dialog-form
      @input="changeStatusDialog"
      @hide="hide"
      :title="title"
      :value="show"
      v-if="show"
      contentClass="add-session-dialog"
    >
      <template v-slot:form-dialog>
        <q-form @submit="addNewSession" class="q-gutter-md" >
        <div class="add-session-row">
            <div class="more-session">
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Môn học (<span class="require">*</span>)</label>
                    <st-team-select :error="isEmptySubject" @input="initExamSubject" @filter="filterFn" use-input :options="listSubject" option-label="name" v-model="subject">
                      <template v-slot:error>
                        Môn học không được để trống {{subject}}
                      </template>
                    </st-team-select>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Ngày thi (<span class="require">*</span>)</label>
                    <st-team-input :rules="[ val => val && val.length > 0 || 'Ngày thi không được để trống']" dense filled v-model="dateExam">
                      <template v-slot:append>
                        <q-icon name="event" class="cursor-pointer">
                          <q-popup-proxy ref="qDateProxy" transition-show="scale" transition-hide="scale">
                            <q-date v-model="dateExam" mask="DD-MM-YYYY">
                              <div class="row items-center justify-end">
                                <q-btn v-close-popup label="Close" color="primary" flat />
                              </div>
                            </q-date>
                          </q-popup-proxy>
                        </q-icon>
                      </template>
                    </st-team-input>
                </div>
                <div class="one-field-sesion">
                    <label class="mt-5 iblock bold fs-14">Phòng thi (<span class="require">*</span>)</label>
                    <st-team-input :rules="[ val => val && val.length > 0 || 'Phòng không được để trống']" v-model="zoomExam"></st-team-input>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Tổ thi (<span class="require">*</span>)</label>
                    <st-team-input :rules="[ val => val && val.length > 0 || 'Tổ thi không được để trống']" v-model="parentGroupExam"></st-team-input>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Nhóm thi (<span class="require">*</span>)</label>
                    <st-team-input :rules="[ val => val && val.length > 0 || 'Nhóm không được để trống']" v-model="groupExam"></st-team-input>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Học kỳ (<span class="require">*</span>)</label>
                    <st-team-select :options="listSemester" v-model="semester"></st-team-select>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Năm học (<span class="require">*</span>)</label>
                    <st-team-select :rules="[ val => val && val.length > 0 || 'Năm học không được để trống']" :options="listSchoolYear" v-model="currentSchoolYear"></st-team-select>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Đề thi (<span class="require">*</span>)</label>
                    <st-team-select :options="listExam" v-model="exam" option-label="code"></st-team-select>
                </div>
            </div>
            <div class="teacher-session">
                <label  class="mt-5 iblock bold fs-14">Giảng viên coi thi (<span class="require">*</span>)</label>
                <st-team-table :disableSearch="true" hide-bottom selection="multiple" :selected.sync="listTeacherSelection" :data="listTeacher" :columns="teacherColumns">
                  <template v-slot:body-cell-department="props">
                    <q-td>
                      <span v-if="props && props.row && props.row.department && props.row.department.name">{{props.row.department.name}}</span>
                    </q-td>
                  </template>
                </st-team-table>
            </div>
            <div class="list-student">
                <label  class="mt-5 iblock bold fs-14">Danh sách sinh viên (<span class="require">*</span>)</label>
                <div class="box-updaload">
                  <q-uploader
                    style="width: 100%"
                    :factory="uploadFile"
                  >
                  <template v-slot:header="scope">
                    <div class="row no-wrap items-center q-pa-sm q-gutter-xs">
                      <!-- <q-btn v-if="scope.queuedFiles.length > 0" icon="clear_all" @click="scope.removeQueuedFiles" round dense flat >
                        <q-tooltip>Clear All</q-tooltip>
                      </q-btn> -->
                      <q-btn v-if="scope.uploadedFiles.length > 0" icon="done_all" @click="scope.removeUploadedFiles" round dense flat >
                        <q-tooltip>Remove Uploaded Files</q-tooltip>
                      </q-btn>
                      <q-spinner v-if="scope.isUploading" class="q-uploader__spinner" />
                      <div class="col">
                        <div class="q-uploader__title">Nhập khẩu danh sách sinh viên</div>
                        <!-- <div class="q-uploader__subtitle">{{ scope.uploadSizeLabel }} / {{ scope.uploadProgressLabel }}</div> -->
                      </div>
                      <q-btn v-if="scope.canAddFiles" type="a" icon="add_box" round dense flat>
                        <q-uploader-add-trigger />
                        <q-tooltip>Chọn tệp exel</q-tooltip>
                      </q-btn>
                      <q-btn v-if="scope.canUpload" icon="cloud_upload" @click="scope.upload" round dense flat >
                        <q-tooltip>Tải lên</q-tooltip>
                      </q-btn>

                      <q-btn v-if="scope.isUploading" icon="clear" @click="scope.abort" round dense flat >
                        <q-tooltip>Abort Upload</q-tooltip>
                      </q-btn>
                    </div>
                  </template>
                  <template v-slot:list="scope">
                    <q-list separator>
                      <q-item v-for="file in scope.files" :key="file.name">
                        <q-item-section>
                          <q-item-label class="full-width ellipsis">
                            {{ file.name }}
                          </q-item-label>
                          <q-item-label caption>
                            {{ file.__sizeLabel }}
                          </q-item-label>
                        </q-item-section>

                        <q-item-section
                          v-if="file.__img"
                          thumbnail
                          class="gt-xs"
                        >
                          <img :src="file.__img.src">
                        </q-item-section>

                        <q-item-section top side>
                          <q-btn
                            class="gt-xs"
                            size="12px"
                            flat
                            dense
                            round
                            icon="delete"
                            @click="scope.removeFile(file)"
                          />
                        </q-item-section>
                      </q-item>
                      <q-item text-center :class="scope.canUpload ? 'custom-upload' : ''">
                        <q-item-label  v-if="!scope.canUpload" class="full-width ellipsis center">
                            Kéo thả tệp hoặc nhấn <strong>"Chọn tệp"</strong>. Tệp định dạng <strong>xls</strong>, <strong>xlsx</strong> và kích thước tối đa <strong>2MB</strong>
                        </q-item-label>
                        <st-team-button text-center v-if="scope.canUpload" label="Tải lên" @click="scope.upload" dense outline color="primary">
                          <q-tooltip>Tải lên</q-tooltip>
                        </st-team-button>
                      </q-item>
                    </q-list>
                  </template>
                  </q-uploader>
                </div>
                <st-team-box class="mt-10" type="warning">Hệ thống chỉ chấp nhận tệp theo đúng mẫu của Ban QLDT. Nhấn vào đây để <a href="/file/StudentForm_Student.xlsx" download>tải xuống tệp mẫu</a>.</st-team-box>
                <div class="list-student-import">
                  <st-team-table :disableSearch="true" :rowPerPage="1000" v-show="listStudent.length" :data="listStudent" hide-bottom :columns="studentColumns">
                    <template v-slot:header-cell-tool="props">
                      <q-th :props="props">
                        <st-team-button @click="deleteStudentAll" label="Xóa" outline color="negative">
                           <q-tooltip>
                          Xóa tất cả
                        </q-tooltip>
                        </st-team-button>
                      </q-th>
                    </template>
                    <template v-slot:body-cell-tool="props">
                    <td class="tool-table">
                      <st-team-button @click="deleteStudentRow(props.row.code)" label="Xóa" outline color="negative">
                      </st-team-button>
                    </td>
                  </template>
                  </st-team-table>
                </div>
            </div>

        </div>
        <div class="tool-add row justify-end add-question-tool" style="padding: 0 10px" v-if="editMode === enumMode.EditMode.add">
          <st-team-button
            label="Thêm mới"
            name="one"
            type="submit"
            color="secondary"
            :disabled="!isValidAddAble"
          />
            <!-- @click="addNewSession" -->
          <!-- <st-team-button
            label="Thêm mới và tiếp tục"
            name="multiple"
            type="submit"
            color="secondary"
            class="q-ml-sm"
          /> -->
        </div>
        </q-form>
      </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./AddSession.ts">
</script>
