/* eslint-disable @typescript-eslint/no-unsafe-return */
import BaseServices from "src/services/Services";
import IRole from "src/model/dictionary/Roles";
import Ipagination from "src/model/dictionary/Pagination";
import IFeature from "src/model/dictionary/Features";
import * as Enum from "src/common/enumeration";

type IRoleAll = {
  pagination: Ipagination;
  items: Array<IRole>;
};

class RoleServices extends BaseServices {
  /**
   * Mô tả : Lấy danh sách role
   * @return
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 28/03/2025
   */
  async get(): Promise<IRoleAll> {
    const data: IRoleAll = await super.callRequest("role");
    return data;
  }

  /**
   * Mô tả : Thêm quyền mới
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:34 19/08/2025
   */
  async add(
    name: string,
    features: Array<string>
  ): Promise<{ message: string }> {
    const data = await super.callRequest("role", Enum.APIMethod.POST, {
      name,
      features
    });
    return data;
  }

  /**
   * Mô tả : Thêm quyền mới
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 01:34 19/08/2025
   */
  async update(
    _id: string,
    name: string,
    features: Array<string>
  ): Promise<{ message: string }> {
    const data = await super.callRequest(`role/${_id}`, Enum.APIMethod.PUT, {
      _id,
      name,
      features
    });
    return data;
  }

  /**
   * Mô tả : Lấy danh sách các quyền hạn
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:02 19/08/2025
   */
  async getFeatures() {
    const data: Array<IFeature> = await super.callRequest("role/features");
    return data;
  }

  /**
   * Mô tả : Check tên quyền có hợp lệ hay là không
   * Created by: Nguyễn Văn Nguyên - 2020605636
   * Created date: 00:49 19/08/2025
   */
  async checkNameRole(roleName: string) {
    const data: Array<IFeature> = await super.callRequest(
      "role/check",
      Enum.APIMethod.POST,
      {
        name: roleName
      }
    );
    return data;
  }
}

export default new RoleServices();
