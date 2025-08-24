import Constant from "src/common/constant/Constant";
const STSession = {
  /**
   * Mô tả: Lưu vào session
   * @param {string} key: Tên key muốn lưu
   * @param {string} value: Giá trị muốn lưu đi với key
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01/04/2025
   */
  setItem(key: string, value: string) {
    sessionStorage.setItem(Constant.prefix + key, value);
  },
  /**
   * Mô tả: Lấy thông tin từ session
   * @param {string} key: Key muốn lấy từ localstorage
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01/04/2025
   */
  getItem(key: string) {
    const data = sessionStorage.getItem(Constant.prefix + key);
    return data;
  },

  /**
   * Mô tả: Xóa toàn bộ session
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 03/04/2025
   */
  clearAll() {
    sessionStorage.clear();
  }
};

export default STSession;
