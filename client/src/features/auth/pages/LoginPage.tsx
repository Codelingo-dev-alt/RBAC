import { Form, Input, Button, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../../../shared/services/api';
import useAuthStore from '../../../app/store/authSlice';

const LoginPage = () => {
  const { loginSuccess } = useAuthStore();
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    try {
      const { data } = await login(values);
      loginSuccess(data);
      message.success('Login successful!');
      navigate("/");
    } catch (err) {
      message.error('Login failed');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '50px auto' }}>
      <h2>Login</h2>
      <Form onFinish={onFinish} layout="vertical">
        <Form.Item label="Email" name="email" rules={[{ required: true }]}><Input /></Form.Item>
        <Form.Item label="Password" name="password" rules={[{ required: true }]}><Input.Password /></Form.Item>
        <Button type="primary" htmlType="submit" block>Login</Button>
      </Form>
      <Link to="/sign-up">Do not have an account?</Link>
    </div>
  );
};

export default LoginPage;
