import { useState } from 'react';
import { Modal, Form, Input, Checkbox, message } from 'antd';
import { createRole } from '../../../shared/services/api';
import { privateRoutes } from '../../../app/router/route';

interface CreateRoleModalProps {
  isVisible: boolean;
  onClose: () => void;
  onRoleCreated?: () => void;
}

const CreateRoleModal = ({ isVisible, onClose, onRoleCreated }: CreateRoleModalProps) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const OPTIONS = [
    ...privateRoutes.filter(r => r.access?.[0]).map(r => ({ label: r.name || r.path, value: r.access![0] })),
    ...privateRoutes.flatMap(r => (r.children || []).map(c => ({ label: c.name, value: c.access?.[0] || "" }))).filter(o => o.value)
  ];

  const handleOk = async () => {
    try {
      setLoading(true);
      const { roleName, permissions } = await form.validateFields();
      await createRole({ name: roleName, permissions });
      message.success("Role created");
      form.resetFields();
      onClose();
      onRoleCreated?.();
    } catch (err) {
      message.error("Failed to create role");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="Create New Role" open={isVisible} onOk={handleOk} onCancel={onClose} confirmLoading={loading} destroyOnHidden>
      <Form form={form} layout="vertical">
        <Form.Item name="roleName" label="Role Name" rules={[{ required: true }]}><Input /></Form.Item>
        <Form.Item name="permissions" label="Permissions"><Checkbox.Group options={OPTIONS} /></Form.Item>
      </Form>
    </Modal>
  );
};

export default CreateRoleModal;
