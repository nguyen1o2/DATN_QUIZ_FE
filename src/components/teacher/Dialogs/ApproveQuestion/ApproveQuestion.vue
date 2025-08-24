<style lang="scss" src="./ApproveQuestion.scss"></style>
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
        <div class="row-content">
          <div class="row-infor">
            <div class="more-show">
              <strong>Môn học: </strong> <span>{{ question.subject.name }}</span>
            </div>
            <div class="more-show">
              <strong>Chương môn học: </strong>
              <span>{{ question.chapter.name }}</span>
            </div>
            <div class="more-show">
              <strong>Độ khó: </strong> <span>{{ question.level.name }}</span>
            </div>
          </div>
          <div class="row-infor">
            <div class="more-show">
              <strong>Người tạo: </strong>
              <span>{{ question.createdU.email }}</span>
            </div>
            <div class="more-show" v-if="question.approvedU">
              <strong>Người duyệt: </strong> <span>{{question.approvedU.email}}</span>
            </div>
            <div class="more-show"  v-if="question.approvedD">
              <strong>Ngày duyệt: </strong> <span>{{question.approvedD | date}}</span>
            </div>
          </div>
          <div class="row-infor">
            <div class="more-show">
              <strong>Nội dung câu hỏi:</strong>
              <div class="box-question" v-html="question.text"></div>
            </div>
          </div>
          <div class="row-infor-answer">
            <div v-for="(answer, index) in question.answers" :key="index" class="more-show-answer">
              <strong :class="answer.isRight ? 'correct-question':''">Đáp án {{index + 1}} <q-icon v-show="answer.isRight" name="check_circle"></q-icon>:</strong>
              <div class="box-question">
                <span v-html="answer.text"></span>
              </div>
            </div>
          </div>
        </div>
        <div class="tool-add row justify-end add-question-tool">
          <st-team-button
            label="Duyệt"
            name="one"
            type="submit"
            color="secondary"
            v-show="!question.approved"
            @click="approveQuestion(question._id)"
          />
          <st-team-button
            label="Bỏ duyệt"
            name="one"
            type="submit"
            color="red"
            v-show="question.approved"
            @click="unApproveQuestion(question._id)"
          />
        </div>
      </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./ApproveQuestion.ts">
</script>
