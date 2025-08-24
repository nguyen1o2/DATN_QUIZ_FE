<style lang="scss" src="./ViewExam.scss"></style>
<template>
  <div>
    <base-dialog-form
      @input="changeStatusDialog"
      @hide="hide"
      :title="title"
      :value="show"
      v-if="show"
      contentClass="view-exam-dialog"
    >
      <template v-slot:form-dialog>
        <div class="row-content">
            <div class="infor-exam">
                <div><strong>Môn học:</strong> {{exam.subject.name}}</div>
                <div><strong>Mã cấu trúc:</strong> {{exam.structure.code}}</div>
                <div><strong>Mã đề thi:</strong> {{exam.code}}</div>
            </div>
            <st-team-box class="mb-10">Đây là đề thi gốc. Thứ tự câu hỏi, đáp án sẽ thay đổi tự động khi đề thi được phát cho thí sinh.</st-team-box>
            <div class="show-detail-question" :key="question._id" v-for="(question, index) in exam.questions">
                <div class="row-question">
                    <div><strong>Câu {{index + 1}}:</strong> <st-team-chip square color="positive" text-color="white">1 điểm</st-team-chip></div>
                    <div><strong>Độ khó:</strong>
                        <st-team-chip square :color="question.level._id === 1 ? 'positive' : question.level._id === 2 ? 'warning' : 'negative'" text-color="white">{{question.level.name}}</st-team-chip>
                    </div>
                    <div><strong>Chương {{question.chapter.index + 1}}:</strong> {{question.chapter.name}}</div>
                </div>
                <div class="content-question">
                    <div><strong>Câu hỏi: </strong></div>
                    <span v-html="question.text"></span>
                </div>
                <div class="box-answer">
                    <div class="answer-detail" :key="answer._id" v-for="(answer, index) in question.answers">
                        <div class="title-anser-title mb-10">Đáp án {{index + 1}}</div>
                        <div class="title-anser-content">
                          <span v-html="answer.text"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./ViewExam.ts">
</script>
