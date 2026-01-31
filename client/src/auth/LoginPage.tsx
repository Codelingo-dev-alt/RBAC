import { Form, Input, Button, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../servers/api';
import { loginSuccess } from '../store/authSlice';
import { routes } from '../constant/routes';

interface LoginFormValues {
  email: string;
  password: string;
}

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onFinish = async (values: LoginFormValues) => {
    try {
      const res = await login(values);
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      message.success('Login successful!');
      navigate(routes.DASHBOARD);
    } catch (err: any) {
      console.error(err);
      message.error(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto', padding: '50px' }}>
      <h2>Login</h2>
      <Form
        name="login"
        onFinish={onFinish}
        autoComplete="off"
        layout="vertical"
      >
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: 'Please input your email!' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: 'Please input your password!' }]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Login
          </Button>
        </Form.Item>
      </Form>
      <div>
        <Link to={routes.SING_UP}> Do not have an account?</Link>
      </div>
    </div>
  );
};

export default LoginPage;