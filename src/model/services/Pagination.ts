/**
 * Mô tả: Interface Pagination trả về từ service
 * Created by: Nguyễn Văn Nguyên - 2020605636
 * Created date: 02/04/2025
 */
export default interface Pagination{
    page: number;
    limit: number,
    start: number;
    end: number;
    total: number;
}
