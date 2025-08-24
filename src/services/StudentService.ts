/* eslint-disable @typescript-eslint/no-unsafe-return */
// import Config from "src/config/config";
import BaseServices from "src/services/Services";
import * as Enum from "src/common/enumeration";
import StudentResponse from "src/model/services/StudentResponsive";
import AddingStudentParams from "src/model/dictionary/AddingStudentParams";
import AddingStudentResponse from "src/model/dictionary/AddingStudentResponse";
import Ipagination from "src/model/dictionary/Pagination";
import IStudentResponseImport from "src/model/dictionary/StudentResponseImport";

type StudentResponseAll = {
  pagination: Ipagination;
  items: Array<StudentResponse>;
};

class StudentServices extends BaseServices {
  /**
   * Mô tả : Lấy danh sinh viên
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 28/03/2025
   */
  async get(limit = 9999): Promise<StudentResponseAll> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const data = (await super.callRequest(
      `student?limit=${limit}`
    )) as StudentResponseAll;
    return data;
  }

  /**
   * Mô tả : Thêm sinh viên
   * @param params: Danh sách sinh viên muốn thêm
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 15:40 11/07/2025
   */
  async add(params: Array<AddingStudentParams>) {
    const data = (await super.callRequest(
      "student",
      Enum.APIMethod.POST,
      params
    )) as AddingStudentResponse;
    return data;
  }

  /**
   * Mô tả : Cập nhật thông tin sinh viên
   * @param: Thông tin cần cập nhật
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:37 11/07/2025
   */
  async update(params: StudentResponse) {
    const data = await super.callRequest(
      `student/${params._id}`,
      Enum.APIMethod.PUT,
      params
    );
    return data;
  }

  /**
   * Mô tả : Validate mã sinh viên
   * @param: studentCode
   * @return {boolean} true: hợp lệ / false: đã bị trùng (sử dụng)
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:08 11/07/2025
   */
  async checkStudentCode(params: {
    code: string;
    _id?: string;
  }): Promise<boolean> {
    const data = await super.callRequest(
      "student/check",
      Enum.APIMethod.POST,
      params
    );
    if (data === Enum.httpStatus.conflict) return false;
    return true;
  }

  /**
   * Mô tả : Xóa dánh sách sinh viên đã chọn
   * @param ids: List danh sách id sinh viên muốn xóa
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 20:48 11/07/2025
   */
  async deleteStudents(ids: Array<string>) {
    const data = await super.callRequest("student", Enum.APIMethod.DELETE, ids);
    return data;
  }

  /**
   * Mô tả : Upload file lấy danh sách
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:54 01/08/2025
   */
  async import(files: Array<File>) {
    const form = new FormData();
    files.forEach(file => {
      form.append("files", file);
    });
    const data = await super.callRequest(
      "student/excel",
      Enum.APIMethod.POST,
      form,
      true,
      true
    );
    return data as IStudentResponseImport;
  }
}

export default new StudentServices();
