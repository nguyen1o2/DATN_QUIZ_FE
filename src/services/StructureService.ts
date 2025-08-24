// http://localhost:3000/api/structure
/* eslint-disable @typescript-eslint/no-unsafe-return */
// import Config from "src/config/config";
import BaseServices from "src/services/Services";
import * as Enum from "src/common/enumeration";
import Ipagination from "src/model/dictionary/Pagination";
import IStructureResponse from "src/model/dictionary/StructureResponse";

type IStructureResponseALL = {
  pagination: Ipagination;
  items: Array<IStructureResponse>;
};

class StructureServices extends BaseServices {
  /**
   * Mô tả : Lấy danh sinh viên
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 28/03/2025
   */
  async get(limit = 9999): Promise<IStructureResponseALL> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const data = (await super.callRequest(
      `structure?limit=${limit}`
    )) as IStructureResponseALL;
    return data;
  }

  /**
   * Mô tả : Thêm cấu trúc đề thi
   * @param
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:24 30/07/2025
   */
  async add(
    advanceMode: boolean,
    code: string,
    settings: Record<string, { quantity: number; scores: number }>,
    subject: string,
    time: number
  ): Promise<{ message: string }> {
    const param = {
      advanceMode,
      code,
      settings,
      subject,
      time
    };
    const data = await super.callRequest(
      "structure",
      Enum.APIMethod.POST,
      param
    );
    return data;
  }

  /**
   * Mô tả : Duyệt/Bỏ duyệt cấu trúc đề thi
   * @param approved: Duyệt hay bỏ duyệt
   * @param _id: id của cấu trúc
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:35 30/07/2025
   */
  async approveStructure(
    approved: boolean,
    _id: string
  ): Promise<{ message: string }> {
    const param = { approved, _id };
    const data = await super.callRequest(
      `structure/${_id}/approve`,
      Enum.APIMethod.PUT,
      param
    );
    return data;
  }
}

export default new StructureServices();
