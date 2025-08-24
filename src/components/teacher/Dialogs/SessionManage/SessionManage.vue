<style lang="scss" src="./SessionManage.scss"></style>
<template>
  <div>
    <base-dialog-form
      @input="changeStatusDialog"
      @hide="hide"
      :title="title"
      :value="show"
      v-if="show"
      contentClass="add-session-dialog add-session-dialog-view"
    >
      <template v-slot:form-dialog>
        <div class="add-session-row">
            <div class="more-session more-session-view">
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Mã ca thi: </label><strong><span style="color: red"> {{sessionCode}}</span></strong>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Môn học: </label><span>{{session.subject.name}}</span>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Ngày thi: </label>
                    <span>{{session.examD | shortDate}}</span>
                </div>
                <div class="one-field-sesion">
                    <label class="mt-5 iblock bold fs-14">Phòng thi: </label>
                    <span>{{session.examRoom}}</span>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Tổ thi: </label>
                    <span>{{session.group}}</span>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Tổ thi: </label>
                    <span>{{session.group}}</span>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Học kỳ: </label>
                    <span>{{session.semester}}</span>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Năm học</label>
                    <span>{{session.schoolYear}}</span>
                </div>
                <div class="one-field-sesion">
                    <label  class="mt-5 iblock bold fs-14">Đề thi:</label>
                    <span>{{session.exam.code}}</span>
                </div>
            </div>
            <div class="teacher-session">
                <label  class="mt-5 iblock bold fs-14">Giảng viên coi thi (<span class="require">*</span>)</label>
                <st-team-table disableSearch hide-bottom :data="session.teachers" :columns="teacherColumns">
                  <template v-slot:body-cell-department="props">
                    <q-td>
                      <span v-if="props && props.row && props.row.department && props.row.department.name">{{props.row.department.name}}</span>
                    </q-td>
                  </template>
                </st-team-table>
            </div>
            <!-- Hiển thị các thông tin kết nối mã vân tay -->
            <div class="box-finger" v-show="session.state._id === enumMode.SessionState.prepare">
              <div class="info-finger">
                <div>
                  <label  class="mt-10 mb-10 iblock bold fs-14">Tên thiết bị vân tay: <span style="color: red">Hamster</span></label>
                </div>
                <div>
                  <label  class="mt-10 mb-10 iblock bold fs-14">Serial Number: <span style="color: red">0987689787</span></label>
                </div>
                <div>
                  <label  class="mt-10 mb-10 iblock bold fs-14">Thiết lập: <span style="color: green">Đã kết nối</span></label>
                </div>
              </div>
              <div class="box-sign-in">
                <div class="div"><label  class="mt-10 mb-10 iblock bold fs-14" style="color: green">Sinh viên đã đăng nhập: </label><span> {{studentLogined}} sinh viên</span></div>
                <div class="div"><label  class="mt-10 mb-10 iblock bold fs-14" style="color: red">Sinh viên chưa đăng nhập: </label><span> {{approveStudent - studentLogined}} sinh viên</span></div>
              </div>
            </div>
            <!-- Hiển thị các thông tin kết nối mã vân tay -->
            <!-- Hiển thi trạng thái thời gian thi -->
            <div class="box-finger mb-10" v-show="session.state._id === enumMode.SessionState.doing">
              <div class="info-finger">
                <div>
                  <label  class="mt-10 mb-10 iblock bold fs-14">Thời gian bắt đầu: </label> <span> {{session.startedD | time}}</span>
                </div>
                <div>
                  <label  class="mt-10 mb-10 iblock bold fs-14">Thời gian kết thúc: </label><span> {{endTime | time}}</span>
                </div>
                <div>
                  <label  class="mt-10 mb-10 iblock bold fs-14">Thời gian còn lại: </label><span> {{remainTime}}</span>
                </div>
              </div>
              <label style="color: green" class="mt-10 mb-10 iblock bold fs-14">Danh sách sinh viên đang thi: <span> {{approveStudent}} sinh viên</span></label>
            </div>
            <!-- Hiển thi trạng thái thời gian thi -->
            <div class="list-student">
                <label v-show="session.state._id === enumMode.SessionState.waiting" class="mt-10 mb-10 iblock bold fs-14">Danh sách sinh viên: <span style="color: red">{{session.students.length}} sinh viên</span></label>
                <div v-show="session.state._id === enumMode.SessionState.waiting" class="box-updaload">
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
                <st-team-box v-show="session.state._id === enumMode.SessionState.waiting" class="mt-10 mb-10" type="warning">Hệ thống chỉ chấp nhận tệp theo đúng mẫu của Ban QLDT. Nhấn vào đây để <a href="/file/StudentForm_Student.xlsx" download>tải xuống tệp mẫu</a>.</st-team-box>

                <!-- Hiển thị danh sách đang thi -->
                <div class="box-doing mb-10" v-show="listStudentValid.length && (session.state._id === enumMode.SessionState.doing || session.state._id === enumMode.SessionState.complete) ">
                  <label style="color: green" class="mt-10 mb-10 iblock bold fs-14" v-show="session.state._id === enumMode.SessionState.complete">Danh sách sinh viên đã tham dự: <span> {{approveStudent}} sinh viên</span></label>
                  <st-team-table disableSearch :rowPerPage="1000" v-show="listStudentValid.length" :data="listStudentValid" hide-bottom :columns="studentColumnsValid">
                    <template v-slot:header-cell-tool="props">
                      <q-th :props="props">
                        <st-team-button v-show="session.state._id === enumMode.SessionState.prepare" @click="deleteStudentAll" label="Từ chối" outline color="negative">
                            <q-tooltip>
                          Từ chối tất cả
                        </q-tooltip>
                        </st-team-button>
                      </q-th>
                    </template>
                    <template v-slot:body-cell-finger="props">
                      <td class="tool-table">
                        <st-team-chip square :color="props.row.fingers.length ? 'positive' : 'negative'" text-color="white">
                          {{ props.row.fingers.length ? 'Đã đăng ký' : 'Chưa đăng ký'}}
                      </st-team-chip>
                      </td>
                    </template>
                    <template v-slot:body-cell-tool="props">
                      <td class="tool-table">
                        <st-team-button v-show="session.state._id === enumMode.SessionState.prepare" @click="kickStudentFromSession(props.row)" label="Từ chối" outline color="negative">
                        </st-team-button>
                      </td>
                    </template>
                    </st-team-table>
                </div>

                <div class="list-student-action">
                  <div class="list-student-import" v-show="isShowWaiting && session.state._id !== enumMode.SessionState.complete">
                    <div><label v-show="session.state._id === enumMode.SessionState.prepare" class="mt-10 mb-10 iblock bold fs-14">Danh sách sinh viên đang đợi: <span style="color: red"> {{waitingStudent}} sinh viên</span></label></div>
                    <st-team-input @input="filterStudentInList(1)" v-model="waitingSearchingText" placeholder="Nhập mã sinh viên để tìm kiếm"></st-team-input>
                    <st-team-table disableSearch :rowPerPage="1000" v-show="listStudentWaiting.length" :data="listStudentWaiting" hide-bottom :columns="studentColumnsFilter">
                    <template v-slot:header-cell-tool="props">
                      <q-th :props="props">
                        <st-team-button v-show="session.state._id === enumMode.SessionState.waiting" @click="approveAllStudentToSession(false)" label="Xóa" outline color="negative">
                            <q-tooltip>
                          Xóa tất cả
                        </q-tooltip>
                        </st-team-button>
                        <st-team-button v-show="session.state._id === enumMode.SessionState.prepare" @click="approveAllStudentToSession(true)" label="Cho vào" outline color="positive">
                            <q-tooltip>
                          Cho tất cả vào
                        </q-tooltip>
                        </st-team-button>
                      </q-th>
                    </template>
                    <template v-slot:body-cell-code="props">
                      <td class="tool-table">
                        {{props.row.code}}
                        <q-icon :color="props.row.fingers && props.row.fingers.length ? 'positive' : 'negative'" name="fingerprint" size="md">
                          <q-tooltip>
                          {{props.row.fingers && props.row.fingers.length ? 'Đã đăng ký vân tay' : 'Chưa đăng ký vân tay'}}
                        </q-tooltip>
                        </q-icon>
                      </td>
                    </template>
                    <template v-slot:body-cell-tool="props">
                      <td class="tool-table">
                        <st-team-button v-show="session.state._id === enumMode.SessionState.waiting" @click="deleteStudentRow(props.row.code)" label="Xóa" outline color="negative">
                        </st-team-button>
                        <st-team-button v-show="session.state._id === enumMode.SessionState.prepare || session.state._id === enumMode.SessionState.doing" @click="approveStudentToSession(props.row)" label="Cho vào" outline color="primary">
                        </st-team-button>
                      </td>
                    </template>
                    </st-team-table>
                  </div>
                  <div class="list-student-import" v-if="session.state._id === enumMode.SessionState.prepare && approveStudent > 0">
                    <div><label  class="mt-10 mb-10 iblock bold fs-14">Danh sách sinh viên đã điểm danh: <span style="color: green"> {{approveStudent}} sinh viên</span></label></div>
                    <st-team-input placeholder="Nhập mã sinh viên để tìm kiếm" @input="filterStudentInList(2)" v-model="validSearchingText"></st-team-input>
                    <st-team-table disableSearch :rowPerPage="1000" v-show="listStudentValid.length" :data="listStudentValid" hide-bottom :columns="studentColumnsValid">
                    <template v-slot:header-cell-tool="props">
                      <q-th :props="props">
                        <st-team-button v-show="session.state._id === enumMode.SessionState.prepare" @click="approveAllStudentToSession(false)" label="Từ chối" outline color="negative">
                            <q-tooltip>
                          Từ chối tất cả
                        </q-tooltip>
                        </st-team-button>
                      </q-th>
                    </template>
                    <template v-slot:body-cell-finger="props">
                      <td class="tool-table">
                        <st-team-chip square :color="props.row.fingers.length ? 'positive' : 'negative'" text-color="white">
                          {{ props.row.fingers.length ? 'Đã đăng ký' : 'Chưa đăng ký'}}
                      </st-team-chip>
                      </td>
                    </template>
                    <template v-slot:body-cell-tool="props">
                      <td class="tool-table">
                        <st-team-button v-show="session.state._id === enumMode.SessionState.prepare" @click="kickStudentFromSession(props.row)" label="Từ chối" outline color="negative">
                        </st-team-button>
                      </td>
                    </template>
                    </st-team-table>
                  </div>
                </div>
            </div>

        </div>
        <div class="tool-add row justify-end" :class="session.state._id === enumMode.SessionState.doing ? 'add-session-tool-doing' : ''" style="padding: 0 10px" v-if="editMode === enumMode.EditMode.add">
          <div class="box-right-action" v-show="session.state._id === enumMode.SessionState.doing">
            <st-team-button
            class="mt-10 mr-10"
            label="Thêm sinh viên"
            name="one"
            type="submit"
            color="secondary"
            @click="addStudentMore"
          />
          <st-team-button
            class="mt-10 mr-10"
            label="Thêm thời gian"
            name="one"
            type="submit"
            color="secondary"
            @click="addTimeMore"
          />
          </div>
          <st-team-button
            class="mt-10"
            :label="titleAction"
            name="one"
            type="submit"
            color="secondary"
            @click="actionSession"
            :disabled="!isValidToAction"
          />
        </div>
      </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./SessionManage.ts">
</script>
