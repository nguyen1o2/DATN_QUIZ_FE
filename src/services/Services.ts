/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-explicit-any */
import LocalStorageKey from "src/common/constant/LocalStorageKey";
import LocalStorage from "src/common/functions/LocalStorage";
import axios, { AxiosRequestConfig } from "axios";
import * as Enum from "src/common/enumeration";
import CommonFunction from "src/common/functions/CommonFunction";
import { Router } from "src/router";

export default class BaseServices {
  /**
   * Mô tả: Lấy token từ Localstorage
   * @return Authen từ localstorage
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01/04/2025
   */
  getToken() {
    const token = LocalStorage.getItem(LocalStorageKey.token);
    if (token) return token;
    return null;
  }

  /**
   * Mô tả: Hàm lấy thông tin, cấu hình service
   * @param {type} param1: Mô tả
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01/04/2025
   */
  getConfig(isUpload = false) {
    let token = this.getToken();
    token = token || "";
    if (token && token.length) {
      const headers: Record<string, string> = {
        Authorization: `Bearer ${token}`
      };
      if (isUpload) {
        headers["Content-Type"] = "multipart/form-data";
      }
      return { headers } as AxiosRequestConfig;
    }
    return {};
  }

  /**
   * Mô tả: Hàm chung xử lý gọi Axios
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 04/04/2025
   */
  async callRequest(
    endpoint = "",
    method: Enum.APIMethod = Enum.APIMethod.GET,
    params = {},
    showMessage = true,
    isUpload = false
  ): Promise<any> {
    try {
      const url = `${window.__stteam.Config.API_BE}${endpoint}`;
      let res = null;
      if (method === Enum.APIMethod.GET) {
        res = await axios.get(url, this.getConfig(isUpload));
      }

      if (method === Enum.APIMethod.POST) {
        res = await axios.post(url, params, this.getConfig(isUpload));
      }

      if (method === Enum.APIMethod.DELETE) {
        const config = Object.assign(this.getConfig(isUpload), {
          data: params
        });
        res = await axios.delete(url, config);
      }

      if (method === Enum.APIMethod.PUT) {
        res = await axios.put(url, params, this.getConfig(isUpload));
      }

      if (res && res.status === Enum.httpStatus.ok) {
        if (res && res.data && res.data.data) {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-return
          return res.data.data;
        } else {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-return
          return res.data;
        }
      }
      return null;
    } catch (error : any) {
      if (
        error.response &&
        error.response.status === Enum.httpStatus.unauthorized
      ) {
        CommonFunction.showErrorService(
          "Bạn đã hết thời gian truy cập, vui lòng đăng nhập lại!"
        );
        await Router.push({
          name: "admin-login"
        });
        return;
      }
      if (
        error.response &&
        error.response.status === Enum.httpStatus.conflict
      ) {
        // eslint-disable-next-line
        return error.response.status;
      }
      if (error.response && error.response.status === Enum.httpStatus.bad) {
        // eslint-disable-next-line
        return error.response;
      }
      if (
        error.response &&
        error.response.status === Enum.httpStatus.notAllowed
      ) {
        // eslint-disable-next-line
        return error.response;
      }
      if (showMessage) CommonFunction.showErrorService("Đã có lỗi xảy ra");
    }
  }
}
