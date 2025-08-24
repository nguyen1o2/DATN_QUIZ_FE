// import Constant from "../constant/Constant";
// import LocalStorageKey from "../constant/LocalStorageKey";
// import LocalStorage from "./LocalStorage";
import { Notify } from "quasar";
import LocalStorageKey from "../constant/LocalStorageKey";
import LocalStorage from "./LocalStorage";

const CommonFunction = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  showNotify(message = "", color = "positive", position: any = "top-right") {
    Notify.create({
      color,
      message,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      position
    });
  },

  showErrorService(e: string) {
    if (e) {
      this.showNotify(e, "negative");
    } else {
      this.showNotify("Lỗi không kết nối tới máy chủ!", "negative");
    }
  },

  /**
   * Mô tả: Format date
   * @param {Date} date: Đối tượng thời gian
   * @return {string} Data đã format
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 03/04/2025
   */
  formatDate(date: Date | string, formatDate = "d/m/y h:i:s"): string {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    if (typeof date !== "object") return date;
    if (!date) return "";
    const day =
      date.getDate() < 10
        ? `0${date.getDate().toString()}`
        : date.getDate().toString();
    const month =
      date.getMonth() + 1 < 10
        ? `0${(date.getMonth() + 1).toString()}`
        : (date.getMonth() + 1).toString();
    const year = date.getFullYear().toString();
    const hour = date.getHours().toString();
    const minutes = date.getMinutes().toString();
    const second = date.getSeconds().toString();

    formatDate = formatDate.replace("d", day);
    formatDate = formatDate.replace("m", month);
    formatDate = formatDate.replace("y", year);
    formatDate = formatDate.replace("h", hour);
    formatDate = formatDate.replace("i", minutes);
    formatDate = formatDate.replace("s", second);

    return formatDate;
  },
  /**
   * Mô tả : Xóa reference
   * @param data: Dữ liệu cần xóa reference
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 21:40 11/07/2025
   */
  removeReferenceObject(data: any) {
    try {
      // eslint-disable-next-line
      return JSON.parse(JSON.stringify(data));
    } catch (error) {
      console.log(error);
    }
  },

  /**
   * Mô tả : Tạo mã unique
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:17 13/07/2025
   */
  createUniqueID(): string {
    return (
      "_" +
      Math.random()
        .toString(36)
        .substr(2, 9)
    );
  },

  /**
   * Mô tả : Xóa bỏ thẻ html
   * @param html chuỗi cần xóa html
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 02:09 15/07/2025
   */
  stripHtml(html = "") {
    return html.replace(/<[^>]*>?/gm, "");
  },

  /**
   * Mô tả : Kiểm tra object có trống hay không
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:30 01/08/2025
   */
  isEmptyObject(obj: any) {
    for (const prop in obj) {
      // eslint-disable-next-line
      if (obj.hasOwnProperty(prop)) {
        return false;
      }
    }

    return JSON.stringify(obj) === JSON.stringify({});
  },
  /**
   * Mô tả : Xác định xem có phải role cần check hay là không?
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 22:56 22/08/2025
   */
  isRole(featureName: string) {
    const listCurrentRole = LocalStorage.getItem(LocalStorageKey.features);
    if (listCurrentRole && listCurrentRole.length) {
      const arrfeatureName = JSON.parse(listCurrentRole) as Array<string>;
      return arrfeatureName.includes(featureName);
    }
    return false;
  }
};

export default CommonFunction;
