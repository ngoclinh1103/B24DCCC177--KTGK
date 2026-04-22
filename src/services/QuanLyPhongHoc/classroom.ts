import { Classroom, STORAGE_KEY } from '@/pages/QuanLyPhongHoc/model';

export const ClassroomService = {
  getRooms: (): Classroom[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveRooms: (rooms: Classroom[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rooms));
  },

  checkDuplicate: (id: string, name: string, excludeId?: string) => {
    const rooms = ClassroomService.getRooms();
    return rooms.some(r => (r.id === id || r.name === name) && r.id !== excludeId);
  }
};