/* eslint-disable no-unused-vars */
export enum httpStatus {
  ok = 200,
  created = 201,
  accepted = 202,
  bad = 400,
  unauthorized = 401,
  notFound = 404,
  notAllowed = 405,
  conflict = 409
}

export enum ErrorCode {
  duplicate = 11000
}

/**
 * Mô tả: Method gọi API
 * Created by: Nguyễn Văn Nguyên - 2020605636
 * Created date: 04/04/2025
 */
export enum APIMethod {
  GET = 1,
  POST = 2,
  DELETE = 3,
  PUT = 4
}

export enum EditMode {
  none = 0,
  add = 1,
  edit = 2,
  delete = 3
}

export enum SessionState {
  waiting = 2, // Chờ thi
  prepare = 3, // Chuẩn bị thi
  doing = 4, // Đang thi
  complete = 5 // Hoàn thành
}

export enum DeleteMode {
  all = 1,
  one = 2
}
