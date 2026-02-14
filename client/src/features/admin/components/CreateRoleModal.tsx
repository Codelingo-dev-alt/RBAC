import React from 'react';
import { Modal, Form, Input, Checkbox, message } from 'antd';
import { createRole } from '../../../shared/services/api';

interface Props {
  isVisible: boolean;
  onClose: () => void;
  onRoleCreated?: () => void;
}

const CreateRoleModal: React.FC<Props> = ({ isVisible, onClose, onRoleCreated }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);

  const pagePermissions = [
    { label: 'Admin Page', value: 'admin_page' },
    { label: 'Dashboard', value: 'dashboard_page' },
  ];

  const tabPermissions = [
    { label: 'View Admin Panel Tab', value: 'admin_panel_tab' },
    { label: 'View Management Tab', value: 'management_tab' },
    { label: 'View Reports Tab', value: 'reports_tab' },
  ];

  const handleOk = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();

      const allPermissions = [
        ...(values.pagePermissions || []),
        ...(values.tabPermissions || []),
      ];

      await createRole({
        name: values.roleName,
        permissions: allPermissions,
      });

      message.success(`Role "${values.roleName}" created successfully!`);

      form.resetFields();
      onClose();

      if (onRoleCreated) {
        onRoleCreated();
      }
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response?: { data?: { error?: string } } };
        if (axiosError.response?.data?.error) {
          message.error(axiosError.response.data.error);
        } else {
          message.error('Failed to create role');
        }
      } else if (error && typeof error === 'object' && 'errorFields' in error) {
        message.error('Please fill in all required fields');
      } else {
        message.error('Failed to create role');
      }
      console.error('Error creating role:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="Create New Role"
      open={isVisible}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Create"
      confirmLoading={loading}
      destroyOnHidden
    >
      <Form
        form={form}
        layout="vertical"
        name="role_form"
        initialValues={{ pagePermissions: [], tabPermissions: [] }}
      >
        <Form.Item
          name="roleName"
          label="Role Name"
          rules={[{ required: true, message: 'Please enter the role name!' }]}
        >
          <Input placeholder="e.g. Manager, Editor, Viewer" />
        </Form.Item>

        <Form.Item
          name="pagePermissions"
          label="Page Access Permissions"
        >
          <Checkbox.Group options={pagePermissions} />
        </Form.Item>

        <Form.Item
          name="tabPermissions"
          label="Tab Access Permissions"
        >
          <Checkbox.Group options={tabPermissions} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CreateRoleModal;
