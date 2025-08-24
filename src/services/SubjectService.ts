/* eslint-disable @typescript-eslint/no-unsafe-return */
// import Config from "src/config/config";
import BaseServices from "src/services/Services";
import * as Enum from "src/common/enumeration";
import ISubject from "src/model/Subject";
import Ipagination from "src/model/dictionary/Pagination";

class SubjectServices extends BaseServices {
  /**
   * Mô tả : Lấy danh sách môn học
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 28/03/2025
   */
  async get(
    limit = 9999
  ): Promise<{
    pagination: Ipagination;
    items: Array<ISubject>;
  }> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const data = await super.callRequest(`subject?limit=${limit}`);
    return data;
  }

  /**
   * Mô tả: Thêm mới môn học
   * @param {type} param1: Mô tả
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21/04/2025
   */
  async add(
    code?: string,
    name?: string,
    credits?: number,
    chapters?: Array<{ name: string }>
  ): Promise<any> {
    const data = await super.callRequest("subject", Enum.APIMethod.POST, {
      code,
      name,
      credits,
      chapters
    });
    return data;
  }

  async update(subject: ISubject): Promise<{message: string}> {
    const { _id, code, name, credits, chapters } = subject;
    const data = await super.callRequest(`subject/${_id}`, Enum.APIMethod.PUT, {
      code,
      name,
      credits,
      chapters,
      _id
    });
    return data;
  }
}

export default new SubjectServices();
