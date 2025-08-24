<style lang="scss" src="./ApproveStructure.scss"></style>
<template>
  <div>
    <base-dialog-form
      @input="changeStatusDialog"
      @hide="hide"
      :title="title"
      :value="show"
      v-if="show"
      contentClass="add-structure-dialog"
    >
      <template v-slot:form-dialog>
        <div class="row-content">
            <hr />
            <div class="infomation-structure">
                <div class="mb-10"><strong>Môn học:</strong> {{structure.subject.name}}</div>
                <div class="mb-10"><strong>Mã cấu trúc:</strong> {{structure.code}}</div>
                <div class="mb-10"><strong>Thời gian làm bài:</strong> {{structure.time}}</div>
                <div class="mb-10"><strong>Thời gian trả lời 1 câu hỏi:</strong> {{timePerMinutes}}</div>
                <div class="mb-10"><strong>Thiết lập:</strong>
                    <st-team-chip square :color="structure.advanceMode ? 'red' : 'positive'" text-color="white">
                        {{ structure.advanceMode ? 'Nâng cao' : 'Đơn giản'}}
                    </st-team-chip>
                </div>
                <div><strong>Cấu trúc đề thi: </strong></div>
            </div>
            <template v-if="!structure.advanceMode">
                <table class="table-structure">
                    <tr>
                        <th></th>
                        <th class="center"><strong>Số câu hỏi</strong></th>
                        <th class="center"><strong>Tổng điểm</strong></th>
                    </tr>
                    <tr>
                        <td>
                            <st-team-chip square color="positive" text-color="white">
                                Dễ
                            </st-team-chip>
                        </td>
                        <td class="center">{{structure.settings[1].quantity}}</td>
                        <td class="center">{{structure.settings[1].scores}}</td>
                    </tr>
                    <tr>
                        <td>
                            <st-team-chip square color="warning" text-color="white">
                                Trung bình
                            </st-team-chip>
                        </td>
                        <td class="center">{{structure.settings[2].quantity}}</td>
                        <td class="center">{{structure.settings[2].scores}}</td>
                    </tr>
                    <tr>
                        <td>
                            <st-team-chip square color="negative" text-color="white">
                                Khó
                            </st-team-chip>
                        </td>
                        <td class="center">{{structure.settings[3].quantity}}</td>
                        <td class="center">{{structure.settings[3].scores}}</td>
                    </tr>
                    <tr>
                        <td><strong>Tổng kết</strong></td>
                        <td class="center"><strong>{{totalQuantity}}</strong></td>
                        <td class="center"><strong>{{totalScores}}</strong></td>
                    </tr>
                </table>
            </template>
            <!-- Hiển thị cấu trúc nâng cao -->
            <template v-else>
                <table class="table-structure" >
                    <tr>
                        <th></th>
                        <th class="center"><strong>Số câu hỏi</strong></th>
                        <th class="center"><strong>Tổng điểm</strong></th>
                    </tr>
                    <template v-for="(idChapper) in chapperStructure">
                        <tr :key="'1_'+idChapper">
                            <td span="3"><strong>{{bindNameChapper(idChapper)}}</strong></td>
                        </tr>
                        <tr :key="'2_'+idChapper" v-if="structure  && structure.settings && structure.settings[`${idChapper}_1`] && structure.settings[`${idChapper}_1`].quantity && structure.settings[`${idChapper}_1`].scores">
                            <td>
                                <st-team-chip square color="positive" text-color="white">
                                    Dễ
                                </st-team-chip>
                            </td>
                            <td class="center">{{structure.settings[idChapper + "_1"].quantity}}</td>
                            <td class="center">{{structure.settings[idChapper + "_1"].scores}}</td>
                        </tr>
                        <tr :key="'3_'+idChapper" v-if="structure && structure.settings && structure.settings[`${idChapper}_2`] && structure.settings[`${idChapper}_2`].quantity && structure.settings[`${idChapper}_2`].scores">
                            <td>
                                <st-team-chip square color="warning" text-color="white">
                                    Trung bình
                                </st-team-chip>
                            </td>
                            <td class="center">{{structure.settings[idChapper + "_2"].quantity}}</td>
                            <td class="center">{{structure.settings[idChapper + "_2"].scores}}</td>
                        </tr>
                        <tr :key="'4_'+idChapper" v-if="structure && structure.settings && structure.settings[`${idChapper}_3`] && structure.settings[`${idChapper}_3`].quantity && structure.settings[`${idChapper}_3`].scores">
                            <td>
                                <st-team-chip square color="negative" text-color="white">
                                    Khó
                                </st-team-chip>
                            </td>
                            <td class="center">{{structure.settings[idChapper + "_3"].quantity}}</td>
                            <td class="center">{{structure.settings[idChapper + "_3"].scores}}</td>
                        </tr>
                    </template>
                    <tr>
                        <td><strong>Tổng kết</strong></td>
                        <td class="center"><strong>{{totalQuantity}}</strong></td>
                        <td class="center"><strong>{{totalScores}}</strong></td>
                    </tr>
                </table>
            </template>
        </div>
        <br>
        <hr />
        <div class="tool-add row justify-end add-question-tool">
          <st-team-button
            label="Duyệt"
            name="one"
            type="submit"
            color="secondary"
            v-show="!structure.approved"
            @click="approveQuestion(true)"
          />
          <st-team-button
            label="Bỏ duyệt"
            name="one"
            type="submit"
            color="red"
            v-show="structure.approved"
            @click="approveQuestion(false)"
          />
        </div>
      </template>
    </base-dialog-form>
  </div>
</template>

<script lang="ts" src="./ApproveStructure.ts">
</script>
