import { useState, useEffect } from 'react';
import { Table, Button, message, Popconfirm, Tag } from 'antd';
import { getAllUser, deleteUser, type User } from '../../../shared/services/api';
import { getAllRoles, deleteRole, type Role } from '../../../shared/services/api';
import useAuthStore from '../../../app/store/authSlice';

const Analytics = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [roles, setRoles] = useState<Role[]>([]);
    const [loading, setLoading] = useState(false);
    const currentUser = useAuthStore((state) => state.user);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [usersRes, rolesRes] = await Promise.all([
                getAllUser(),
                getAllRoles()
            ]);

            const filteredData = usersRes.data.filter((user: User) => {
                if (currentUser?.role === "admin") {
                    return user.role !== "superadmin" && user.role !== "admin";
                }
                if (currentUser?.role === "superadmin") {
                    return currentUser.role
                }
                return true;
            });

            console.log(filteredData);

            setUsers(filteredData);
            setRoles(rolesRes.data);
        } catch (error) {
            message.error("Failed to load data");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (userId: number) => {
        try {
            await deleteUser(userId);
            message.success("User deleted successfully");
            fetchData();
        } catch (error) {
            message.error("Failed to delete user");
            console.error(error);
        }
    };

    const handleDeleteRole = async (roleId: string) => {
        try {
            await deleteRole(roleId);
            console.log(roleId);
            message.success("Role deleted successfully");
            fetchData();
        } catch (error) {
            message.error("Failed to delete role");
            console.error(error);
        }
    };

    const userColumns = [
        { title: 'ID', dataIndex: 'id', key: 'id' },
        { title: 'Name', dataIndex: 'name', key: 'name' },
        { title: 'Email', dataIndex: 'email', key: 'email' },
        {
            title: 'Role',
            dataIndex: 'role',
            key: 'role',
            render: (role: string) => (
                <Tag color={role === 'admin' || role === "superadmin" ? 'red' : 'blue'}>
                    {role.toUpperCase()}
                </Tag>
            )
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: unknown, record: User) => (
                <Popconfirm
                    title="Are you sure you want to delete this user?"
                    onConfirm={() => handleDeleteUser(record.id)}
                    okText="Yes"
                    cancelText="No"
                >
                    <Button type="primary" danger>
                        Delete
                    </Button>
                </Popconfirm>
            )
        }
    ];

    const roleColumns = [
        { title: 'ID', dataIndex: 'id', key: 'id' },
        { title: 'Name', dataIndex: 'name', key: 'name' },
        {
            title: 'Permissions',
            dataIndex: 'permissions',
            key: 'permissions',
            render: (permissions: string[]) => (
                <div>
                    {permissions.map(perm => (
                        <Tag key={perm} style={{ margin: '2px' }}>
                            {perm}

                        </Tag>
                    ))}
                </div>
            )
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: unknown, record: Role) => (
                <Popconfirm
                    title="Are you sure you want to delete this role?"
                    onConfirm={() => handleDeleteRole(record.id)}
                    disabled={record.isSystem}
                    okText="Yes"
                    cancelText="No"
                >
                    <Button
                        type="primary"
                        danger
                        disabled={record.isSystem}
                        title={record.isSystem ? "Cannot delete system roles" : ""}
                    >
                        Delete
                    </Button>
                </Popconfirm>
            )
        }
    ];

    return (
        <div style={{ padding: 20 }}>
            <h2>Users & Roles Management</h2>

            <div style={{ marginBottom: 40 }}>
                <h3>Users</h3>
                <Table
                    dataSource={users}
                    columns={userColumns}
                    rowKey="id"
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                />
            </div>

            <div>
                <h3>Roles</h3>
                <Table
                    dataSource={roles}
                    columns={roleColumns}
                    rowKey="id"
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                />
            </div>
        </div>
    )
}

export default Analytics;
