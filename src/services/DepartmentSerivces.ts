/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import BaseServices from "src/services/Services";
import * as Enum from "src/common/enumeration";
import CommonFunction from "src/common/functions/CommonFunction";
import IDepartment from "src/model/dictionary/Department";
import Ipagination from "src/model/dictionary/Pagination";

type DepartmentResponseAll = {
  pagination: Ipagination;
  items: Array<IDepartment>;
};

class DepartmentServices extends BaseServices {
  /**
   * Mô tả : Lấy danh sách bộ môn
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 28/03/2025
   */
  async get(): Promise<DepartmentResponseAll> {
    const data = await super.callRequest("department");
    return data;
  }

  /**
   * Mô tả: Thêm bộ môn
   * @param {string} name: Tên bộ môn
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 05/04/2025
   */
  async add(name: string) {
    try {
      const data = await super.callRequest("department", Enum.APIMethod.POST, {
        name
      });
      return data;
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      if (
        error.response &&
        error.response.status &&
        error.response.status === Enum.httpStatus.conflict
      ) {
        CommonFunction.showErrorService("Bộ môn đã có trong cơ sở dữ liệu");
      }
    }
  }

  async delete(ids: Array<string>) {
    try {
      const data = await super.callRequest(
        "department",
        Enum.APIMethod.DELETE,
        ids
      );
      return data;
    } catch (error) {
      CommonFunction.showErrorService(error.message);
    }
  }

  async update(id: string, data: { name: string }) {
    try {
      const dataResponse = await super.callRequest(
        `department/${id}`,
        Enum.APIMethod.PUT,
        data
      );

      return dataResponse;
    } catch (error) {
      CommonFunction.showErrorService(error.message);
    }
  }
}

export default new DepartmentServices();
