export default interface IResponseLogin {
  accessToken: string;
  refreshToken: string;
  _id: string;
  features: Array<string>;
}
