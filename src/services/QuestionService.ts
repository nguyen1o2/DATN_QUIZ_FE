/* eslint-disable @typescript-eslint/no-unsafe-return */
import ILevel from "src/model/dictionary/Level";
import Ipagination from "src/model/dictionary/Pagination";
import IQuestionResponse from "src/model/dictionary/QuestionResponse";
import BaseServices from "src/services/Services";
import * as Enum from "src/common/enumeration";
import IQuestionParam from "src/model/dictionary/QuestionParams";

type QuestionResponseAll = {
  pagination: Ipagination;
  items: Array<IQuestionResponse>;
};

class QuestionSerivce extends BaseServices {
  /**
   * Mô tả : Lấy dánh sách câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:40 11/07/2025
   */
  async getListQuestion(limit = 9999) {
    const data: QuestionResponseAll = await super.callRequest(
      `question?limit=${limit}`
    );
    return data;
  }

  /**
   * Mô tả : Gọi request lấy các cấp độ câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:22 14/07/2025
   */
  async getLevel(): Promise<Array<ILevel>> {
    const data: Array<ILevel> = await super.callRequest("question/levels");
    return data;
  }

  /**
   * Mô tả : Bổ sung thêm câu hỏi
   * @param param tham số truyền vào để lưu câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:25 15/07/2025
   */
  async addQuestion(param: IQuestionParam): Promise<{ message: string }> {
    param.content.text = param.text;
    const endpoint = "question";
    const data = await super.callRequest(endpoint, Enum.APIMethod.POST, param);
    return data;
  }

  /**
   * Mô tả : Cập nhật câu hỏi
   * @param param tham số truyền vào để lưu câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:25 15/07/2025
   */
  async updateQuestion(param: IQuestionParam): Promise<{ message: string }> {
    param._id = param._id || "";
    const endpoint = `question/${param._id}`;
    const data = await super.callRequest(endpoint, Enum.APIMethod.PUT, param);
    return data;
  }

  /**
   * Mô tả : Duyệt câu hỏi - Bỏ duyệt câu hỏi
   * @param id:id câu hỏi cần duyệt
   * @param value: true - duyệt / fasle - bỏ duyệt
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:09 28/07/2025
   */
  async approveQuestion(
    id: string,
    value: boolean
  ): Promise<{ message: string }> {
    const endpoint = `question/${id}/approve`;
    const param = {
      _id: id,
      approved: value
    };
    const data = await super.callRequest(endpoint, Enum.APIMethod.PUT, param);
    return data;
  }
}

export default new QuestionSerivce();
