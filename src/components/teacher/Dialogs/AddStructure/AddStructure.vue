<style lang="scss" src="./AddStructure.scss"></style>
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
          <q-tab name="addByHand" label="Đơn giản" />
          <q-tab name="addByExcel" label="Nâng cao" />
        </q-tabs>
        <q-separator />
        </template>
        <q-tab-panels v-model="tab" animated>
          <q-tab-panel name="addByHand">
            <q-form @submit="addStructureSimple" class="q-gutter-md" >
                <div class="content-form add-structure">
                    <div class="content-add-strcuture">
                        <div class="one-field-student mb-10">
                          <label  class="mt-5 iblock bold fs-14">Môn học (<span class="require">*</span>)</label>
                          <st-team-select :options="listSubject" v-model="currentSubject" option-label="name">
                          </st-team-select>
                        </div>
                        <div class="one-field-student">
                          <label  class="mt-5 iblock bold fs-14">Mã cấu trúc (<span class="require">*</span>)</label>
                          <st-team-input class="mt-0" dense filled v-model="codeStructure"  lazy-rules :rules="[ val => val && val.length > 0 || 'Mã cấu trúc không được để trống']" />
                        </div>
                        <div class="one-field-student">
                          <label  class="mt-5 iblock bold fs-14">Thời gian làm bài (<span class="require">*</span>)</label>
                          <st-team-input suffix="phút" class="mt-0" dense filled v-model.number="timeOfStructure" type="number" min="1"  lazy-rules :rules="[ val => val && val > 0 || 'Thời gian làm bài không được để trống và lớn hơn 0']" />
                        </div>
                    </div>
                    <div class="content-structure-detail">
                        <label  class="mt-5 iblock bold">Chi tiết cấu trúc đề thi: </label>
                        <div class="detail-structure">
                            <div class="one-block-structure">
                                <label  class="mt-5 iblock bold fs-14">Số câu hỏi dễ: </label>
                                <st-team-input v-model="structureSimple[1].quantity" type="number" dense filled placeholder="Nhập số câu hỏi dễ"></st-team-input>
                            </div>
                            <div class="one-block-structure">
                                <label  class="mt-5 iblock bold fs-14">Tổng điểm câu hỏi dễ: </label>
                                <st-team-input v-model="structureSimple[1].scores" type="number" dense filled placeholder="Nhập tổng điểm câu hỏi dễ"></st-team-input>
                            </div>
                        </div>
                        <div class="detail-structure">
                            <div class="one-block-structure">
                                <label  class="mt-5 iblock bold fs-14">Số câu hỏi trung bình: </label>
                                <st-team-input v-model="structureSimple[2].quantity" type="number" dense filled placeholder="Nhập số câu hỏi trung bình"></st-team-input>
                            </div>
                            <div class="one-block-structure">
                                <label  class="mt-5 iblock bold fs-14">Tổng điểm câu hỏi trung bình: </label>
                                <st-team-input v-model="structureSimple[2].scores" type="number" dense filled placeholder="Nhập tổng điểm câu hỏi trung bình"></st-team-input>
                            </div>
                        </div>
                        <div class="detail-structure">
                            <div class="one-block-structure">
                                <label  class="mt-5 iblock bold fs-14">Số câu hỏi khó: </label>
                                <st-team-input v-model="structureSimple[3].quantity" type="number" dense filled placeholder="Nhập số câu hỏi khó"></st-team-input>
                            </div>
                            <div class="one-block-structure">
                                <label  class="mt-5 iblock bold fs-14">Tổng điểm câu hỏi khó: </label>
                                <st-team-input v-model="structureSimple[3].scores" type="number" dense filled placeholder="Nhập tổng điểm câu hỏi khó"></st-team-input>
                            </div>
                        </div>
                    </div>
                    <div class="box-more-structure">
                      <div>Thời gian làm bài: <strong>{{timeOfStructure ? timeOfStructure : 0}} phút</strong></div>
                      <div>Tổng số câu hỏi: <strong>{{totalQuantitySimple}} câu</strong></div>
                      <div>Thời gian trả lời 1 câu hỏi: <strong>{{timePerMinutes}} phút</strong></div>
                      <div>Tổng điểm: <strong>{{totalScoresSimple}} điểm</strong></div>
                      <div>Thời gian làm bài: <strong>{{timeOfStructure ? timeOfStructure : 0}} phút</strong></div>
                    </div>
                </div>
                <div>
                    <div class="tool-add row justify-end" v-show="isAddStudentMode">
                      <q-btn label="Thêm mới" name="one" type="submit" color="secondary"/>
                      <q-btn label="Thêm mới và tiếp tục" name="multiple" type="submit" color="secondary" class="q-ml-sm" />
                    </div>
                    <div class="tool-add row justify-end" v-show="!isAddStudentMode">
                      <q-btn label="Cập nhật" name="update" type="submit" color="secondary"/>
                    </div>
                </div>
            </q-form>
          </q-tab-panel>
          <q-tab-panel name="addByExcel">
            <q-form @submit="addStructureAddvance" class="q-gutter-md" >
              <div class="content-form add-structure">
            <div class="content-add-strcuture">
                <div class="one-field-student mb-10">
                    <label  class="mt-5 iblock bold fs-14">Môn học (<span class="require">*</span>)</label>
                    <st-team-select :options="listSubject" @input="changeSubject" v-model="currentSubject" option-label="name">
                    </st-team-select>
                </div>
                <div class="one-field-student">
                    <label  class="mt-5 iblock bold fs-14">Mã cấu trúc (<span class="require">*</span>)</label>
                    <st-team-input class="mt-0" dense filled v-model="codeStructure"  lazy-rules :rules="[ val => val && val.length > 0 || 'Mã cấu trúc không được để trống']" />
                </div>
                <div class="one-field-student">
                    <label  class="mt-5 iblock bold fs-14">Thời gian làm bài (<span class="require">*</span>)</label>
                    <st-team-input  class="mt-0" dense filled v-model="timeOfStructure"  lazy-rules :rules="[ val => val && val > 0 || 'Thời gian làm bài không được để trống và lớn hơn 0']" />
                </div>
            </div>
            <div class="content-structure-detail">
              <label class="block bold">Chi tiết cấu trúc đề thi: </label>
              <template v-if="currentSubject && currentSubject.chapters && currentSubject.chapters.length && Object.entries(structureAdvanceMode).length">
                <div class="detail-advance-structure" :key="item._id" v-for="(item, index) in currentSubject.chapters">
                  <label class="block bold title-chapper">Chương {{index + 1}}: {{item.name}}</label>
                  <div class="detail-structure">
                    <div class="one-block-structure">
                        <label class="mt-5 iblock bold fs-14">Số câu hỏi dễ: </label>
                        <st-team-input v-model="structureAdvanceMode[item._id + '_1'].quantity" type="number" dense filled placeholder="Nhập số câu hỏi dễ"></st-team-input>
                    </div>
                    <div class="one-block-structure">
                        <label class="mt-5 iblock bold fs-14">Tổng điểm câu hỏi dễ: </label>
                        <st-team-input v-model="structureAdvanceMode[item._id + '_1'].scores" type="number" dense filled placeholder="Nhập tổng điểm câu hỏi dễ"></st-team-input>
                    </div>
                  </div>
                  <div class="detail-structure">
                      <div class="one-block-structure">
                          <label class="mt-5 iblock bold fs-14">Số câu hỏi trung bình: </label>
                          <st-team-input v-model="structureAdvanceMode[item._id + '_2'].quantity" type="number" dense filled placeholder="Nhập số câu hỏi trung bình"></st-team-input>
                      </div>
                      <div class="one-block-structure">
                          <label class="mt-5 iblock bold fs-14">Tổng điểm câu hỏi trung bình: </label>
                          <st-team-input v-model="structureAdvanceMode[item._id + '_2'].scores" type="number" dense filled placeholder="Nhập tổng điểm câu hỏi trung bình"></st-team-input>
                      </div>
                  </div>
                  <div class="detail-structure">
                      <div class="one-block-structure">
                          <label class="mt-5 iblock bold fs-14">Số câu hỏi khó: </label>
                          <st-team-input v-model="structureAdvanceMode[item._id + '_3'].quantity" type="number" dense filled placeholder="Nhập số câu hỏi khó"></st-team-input>
                      </div>
                      <div class="one-block-structure">
                          <label class="mt-5 iblock bold fs-14">Tổng điểm câu hỏi khó: </label>
                          <st-team-input v-model="structureAdvanceMode[item._id + '_3'].scores" type="number" dense filled placeholder="Nhập tổng điểm câu hỏi khó"></st-team-input>
                      </div>
                  </div>
                  <div class="box-more-structure-2">
                    <div>Tổng số câu hỏi chương {{index + 1}}: <strong>{{sumTotalQuantityAdvance(item._id)}} câu</strong></div>
                    <div>Tổng điểm cho chương {{index + 1}}: <strong>{{sumTotalScoresAdvance(item._id)}} điểm</strong></div>
                  </div>
                </div>
                <div class="box-more-structure mt-10">
                  <div>Thời gian làm bài: <strong>{{timeOfStructure ? timeOfStructure : 0}} phút</strong></div>
                  <div>Tổng số câu hỏi: <strong>{{totalQuantityAdvance}} câu</strong></div>
                  <div>Thời gian trả lời 1 câu hỏi: <strong>{{timePerMinutesAdvance}} phút</strong></div>
                  <div>Tổng điểm: <strong>{{totalScoresAdvance}} điểm</strong></div>
                </div>
              </template>
            </div>
            </div>
            <div>
                    <div class="tool-add row justify-end" v-show="isAddStudentMode">
                      <q-btn label="Thêm mới" name="one" type="submit" color="secondary"/>
                      <q-btn label="Thêm mới và tiếp tục" name="multiple" type="submit" color="secondary" class="q-ml-sm" />
                    </div>
                    <div class="tool-add row justify-end" v-show="!isAddStudentMode">
                      <q-btn label="Cập nhật" name="update" type="submit" color="secondary"/>
                    </div>
                </div>
              </q-form>
          </q-tab-panel>
        </q-tab-panels>
      </q-card>
    </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./AddStructure.ts">

</script>
