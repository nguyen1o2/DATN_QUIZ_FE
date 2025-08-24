import { Vue, Component } from "vue-property-decorator";
import LoginServices from "src/services/UserServices";
import Constant from "src/common/constant/Constant";
import IResponseLogin from "src/model/LoginResponsive";
import CommonFunction from "src/common/functions/CommonFunction";
import LocalStorage from "src/common/functions/LocalStorage";
import LocalStorageKey from "src/common/constant/LocalStorageKey";

@Component
export default class LoginForm extends Vue {
  private email = "";
  private password = "";

  created() {
    this.autoClearLogin();
  }

  /**
   * Mô tả: Tự động xóa các thông tin lưu khi đăng nhập vào hệ thống
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 03/04/2025
   */
  autoClearLogin() {
    LocalStorage.clearAll();
  }

  /**
   * Mô tả: Thực hiện login vào quản trị
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 03/04/2025
   */
  async login() {
    const email = this.email + Constant.suffixEmail;
    const dataResponse: IResponseLogin | null = await LoginServices.login(
      email,
      this.password
    );
    if (
      dataResponse &&
      dataResponse._id &&
      dataResponse.accessToken &&
      dataResponse.refreshToken
    ) {
      // Khi đăng nhập thành công, tiến hành lưu localStorage
      LocalStorage.setItem(LocalStorageKey.token, dataResponse.accessToken);
      LocalStorage.setItem(
        LocalStorageKey.features,
        JSON.stringify(dataResponse.features)
      );
      // LocalStorage.setItem(LocalStorageKey.roles, dataResponse.roles);
      LocalStorage.setItem(
        LocalStorageKey.refreshToken,
        dataResponse.refreshToken
      );
      LocalStorage.setItem(LocalStorageKey.userID, dataResponse._id);
      // LocalStorage.setItem(
      //   LocalStorageKey.refreshToken,
      //   dataResponse.refreshToken
      // );
      CommonFunction.showNotify("Đăng nhập thành công");
      // eslint-disable-next-line @typescript-eslint/no-misused-promises
      setTimeout(async () => {
        await this.$router.push({
          name: "admin"
        });
      }, 500);
    } else {
      CommonFunction.showNotify(
        "Tài khoản mật khẩu không chính xác",
        "negative"
      );
    }
  }
}
