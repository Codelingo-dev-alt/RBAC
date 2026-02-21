import { Form, Input, Button, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../../../shared/services/api';
import useAuthStore from '../../../app/store/authSlice';
import "./style.css";

interface LoginFormValues {
  email: string;
  password: string;
}

const LoginPage = () => {
  const { loginSuccess } = useAuthStore();
  const navigate = useNavigate();

  const onFinish = async (values: LoginFormValues) => {
    try {
      const { data } = await login(values);
      loginSuccess(data);
      message.success('Login successful!');
      navigate("/");
    } catch (err) {
      message.error('Login failed');
      console.log(err);
    }
  };

  return (
    <div className="auth-form-container">
      <h2>Login</h2>
      <Form onFinish={onFinish} layout="vertical">
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true }]}
        >
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>Login</Button>
      </Form>
      <Link to="/sign-up">Do not have an account?</Link>
    </div>
  );
};

export default LoginPage;
