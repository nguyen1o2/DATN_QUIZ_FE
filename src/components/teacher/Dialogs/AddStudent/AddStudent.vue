<style lang="scss" src="./AddStudent.scss"></style>
<template>
  <div>
    <base-dialog-form @input="changeStatusDialog" @hide="hide" :title="title" :value="show">
    <template v-slot:form-dialog>
      <q-card>
        <template v-if="isAddStudentMode">
          <q-tabs
          v-model="tab"
          dense
          class="text-grey"
          active-color="primary"
          indicator-color="primary"
          align="justify"
          narrow-indicator
        >
          <q-tab name="addByHand" label="Thủ công" />
          <q-tab name="addByExcel" label="Nhập Excel" />
        </q-tabs>
        <q-separator />
        </template>
        <q-tab-panels v-model="tab" animated>
          <q-tab-panel name="addByHand">
            <q-form @submit="addStudent" class="q-gutter-md" >
                <div class="content-form">
                    <div class="content-add-student">
                        <div class="one-field-student">
                          <label  class="mt-5 iblock bold fs-14">Mã sinh viên (<span class="require">*</span>)</label>
                          <st-team-input @input="changeDataStudentCode" :error="!isValidStudentCode" ref="studentCode" class="mt-0" dense autofocus filled v-model="codeStudent" @blur="validateStudentCode">
                              <template v-slot:error>
                                  {{errorStringStudentCode}}
                              </template>
                          </st-team-input>
                        </div>
                        <div class="one-field-student">
                          <label  class="mt-5 iblock bold fs-14">Lớp (<span class="require">*</span>)</label>
                          <st-team-input class="mt-0" dense filled v-model="classStudent"  lazy-rules :rules="[ val => val && val.length > 0 || 'Lớp không được được để trống']" />
                        </div>
                        <div class="one-field-student">
                          <label  class="mt-5 iblock bold fs-14">Họ đệm (<span class="require">*</span>)</label>
                          <st-team-input  class="mt-0" dense filled v-model="firstNameStudent"  lazy-rules :rules="[ val => val && val.length > 0 || 'Họ đệm không được để trống']" />
                        </div>
                        <div class="one-field-student">
                          <label  class="mt-5 iblock bold fs-14">Tên (<span class="require">*</span>)</label>
                          <st-team-input class="mt-0" dense filled v-model="lastNameStudent"  lazy-rules :rules="[ val => val && val.length > 0 || 'Tên không được để trống']" />
                        </div>
                    </div>
                    <div class="content-finger" v-show="isFingerShow">
                      <hr>
                      <div class="text-right mb-10"><st-team-button @click="getAllFinger(0)" color="primary" outline>Lấy toàn bộ</st-team-button></div>
                      <div class="list-finger row" :key="updateFinger">
                        <div :key="index" :class="finger && finger.status ? 'taking':''" class="box-finger" v-for="(finger, index) in fingers">
                          <div class="box-image has-finger" v-if="finger">
                            <img v-if="finger.BMPBase64" :src="getBaseImage(finger.BMPBase64)" alt="">
                          </div>
                          <div class="box-image no-finger" v-if="!finger">
                            <div :ref="`finger${index}`">Chưa có vân tay</div>
                          </div>
                          <div class="text-center mt-10"><st-team-button @click="getFingerDemo(index)" color="primary" outline>Vân tay {{index + 1}}</st-team-button></div>
                        </div>
                      </div>
                    </div>
                </div>
                <div>
                    <div class="tool-add row justify-end" v-show="isAddStudentMode">
                      <q-btn label="Thêm mới" name="one" type="submit" color="secondary"/>
                      <q-btn label="Thêm mới và tiếp tục" name="multiple" type="submit" color="secondary" class="q-ml-sm" />
                    </div>
                    <div class="tool-add row justify-end" v-show="!isAddStudentMode">
                      <!-- <st-team-button class="mr-10" @click="getFinger" label="Lấy vân tay" color="primary"/> -->
                      <st-team-button label="Cập nhật" name="update" type="submit" color="secondary"/>
                    </div>
                </div>
            </q-form>
          </q-tab-panel>
          <q-tab-panel name="addByExcel">
            Chức năng đang phát triển
          </q-tab-panel>
        </q-tab-panels>
      </q-card>
    </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./AddStudent.ts">

</script>
