
import { useEffect, useState } from 'react';
import { Table, message, Tag, Select } from 'antd';
import { getAllUser, updateUser, type User } from '../servers/api';

const AdminPanel = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getAllUser();
      setUsers(res.data);
    } catch (err) {
      message.error("Failed to load users");
      console.log(err)
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId: number, newRole: string) => {
    try {
      await updateUser({ id: userId, role: newRole });
      message.success("Role updated");
      fetchUsers();
    } catch (err) {
      message.error("Failed to update role");
      console.log(err)
    }
  };

  const handlePermissionsChange = async (userId: number, newPermissions: string[]) => {
    try {
      await updateUser({ id: userId, permissions: newPermissions });
      message.success("Permissions updated");
      fetchUsers();
    } catch (err) {
      message.error("Failed to update permissions");
      console.log(err)
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => (
        <Tag color={role === 'admin' ? 'red' : 'blue'}>{role.toUpperCase()}</Tag>
      )
    },
    {
      title: 'Permissions',
      key: 'permissions',
      render: (_: unknown, record: User) => (
        <Select
          mode="multiple"
          style={{ width: 250 }}
          placeholder="Select permissions"
          defaultValue={record.permissions || []}
          onChange={(val) => handlePermissionsChange(record.id, val)}
          options={[
            { value: 'dashboard', label: 'Dashboard' },
            { value: 'user_profile', label: 'Profile' },
            { value: 'admin_panel', label: 'Admin Panel' },
            { value: 'analytics', label: 'Analytics' },
            { value: 'reports', label: 'Reports' }
          ]}
        />
      )
    },
    {
      title: 'Role Action',
      key: 'action',
      render: (_: unknown, record: User) => (
        <Select
          value={record.role}
          style={{ width: 120 }}
          onChange={(val) => handleRoleChange(record.id, val)}
          options={[
            { value: 'user', label: 'User' },
            { value: 'admin', label: 'Admin' }
          ]}
        />
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Panel - User Management</h2>
      <Table
        dataSource={users}
        columns={columns}
        rowKey="id"
        loading={loading}
      />
    </div>
  );
}

export default AdminPanel