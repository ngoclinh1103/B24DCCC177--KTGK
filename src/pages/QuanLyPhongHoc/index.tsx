import React, { useState, useEffect } from 'react';
import { Table, Button, Input, Select, Space, Modal, message, Card, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { ClassroomService } from '@/services/QuanLyPhongHoc/classroom';
import ClassroomForm from '@/components/ClassroomForm';
import { RoomType, Classroom, MANAGERS } from './model';

const QuanLyPhongHoc: React.FC = () => {
  const [rooms, setRooms] = useState<Classroom[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Classroom | null>(null);
  
  // States phục vụ bộ lọc
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<RoomType | undefined>();
  const [filterManager, setFilterManager] = useState<string | undefined>();

  useEffect(() => {
    const data = ClassroomService.getRooms();
    setRooms(data || []);
  }, []);

  const handleOpenModal = (record?: Classroom) => {
    setEditingRoom(record || null);
    setIsModalVisible(true);
  };

  const handleSave = (values: Classroom) => {
    if (ClassroomService.checkDuplicate(values.id, values.name, editingRoom?.id)) {
      message.error('Mã phòng hoặc tên phòng đã tồn tại!');
      return;
    }
    const currentRooms = ClassroomService.getRooms();
    const updatedData = editingRoom 
      ? currentRooms.map(r => (r.id === editingRoom.id ? values : r))
      : [...currentRooms, values];

    ClassroomService.saveRooms(updatedData);
    setRooms(updatedData);
    setIsModalVisible(false);
    message.success('Lưu thành công!');
  };

  const handleDelete = (record: Classroom) => {
    if (record.capacity >= 30) {
      message.error('Chỉ được xóa phòng dưới 30 chỗ!');
      return;
    }
    Modal.confirm({
      title: `Xác nhận xóa phòng ${record.name}?`,
      onOk: () => {
        const newData = rooms.filter(item => item.id !== record.id);
        setRooms(newData);
        ClassroomService.saveRooms(newData);
        message.success('Xóa thành công!');
      },
    });
  };

  // Logic Lọc và Sắp xếp dữ liệu
  const displayData = (rooms || [])
    .filter(r => {
      const matchSearch = (r.id?.toLowerCase().includes(search.toLowerCase()) || 
                           r.name?.toLowerCase().includes(search.toLowerCase()));
      const matchType = !filterType || r.type === filterType;
      const matchManager = !filterManager || r.manager === filterManager;
      return matchSearch && matchType && matchManager;
    })
    // Tự động sắp xếp theo số chỗ ngồi tăng dần ngay khi hiển thị
    .sort((a, b) => a.capacity - b.capacity);

  const columns = [
    { 
      title: 'Mã phòng', 
      dataIndex: 'id', 
      key: 'id',
      width: '12%' 
    },
    { 
      title: 'Tên phòng', 
      dataIndex: 'name', 
      key: 'name' 
    },
    { 
      title: 'Số chỗ', 
      dataIndex: 'capacity', 
      key: 'capacity',
      // Thêm sorter để người dùng có thể bấm vào tiêu đề cột để sắp xếp lại
      sorter: (a: Classroom, b: Classroom) => a.capacity - b.capacity,
      render: (val: number) => <b>{val}</b>,
      width: '12%'
    },
    { 
      title: 'Loại phòng', 
      dataIndex: 'type', 
      key: 'type',
      render: (v: RoomType) => {
        let color = 'blue';
        if (v === RoomType.THUC_HANH) color = 'green';
        else if (v === RoomType.HOI_TRUONG) color = 'volcano';
        return <Tag color={color}>{v}</Tag>;

      }
    },
    { 
      title: 'Người phụ trách', 
      dataIndex: 'manager', 
      key: 'manager' 
    },
    {
      title: 'Hành động',
      key: 'action',
      width: '12%',
      render: (_: any, record: Classroom) => (
        <Space>
          <Button type="text" icon={<EditOutlined style={{color: '#1890ff'}} />} onClick={() => handleOpenModal(record)} />
          <Button type="text" danger icon={<DeleteOutlined />} onClick={() => handleDelete(record)} />
        </Space>
      ),
    },
  ];

  return (
    <Card title="HỆ THỐNG QUẢN LÝ PHÒNG HỌC" style={{ margin: 20 }}>
      <Space wrap style={{ marginBottom: 16, width: '100%', justifyContent: 'space-between' }}>
        <Space wrap>
          <Input
            placeholder="Tìm mã hoặc tên..."
            prefix={<SearchOutlined />}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 200 }}
          />

          <Select 
            placeholder="Lọc loại phòng" 
            style={{ width: 160 }} 
            allowClear 
            onChange={(val) => setFilterType(val)}
          >
            {RoomType && Object.values(RoomType).map(t => (
              <Select.Option key={t} value={t}>{t}</Select.Option>
            ))}
          </Select>

          <Select 
            placeholder="Lọc người phụ trách" 
            style={{ width: 180 }} 
            allowClear 
            onChange={(val) => setFilterManager(val)}
          >
            {MANAGERS && MANAGERS.map(m => (
              <Select.Option key={m} value={m}>{m}</Select.Option>
            ))}
          </Select>
        </Space>

        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()} size="large">
          Thêm phòng mới
        </Button>
      </Space>

      <Table 
        columns={columns} 
        dataSource={displayData} 
        rowKey="id" 
        bordered 
        pagination={{ pageSize: 10 }}
      />

      <ClassroomForm 
        visible={isModalVisible} 
        editingRoom={editingRoom} 
        onCancel={() => setIsModalVisible(false)} 
        onSave={handleSave} 
      />
    </Card>
  );
};

export default QuanLyPhongHoc;