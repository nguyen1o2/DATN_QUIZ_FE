/* eslint-disable @typescript-eslint/no-unsafe-return */
import BaseServices from "src/services/Services";
import ISessionResponse from "src/model/dictionary/SessionResponse";
import Ipagination from "src/model/dictionary/Pagination";
import * as Enum from "src/common/enumeration";
import ISessionParam from "src/model/dictionary/SessionParam";
import LocalStorage from "src/common/functions/LocalStorage";
import LocalStorageKey from "src/common/constant/LocalStorageKey";
import IStudent from "src/model/dictionary/Student";
import IExamResponse from "src/model/dictionary/ExamResponse";

type ISessionResponseAll = {
  pagination: Ipagination;
  items: Array<ISessionResponse>;
};

type IApproveStudent = {
  item: IStudent;
  message: {
    content: string;
    type: string;
  };
};

class SessionServices extends BaseServices {
  /**
   * Mô tả : Lấy danh sách role
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 28/03/2025
   */
  async get(limit = 9999): Promise<ISessionResponseAll> {
    const data: any = await super.callRequest(`session?limit=${limit}`);
    return data;
  }

  /**
   * Mô tả : Thực hiện thêm ca thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:03 02/08/2025
   */
  async add(param: ISessionParam) {
    const data: any = await super.callRequest(
      `session?dateFormat=DD/MM/YYYY`,
      Enum.APIMethod.POST,
      param
    );
    return data;
  }

  /**
   * Mô tả : Thay đổi trạng thái ca thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:31 03/08/2025
   */
  async changeSate(
    id: string,
    state: Enum.SessionState
  ): Promise<{
    item: ISessionResponse;
    message: string;
  }> {
    const param = {
      _id: id,
      state
    };
    const data: any = await super.callRequest(
      `session/${id}/state`,
      Enum.APIMethod.PUT,
      param
    );
    return data;
  }

  /**
   * Mô tả : Cho sinh viên vào phòng thi
   * @param idSession: id ca thi
   * @param idStudent: id sinh viên cần duyệt
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:02 05/08/2025
   */
  async approveStudent(idSession: string, idStudent: string) {
    const param = {
      _id: idSession,
      studentId: idStudent,
      room: LocalStorage.getItem(LocalStorageKey.refreshToken)
    };
    const data: IApproveStudent = await super.callRequest(
      `session/${idSession}/students/${idStudent}/approve`,
      Enum.APIMethod.PUT,
      param
    );
    return data;
  }

  /**
   * Mô tả : Cập nhật trạng thái student vào thi
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 18:03 15/08/2025
   */
  async approveStudents(
    idSession: string,
    idStudents: Array<string>,
    isApprove = true
  ) {
    const param = {
      id: idSession,
      studentIds: idStudents,
      isApprove
    };
    const data: IApproveStudent = await super.callRequest(
      `session/students/approve`,
      Enum.APIMethod.PUT,
      param
    );
    return data;
  }

  /**
   * Mô tả : Cho sinh viên vào phòng thi
   * @param idSession: id ca thi
   * @param idStudent: id sinh viên cần duyệt
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:02 05/08/2025
   */
  async kickStudent(idSession: string, idStudent: string) {
    const param = {
      _id: idSession,
      studentId: idStudent,
      room: LocalStorage.getItem(LocalStorageKey.refreshToken)
    };
    const data: IApproveStudent = await super.callRequest(
      `session/${idSession}/students/${idStudent}/kick`,
      Enum.APIMethod.PUT,
      param
    );
    return data;
  }

  /**
   * Mô tả : Lấy phòng thi dựa vào mã sinh viên và ca thi
   * @param param:
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:09 07/08/2025
   */
  async getInforStudentSession(
    sessionCode: string,
    studentCode: string,
    ischeck = true
  ) {
    const param = {
      sessionCode,
      studentCode,
      ischeck
    };
    const data: {
      student: IStudent;
      session: ISessionResponse;
    } = await super.callRequest(`session/info`, Enum.APIMethod.POST, param);
    return data;
  }

  /**
   * Mô tả : Cập nhật bài thi
   * @param sessionId: Ca thi
   * @param studentCode : Mã sinh viên
   * @param exam: Bài thi cần cập nhật
   * @param byHand: Nộp bài bằng tay
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:14 09/08/2025
   */
  async saveTest(
    sessionId: string,
    studentCode: string,
    exam: IExamResponse,
    byHand = false
  ) {
    const param = { sessionId, studentCode, exam, byHand };
    const data = await super.callRequest(
      `session/update`,
      Enum.APIMethod.POST,
      param
    );
    return data;
  }

  async exportPoint(sessionId: string) {
    const data = await super.callRequest(`session/point`, Enum.APIMethod.POST, {
      sessionId
    });
    return data;
  }
}

export default new SessionServices();
