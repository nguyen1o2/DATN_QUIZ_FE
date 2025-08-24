/* eslint-disable */
import BaseServices from "src/services/Services";

class ExcelService extends BaseServices {
  /**
   * Mô tả : Download file excel frim base64
   * @param
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:22 19/08/2025
   */
  dowloadFile(data: string) {
    const myBlob = new Blob([this.s2ab(atob(data))], {
      type: "application/vnd.ms-excel"
    });
    const url = window.URL.createObjectURL(myBlob);
    const a = document.createElement("a");
    document.body.appendChild(a);
    a.href = url;
    a.download = "newfile.xls";
    a.click();
  }

  s2ab(s: string) {
    const buf = new ArrayBuffer(s.length);
    const view = new Uint8Array(buf);
    for (let i = 0; i !== s.length; ++i) view[i] = s.charCodeAt(i) & 0xff;
    return buf;
  }
}

export default new ExcelService();
