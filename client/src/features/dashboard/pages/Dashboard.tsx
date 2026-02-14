import { Table, Tag, type TableProps } from 'antd';
import { useFetchUser } from '../../../shared/services/api';

interface UserType {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'editor';
  password?: string;
  permissions: string[];
}

const Dashboard = () => {
  const { data, isLoading } = useFetchUser();
  const users = data?.data || [];

  const columns: TableProps<UserType>['columns'] = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role) => (
        <Tag color={role === 'admin' || role === 'superadmin'? 'volcano' : 'blue'} key={role}>
          {role.toUpperCase()}
        </Tag>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>
      <Table rowKey="id" dataSource={users} columns={columns} loading={isLoading} />
    </div>
  )
}


export default Dashboard
