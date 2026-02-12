
import { useEffect, useState, useCallback } from 'react';
import { Table, message, Tag, Select } from 'antd';
import { getAllUser, updateUser, getAllRoles, type User, type Role } from '../../services/api';
import useAuthStore from '../../store/authSlice';


const AdminPanel = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);
  const currentUser = useAuthStore((state) => state.user);

  const fetchRoles = useCallback(async () => {
    try {
      const res = await getAllRoles();
      setRoles(res.data);
    } catch (err) {
      message.error("Failed to load roles");
      console.error(err);
    }
  }, []);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAllUser();
      const filteredData = res.data.filter((user: User) => {
        if (currentUser?.role === "admin") {
          return user.role !== "superadmin" && user.role !== "admin";
        }
        if (currentUser?.role === "superadmin") {
          return user.id !== Number(currentUser.id);
        }
        return true;
      });

      setUsers(filteredData);
    } catch (err) {
      message.error("Failed to load users");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([fetchUsers(), fetchRoles()]);
    };
    fetchData();

    const handleRoleCreated = () => {
      fetchRoles();
    };

    window.addEventListener('roleCreated', handleRoleCreated);

    return () => {
      window.removeEventListener('roleCreated', handleRoleCreated);
    };
  }, [fetchUsers, fetchRoles]);

  const handleRoleChange = async (userId: number, newRole: string) => {
    try {
      const selectedRole = roles.find(r => r.id === newRole);
      
      if (newRole === "user") {
        await updateUser({
          id: userId,
          role: newRole,
          permissions: [],
          pages: ["dashboard"]
        });
      } else if (selectedRole) {
        await updateUser({
          id: userId,
          role: newRole,
          permissions: selectedRole.permissions,
          pages: selectedRole.permissions.includes('admin_page') ? ['admin_panel'] : ['dashboard']
        });
      }
      message.success("Role updated");
      fetchUsers();
    } catch (err) {
      message.error("Failed to update role");
      console.log(err)
    }
  };

  const handlePagesChange = async (userId: number, newPagesChange: string[]) => {
    try {
      await updateUser({ id: userId, pages: newPagesChange });
      message.success("Pages updated");
      fetchUsers();
    } catch (err) {
      message.error("Failed to update pages");
      console.log(err)
    }
  };

  const handleTabsChange = async (userId: number, newTabsChange: string[]) => {
    try {
      await updateUser({ id: userId, permissions: newTabsChange });
      message.success("Tabs updated");
      fetchUsers();
    } catch (err) {
      message.error("Failed to update tabs");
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
        <Tag color={role === 'admin' || role === "superadmin" ? 'red' : 'blue'}>{role.toUpperCase()}</Tag>
      )
    },

    {
      title: 'Pages',
      key: 'Pages',
      render: (_: unknown, record: User) => (
        <Select
          mode="multiple"
          style={{ width: 250 }}
          placeholder="Select pages"
          defaultValue={record.pages || []}
          onChange={(val) => handlePagesChange(record.id, val)}
          options={[
            { value: 'admin_page', label: 'Admin Page' },
            { value: 'products', label: 'Products' },
            { value: 'dashboard', label: 'Dashboard' },
          ]}
        />
      )
    },
    {
      title: 'Tabs',
      key: 'Tabs',
      render: (_: unknown, record: User) => (
        <Select
          mode="multiple"
          style={{ width: 250 }}
          placeholder="Select tabs"
          defaultValue={record.permissions || []}
          onChange={(val) => handleTabsChange(record.id, val)}
          options={[
            { value: 'admin_panel', label: 'Admin Panel' },
            { value: 'analytics', label: 'Analytics' },
            { value: 'reports', label: 'Reports' },
          ]}
        />
      )
    },
    {
      title: 'Role Action',
      key: 'action',
      render: (_: unknown, record: User) => {
        let availableRoles = roles;
        
        if (currentUser?.role === "admin") {
          availableRoles = roles.filter(r => r.id !== "superadmin");
        }
        
        return (
          <Select
            value={record.role}
            style={{ width: 120 }}
            onChange={(val) => handleRoleChange(record.id, val)}
            options={availableRoles.map(role => ({
              value: role.id,
              label: role.name
            }))}
          />
        );
      },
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