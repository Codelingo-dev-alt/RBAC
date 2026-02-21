import { Table, Tag } from 'antd';
import { useUsers, type User } from '../../../shared/services/api';
import "./style.css";

const Dashboard = () => {
  const { data: users = [], isLoading } = useUsers();

  const columns = [
    { 
      title: 'Name', 
      dataIndex: 'name', 
      sorter: (a: User, b: User) => a.name.localeCompare(b.name) 
    },
    { 
      title: 'Email', 
      dataIndex: 'email' 
    },
    { 
      title: 'Role', 
      dataIndex: 'role', 
      render: (role: string) => <Tag color={['admin', 'superadmin'].includes(role) ? 'volcano' : 'blue'}>{role.toUpperCase()}</Tag> 
    }
  ];

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <Table rowKey="id" dataSource={users} columns={columns} loading={isLoading} />
    </div>
  );
};

export default Dashboard;
