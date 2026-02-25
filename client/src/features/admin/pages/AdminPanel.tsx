import { useState } from 'react';
import { Table, message, Select, Tag, Popconfirm, Button, Modal, Form, Input } from 'antd';
import { useUsers, useRoles, updateUser, deleteUser, createUser, type User } from '../../../shared/services/api';
import useAuthStore from '../../../app/store/authSlice';
import { FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { useQueryClient } from '@tanstack/react-query';
import "./style.css";

type UserFormValues = Partial<User> & { password?: string; role?: string };

const AdminPanel = () => {

  const queryClient = useQueryClient();
  const { data: users = [], isLoading: usersLoading } = useUsers();
  const { data: roles = [], isLoading: rolesLoading } = useRoles();
  const currentUser = useAuthStore((state) => state.user);
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [form] = Form.useForm();

  const canAction = (target: User) => {
    if (currentUser?.role === 'superadmin') return true;
    return currentUser?.role === 'admin' && target.role !== 'admin' && target.role !== 'superadmin';
  };

  const handleRoleChange = async (userId: number, roleId: string) => {
    try {
      const role = roles.find(r => r.id === roleId);
      if (!role && roleId !== 'user') return;
      const pages = role?.permissions?.filter((permission) => permission.endsWith("_page")) || ["dashboard_page"];

      await updateUser({
        id: userId,
        role: roleId,
        permissions: role?.permissions || [],
        pages
      });
      message.success("Role updated");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    } catch (err) {
      message.error("Update failed");
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteUser(id);
      message.success("Deleted");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    } catch (err) {
      message.error("Delete failed");
      console.error(err);
    }
  };

  const handleSubmit = async (values: UserFormValues) => {
    try {
      if (editingUser) {
        await updateUser({ id: editingUser.id, ...values });
        message.success("Updated");
      } else {
        const selectedRole = roles.find((role) => role.id === values.role) || roles.find((role) => role.id === "user");
        if (!selectedRole) {
          message.error("User role is not configured");
          return;
        }
        const rolePermissions = selectedRole.permissions || [];
        const rolePages = rolePermissions.filter((permission) => permission.endsWith("_page"));

        await createUser({
          ...values,
          role: selectedRole.id,
          permissions: rolePermissions,
          pages: rolePages.length ? rolePages : ["dashboard_page"],
        });
        message.success("Created");
      }
      setModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ["users"] });
    } catch (err: any) {
      const apiMessage = err?.response?.data?.error;
      message.error(apiMessage || "Operation failed");
      console.error(err);
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Name', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    {
      title: 'Role',
      dataIndex: 'role',
      render: (role: string) => <Tag color={['admin', 'superadmin'].includes(role) ? 'red' : 'blue'}>{role.toUpperCase()}</Tag>
    },
    {
      title: 'Role Action',
      render: (_: unknown, record: User) => (
        <Select
          value={record.role}
          className="role-select"
          onChange={(val) => handleRoleChange(record.id, val)}
          disabled={!canAction(record)}
          options={roles
            .filter(r => currentUser?.role === 'superadmin' || !['admin', 'superadmin'].includes(r.id))
            .map(r => ({ value: r.id, label: r.name }))}
        />
      ),
    },
    {
      title: "Actions",
      render: (_: unknown, record: User) => (
        <div className="action-buttons-container">
          <Popconfirm title="Delete?" onConfirm={() => handleDelete(record.id)} disabled={!canAction(record)}>
            <Button type="text" danger icon={<FaRegTrashAlt />} disabled={!canAction(record)} />
          </Popconfirm>
          <Button type="text" icon={<FaEdit />} disabled={!canAction(record)} onClick={() => {
            setEditingUser(record);
            form.setFieldsValue(record);
            setModalOpen(true);
          }} />
        </div>
      )
    }
  ];

  return (
    <div className="admin-panel-container">
      <div className="admin-panel-header">
        <h2>User Management</h2>
        <Button type="primary" onClick={() => { setEditingUser(null); form.resetFields(); setModalOpen(true); }}>
          Add New User
        </Button>
      </div>
      <Table dataSource={users} columns={columns} rowKey="id" loading={usersLoading || rolesLoading} />
      <Modal title={editingUser ? "Edit User" : "Add User"} open={isModalOpen} onOk={form.submit} onCancel={() => setModalOpen(false)}>
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: 'email' }]}
          >
            <Input />
          </Form.Item>
          {!editingUser && (
            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true }]}
            >
              <Input.Password />
            </Form.Item>
          )}
          {!editingUser && (
            <Form.Item
              name="role"
              label="Role"
              initialValue="user"
              rules={[{ required: true }]}
            >
              <Select
                options={roles
                  .filter((role) => currentUser?.role === "superadmin" || !["admin", "superadmin"].includes(role.id))
                  .map((role) => ({ value: role.id, label: role.name }))}
              />
            </Form.Item>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default AdminPanel;
