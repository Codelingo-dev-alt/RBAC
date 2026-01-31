import { useEffect, useState } from 'react';
import { Card, Button, message } from 'antd';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getProfile, type User } from '../servers/api';
import { logout } from '../store/authSlice';
import { routes } from '../constant/routes';

const UserProfile = () => {
  const [user, setUser] = useState<User | null>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    getProfile()
      .then(res => setUser(res.data))
      .catch(() => message.error('Failed to load profile'));
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate(routes.LOGIN);
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <Card title="User Profile">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        <Button danger onClick={handleLogout}>Logout</Button>
      </Card>
    </div>
  );
}

export default UserProfile;