import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Select } from 'antd';
import { RoomType, MANAGERS, Classroom } from '@/pages/QuanLyPhongHoc/model';

interface ClassroomFormProps {
  visible: boolean;
  editingRoom: Classroom | null;
  onCancel: () => void;
  onSave: (values: Classroom) => void; 
}

const ClassroomForm: React.FC<ClassroomFormProps> = ({ visible, editingRoom, onCancel, onSave }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      form.setFieldsValue(editingRoom || { capacity: 10 });
    } else {
      form.resetFields();
    }
  }, [visible, editingRoom, form]);

  return (
    <Modal
      title={editingRoom ? 'Chỉnh sửa phòng học' : 'Thêm phòng học mới'}
      visible={visible} // Dùng visible cho Antd v4
      onCancel={onCancel}
      onOk={() => form.submit()}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={onSave}>
        <Form.Item 
          name="id" 
          label="Mã phòng" 
          rules={[{ required: true, message: 'Nhập mã phòng!' }, { max: 10, message: 'Tối đa 10 ký tự!' }]}
        >
          <Input placeholder="PH001" disabled={!!editingRoom} />
        </Form.Item>

        <Form.Item 
          name="name" 
          label="Tên phòng" 
          rules={[{ required: true, message: 'Nhập tên phòng!' }, { max: 50, message: 'Tối đa 50 ký tự!' }]}
        >
          <Input placeholder="Phòng học A1" />
        </Form.Item>

        <Form.Item 
          name="capacity" 
          label="Số chỗ ngồi" 
          rules={[{ required: true, type: 'number', min: 10, max: 200, message: 'Từ 10-200!' }]}
        >
          <InputNumber 
            style={{ width: '100%' }}
            min={10}
            max={200}
            placeholder="Nhập số chỗ ngồi"
          />
        </Form.Item>

        <Form.Item name="type" label="Loại phòng" rules={[{ required: true }]}>
          <Select placeholder="Chọn loại phòng">
            {Object.values(RoomType).map((t) => (
              <Select.Option key={t} value={t}>{t}</Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="manager" label="Người phụ trách" rules={[{ required: true }]}>
          <Select placeholder="Chọn người phụ trách">
            {MANAGERS.map((m) => (
              <Select.Option key={m} value={m}>{m}</Select.Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

// Sửa lỗi render bằng cách export default chuẩn
export default ClassroomForm;