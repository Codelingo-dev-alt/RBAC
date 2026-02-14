import { Form, Input, Button, message } from "antd";
import { signup } from "../../../shared/services/api";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../../../app/store/authSlice";
import { routes } from "../../../shared/constants/routes";

interface ApiError {
  response?: {
    data?: {
      error?: string;
    };
  };
}

export default function SignupPage() {
  
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const loginSuccess = useAuthStore((state) => state.loginSuccess);

  const onFinish = async (values: { name: string; email: string; password: string }) => {
    try {
      const res = await signup(values);
      loginSuccess({ token: res.data.token, user: res.data.user });
      message.success("Signed up successfully!");
      navigate(routes.HOME);
    } catch (err) {
      const error = err as ApiError;
      console.error(error);
      message.error(error.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Sign Up</h2>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
      >
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: "Please enter your name" }]}
        >
          <Input placeholder="Enter your name" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Please enter your email" },
            { type: "email", message: "Please enter a valid email" },
          ]}
        >
          <Input placeholder="Enter your email" />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please enter your password" }]}
        >
          <Input.Password placeholder="Enter your password" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Sign Up
          </Button>
        </Form.Item>
      </Form>
      <Link to={routes.LOGIN}>Already have an account?</Link>
    </div>
  );
}
