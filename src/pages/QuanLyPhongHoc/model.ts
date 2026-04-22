export enum RoomType {
  LY_THUYET = 'Lý thuyết',
  THUC_HANH = 'Thực hành',
  HOI_TRUONG = 'Hội trường',
}

export interface Classroom {
  id: string;
  name: string;
  capacity: number;
  type: RoomType;
  manager: string;
}

export const MANAGERS = ['Nguyễn Ngọc Linh ', 'Trần văn Qyết ', 'Lê Trung Hoàng ', 'Hoàng Văn Thụ','Cao Văn Hùng ','Đinh Thị Mỹ Hạnh '];
export const STORAGE_KEY = 'ds_phong_hoc';