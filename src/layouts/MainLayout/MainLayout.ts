import Constant from "src/common/constant/Constant";
import LocalStorage from "src/common/functions/LocalStorage";
import UserServices from "src/services/UserServices";
import { Vue, Component } from "vue-property-decorator";

@Component({})
export default class MainLayout extends Vue {
  // Khai báo param
  private left = false;
  private iconSize = "sm";

  async created() {
    console.log(this.$route.name);
    await this.hasAuthen();
  }

  async hasAuthen() {
    const token: string | null = UserServices.checkHasAuthen();
    if (!token) {
      await this.$router.push({
        name: "admin-login"
      });
    }
  }

  /**
   * Mô tả : Chuyển router link
   * @param {string} name: Tên router muốn chuyển
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 28/03/2025
   */
  async goToLink(name: string) {
    if (this.$route.name === name) return;
    await this.$router.push({
      name: name
    });
  }

  /**
   * Mô tả : Logout khỏi hệ thống
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 12:39 17/08/2025
   */
  logout() {
    LocalStorage.clearAll();
    // eslint-disable-next-line
    this.$router.push({
      name: Constant.router.adminLogin.name
    });
  }

  /**
   * Mô tả : Truy cập tới panel xác định
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 23:07 22/08/2025
   */
  gotoManage(name: string) {
    // eslint-disable-next-line
    this.goToLink(name);
  }
}
