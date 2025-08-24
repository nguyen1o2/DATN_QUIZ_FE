/* eslint-disable @typescript-eslint/no-explicit-any */
import Pagination from 'src/model/services/Pagination';
import IItem from "./Item";

export default interface IResponsiveService {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  items: Array<IItem>;
  pagination: Pagination;
}
