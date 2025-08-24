<style lang="scss" src="./Doing.scss"></style>
<template>
  <div class="doing-student">
    {{exam.isEnd}}
    <div class="box-time">{{timeRemain}}</div>
    <div class="box-point" v-if="student && student.scores !== null && student.scores !== undefined">
      <q-dialog v-model="isShowPoint" persistent transition-show="scale" transition-hide="scale">
      <q-card class="bg-teal text-white" style="width: 300px">
        <q-card-section>
          <div class="text-h6 text-center">{{student.scores}} điểm</div>
          <!-- <div class="text-h7 text-center">(8/10)</div> -->
        </q-card-section>

        <!-- <q-card-section class="q-pt-none">
        </q-card-section> -->

        <q-card-actions align="center" class="bg-white text-red">
          Ca thi đã kết thúc!
        </q-card-actions>
      </q-card>
    </q-dialog>
    </div>
    <div class="panel-doing" :class="!isShowTogglePanel ? 'close' : ''">
      <div class="label-panel" @click="togglePanel">{{answeredByStudent}}</div>
      <div class="content">
        <div @click="scrollToQuestion(question._id)" class="one-question-panel" :class="hasQuestion(question)" :key="question._id"
            v-for="(question, index) in questions">
          {{index + 1}}
        </div>
      </div>
    </div>
    <div class="watch">
      <!-- <st-team-watch></st-team-watch> -->
    </div>
    <div class="header-test"></div>
    <div class="content-test">
      <div class="box-test">
        <div class="more-infomation" v-if="session">
          <h5 class="text-center">
            <strong>{{ subject.name }}</strong>
          </h5>
          <div class="infor-doing-test">
            <div class="right-doing-test">
              <div>
                <strong>Họ và tên: </strong><span>{{student.firstN}} {{student.lastN}}</span>
              </div>
              <div><strong>Lớp:</strong> <span>{{student.classN}}</span></div>
              <div><strong>Sinh ngày:</strong> <span>{{student.date}}</span></div>
              <!-- <div>
                <strong>Bộ môn:</strong> <span>{{student}}</span>
              </div> -->
            </div>
            <div class="left-doing-test">
              <div><strong>Ngày thi:</strong> <span>{{session.examD | shortDate}}</span></div>
              <div><strong>Phòng thi:</strong> <span>{{session.examRoom}}</span></div>
              <div><strong>Tổ thi:</strong> <span>{{session.group}}</span></div>
              <div><strong>Nhóm thi:</strong> <span>{{session.group}}</span></div>
            </div>
          </div>
        </div>
        <div class="content-infomation-test">
          <div
            :id="question._id"
            class="box-question mb-10"
            :key="question._id"
            v-for="(question, index) in questions"
          >
            <div class="question-title mb-10" style="padding-right: 30px; position: relative">
              Câu {{ index + 1 }}.
              <span>{{ commonFunction.stripHtml(question.text) }}</span>
              <st-team-checkbox v-model="question.remain" class="check-mark"></st-team-checkbox>
            </div>
            <div class="question-list">
              <div class="question-field">
                <div
                  class="answer-field"
                  :key="answer._id"
                  v-for="answer in question.answers"
                >
                  <st-team-radio
                    @input="
                      updateValueQuestion(question._id, answer._id, $event)
                    "
                    v-if="!checkIsMultipleAnswer(question.answers)"
                    v-model="question.successQuestion"
                    :val="answer._id"
                    ><span>{{
                      commonFunction.stripHtml(answer.text)
                    }}</span></st-team-radio
                  >
                  <st-team-checkbox v-else v-model="answer.checked">{{
                    commonFunction.stripHtml(answer.text)
                  }}</st-team-checkbox>
                </div>
              </div>
            </div>
          </div>
          <div class="tool-add row justify-end add-question-tool">
            <st-team-button
              label="Nộp bài"
              color="secondary"
              @click="giveTest"
            />
          </div>
        </div>
      </div>
    </div>

    <st-team-message @accept="sendTest" message="Xác nhận nộp bài thi này!" title="Xác nhận" v-model="showMessageGiveTest"></st-team-message>
  </div>
</template>

<script lang="ts" src="./Doing.ts"></script>
