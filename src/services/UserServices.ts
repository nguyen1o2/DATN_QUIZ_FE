/* eslint-disable @typescript-eslint/no-unsafe-return */
// import Config from "src/config/config";
import BaseServices from "src/services/Services";
import * as Enum from "src/common/enumeration";
import IResponseLogin from "src/model/LoginResponsive";
import Ipagination from "src/model/dictionary/Pagination";
// import ITeacher from "src/model/dictionary/Teacher";
import axios from "axios";
import IUser from "src/model/dictionary/User";
import Constant from "src/common/constant/Constant";
import AddAccountParam from "src/model/dictionary/AddAccountParam";
import IUserUpdate from "src/model/dictionary/UserUpdate";

class UserServices extends BaseServices {
  /**
   * Mô tả: Thực hiện đăng nhập lấy token
   * @param {type} email: Địa chỉ email đăng nhập
   * @param {type} password: Mật khẩu đăng nhập
   * @return true or false
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 03/04/2025
   */
  async login(email: string, password: string): Promise<IResponseLogin | null> {
    const res = await axios.post(`${window.__stteam.Config.API_BE}user/login`, {
      email,
      password
    });
    // eslint-disable-next-line
    if (res) return res.data.data;
    return null;
  }

  /**
   * Mô tả: Kiểm tra có authen được lưu lại hay không
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 04/04/2025
   */
  checkHasAuthen() {
    const token: string | null = super.getToken();
    return token;
  }

  /**
   * Mô tả : Lấy danh sách tài khoản (teacher)
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 17:14 01/08/2025
   */
  async get(
    limit = 9999
  ): Promise<{
    pagination: Ipagination;
    items: Array<IUser>;
  }> {
    const data = await super.callRequest(`user?limit=${limit}`);
    return data;
  }

  /**
   * Mô tả : Hàm check tài khoản email đã tồn tại hay là chưa?
   * @param email : tài khoản email đang ký
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 13:54 15/08/2025
   */
  async check(
    email: string,
    id?: string
  ): Promise<{ status: Enum.httpStatus }> {
    const param: { email: string; _id?: string } = {
      email: `${email}${Constant.suffixEmail}`
    };
    if (id && id.length) {
      param._id = id;
    }
    const data = await super.callRequest(
      `user/check`,
      Enum.APIMethod.POST,
      param
    );
    return data;
  }

  /**
   * Mô tả : Thêm tài khoản
   * @param param : Object đẩy lên để đăng ký tài khoản
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 13:54 15/08/2025
   */
  async update(
    param: IUserUpdate
  ): Promise<{ message: string; status?: Enum.httpStatus }> {
    param.email = `${param.email}${Constant.suffixEmail}`;
    const data = await super.callRequest(
      `user/${param._id}`,
      Enum.APIMethod.PUT,
      param
    );
    return data;
  }

  /**
   * Mô tả : Thêm tài khoản
   * @param param : Object đẩy lên để đăng ký tài khoản
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 13:54 15/08/2025
   */
  async add(
    param: AddAccountParam
  ): Promise<{ message: string; status?: Enum.httpStatus }> {
    param.email = `${param.email}${Constant.suffixEmail}`;
    const data = await super.callRequest(`user`, Enum.APIMethod.POST, param);
    return data;
  }

  /**
   * Mô tả : Kích hoạt / Vô hiệu hóa tài khoản
   * @param value : true: kích hoạt / false: bỏ kích hoạt
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 16:21 15/08/2025
   */
  async active(active: boolean, _id: string): Promise<{message: string}> {
    const data = await super.callRequest(`user/${_id}/active`, Enum.APIMethod.PUT, {
      active,
      _id
    });
    return data;
  }
}

export default new UserServices();
