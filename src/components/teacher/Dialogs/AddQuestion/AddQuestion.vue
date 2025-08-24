<style lang="scss" src="./AddQuestion.scss"></style>
<template>
  <div>
    <base-dialog-form
      @input="changeStatusDialog"
      @hide="hide"
      :title="title"
      :value="show"
      v-if="show"
      contentClass="add-question-dialog"
    >
      <template v-slot:form-dialog>
        <div class="add-question-row">
          <div class="question-column">
            <div class="title-location">
              <span>Câu hỏi (<span class="require">*</span>)</span>
              <div class="add-new-answer" style="visibility: hidden">
                <st-team-button
                  dense
                  outline
                  color="primary"
                  label="hidden"
                ></st-team-button>
              </div>
            </div>
            <st-team-editor
              placeholder="Nhập nội dung câu hỏi..."
              v-model="contentText"
            ></st-team-editor>
            <div class="title-location mt-10">
              <span>Môn học (<span class="require">*</span>)</span>
            </div>
            <st-team-select
              @input="changeSubject"
              :options="listSubject"
              option-label="name"
              v-model="subject"
            ></st-team-select>
            <div class="title-location mt-10">
              <span>Chương môn học (<span class="require">*</span>)</span>
            </div>
            <st-team-select
              v-if="subject && subject.chapters"
              :options="subject.chapters"
              option-label="name"
              v-model="chapper"
            ></st-team-select>

            <div class="title-location mt-10">
              <span>Độ khó (<span class="require">*</span>)</span>
            </div>
            <st-team-select
              v-if="levelList && levelList.length"
              :options="levelList"
              option-label="name"
              v-model="level"
              class="mb-10"
            ></st-team-select>
          </div>
          <div class="answer-column">
            <div class="title-location">
              <span
                >Danh sách câu trả lời (<span class="require">*</span>) ({{
                  answerList.length
                }})</span
              >
              <div class="add-new-answer">
                <st-team-button
                  @click="addMoreAnswer"
                  dense
                  outline
                  color="green"
                  label="Thêm"
                ></st-team-button>
              </div>
            </div>
            <div class="wrap-answer">
              <template v-for="(item, index) in answerList">
                <div :key="item.id" class="one-answer">
                  <st-team-editor
                    :code="`answer-${index}`"
                    placeholder="Nhập nội dung câu trả lời..."
                    v-model="item.content"
                  ></st-team-editor>
                  <div class="checkbox-answer">
                    <q-checkbox
                      v-model="item.isRight"
                      label="Đáp án đúng"
                      color="teal"
                    />
                    <st-team-button
                      @click="deleteAnswer(item.id)"
                      v-if="answerList.length > 2"
                      flat
                      label="Xóa"
                    ></st-team-button>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
        <div class="tool-add row justify-end add-question-tool" v-if="editMode === enumMode.EditMode.add">
          <st-team-button
            label="Thêm mới"
            name="one"
            type="submit"
            color="secondary"
            :disable="!isValidToSave"
            @click="addNewQuestion"
          />
          <st-team-button
            :disable="!isValidToSave"
            label="Thêm mới và tiếp tục"
            name="multiple"
            type="submit"
            color="secondary"
            class="q-ml-sm"
            @click="addNewQuestion(true)"
          />
        </div>
        <div class="tool-add row justify-end add-question-tool" v-else>
          <st-team-button
            label="Cập nhật"
            name="one"
            type="submit"
            color="secondary"
            :disable="!isValidToSave"
            @click="addNewQuestion"
          />
        </div>
      </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./AddQuestion.ts">
</script>
