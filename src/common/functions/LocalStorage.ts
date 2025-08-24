import Constant from "src/common/constant/Constant";
const LocalStorage = {
  /**
   * Mô tả: Lưu vào trong index DB
   * @param {string} key: Tên key muốn lưu
   * @param {string} value: Giá trị muốn lưu đi với key
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01/04/2025
   */
  setItem(key: string, value: string) {
    localStorage.setItem(Constant.prefix + key, value);
  },
  /**
   * Mô tả: Lấy thông tin từ local Storage
   * @param {string} key: Key muốn lấy từ localstorage
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01/04/2025
   */
  getItem(key: string) {
    const data = localStorage.getItem(Constant.prefix + key);
    return data;
  },

  /**
   * Mô tả: Xóa toàn bộ locaStorage
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 03/04/2025
   */
  clearAll() {
    localStorage.clear();
  }
};

export default LocalStorage;
