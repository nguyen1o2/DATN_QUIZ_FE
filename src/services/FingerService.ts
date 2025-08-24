/* eslint-disable @typescript-eslint/no-unsafe-return */
import axios from "axios";
import IFinger from "src/model/dictionary/FingerResponse";
import BaseServices from "src/services/Services";

class FingerService extends BaseServices {
  /**
   * Mô tả : Lấy thông tin mã vân tahy
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:51 17/08/2025
   */
  async getFinger(timeout = 10000): Promise<{ status: number; data: IFinger }> {
    const endpoint = "https://localhost:8443/SGIFPCapture";
    const stringParam = `Timeout=${timeout}&Quality=50&licstr=&templateFormat=ISO&imageWSQRate=0.75`;
    const data = ((await axios.post(
      endpoint,
      stringParam
    )) as unknown) as Promise<{ status: number; data: IFinger }>;
    return data;
  }

  async matchFinger(
    template1 = "",
    template2 = ""
  ): Promise<{ status: number; data: IFinger }> {
    const endpoint = "https://localhost:8443/SGIMatchScore";
    const stringParam = `template1=${template1}&template2=${template2}&licstr=&templateFormat=ISO`;
    const data = ((await axios.post(
      endpoint,
      stringParam
    )) as unknown) as Promise<{ status: number; data: IFinger }>;
    return data;
  }

  /**
   * Mô tả : Khớp với sinh viên hay là không?
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 09:05 27/08/2025
   */
  async matchFingerStudent(template1 = "", fingerStudent = []) {
    const point = [];
    // for (let index = 0; index < fingerStudent.length; index++) {

    // }
    const finger = fingerStudent[0];
    const data = await this.matchFinger(template1, finger);
    if (data && data.data && data.data.MatchingScore) {
      point.push(data.data.MatchingScore);
    }
    for (let index = 0; index < point.length; index++) {
      const pointDetail = point[index];
      if (pointDetail > 100) return true;
    }
    return false;
  }

  /**
   * Mô tả : Lấy thông tin cần để lưu
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:34 18/08/2025
   */
  getFingerShortHand(fingers: Array<IFinger | null>) {
    const data: Array<IFinger | null> = [{}, {}, {}, {}];
    fingers.forEach((finger, index) => {
      if (!finger) {
        data[index] = null;
      } else {
        const dataMiddle = data[index] as IFinger;
        dataMiddle.BMPBase64 = finger.BMPBase64;
        dataMiddle.ErrorCode = finger.ErrorCode;
        dataMiddle.TemplateBase64 = finger.TemplateBase64;
      }
    });
    return data;
  }
}

export default new FingerService();
