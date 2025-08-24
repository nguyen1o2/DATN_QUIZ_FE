import Ipagination from "src/model/dictionary/Pagination";
import BaseServices from "src/services/Services";
import * as Enum from "src/common/enumeration";
import IExamResponse from "src/model/dictionary/ExamResponse";

type ExamResponseAll = {
  pagination: Ipagination;
  items: Array<IExamResponse>;
};

class ExamSerivce extends BaseServices {
  /**
   * Mô tả : Lấy dánh sách câu hỏi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:40 11/07/2025
   */
  async get(limit = 9999) {
    const data: ExamResponseAll = await super.callRequest(
      `exam?limit=${limit}`
    );
    return data;
  }

  /**
   * Mô tả : Bổ sung thêm đề thi
   * @param code : mã đề thi
   * @param structure : mã cấu trúc
   * @param subject : mã môn học
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 02:21 31/07/2025
   */
  async add(code: string, structure: string, subject: string): Promise<{message: string, status?: number, data?: {
    data: string,
    status: number
  }}> {
    const data: { message: string } = await super.callRequest(
      `exam`,
      Enum.APIMethod.POST,
      {
        code,
        structure,
        subject
      },
      false
    );
    return data;
  }

  /**
   * Mô tả : Hàm check mã đề thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 02:06 31/07/2025
   */
  async check(code: string) {
    const data = await super.callRequest("exam/check", Enum.APIMethod.POST, {
      code
    });
    if (data === Enum.httpStatus.conflict) return false;
    return true;
  }
}

export default new ExamSerivce();
