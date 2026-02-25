import { Form, Input, Button, message } from "antd";
import { signup } from "../../../shared/services/api";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../../../app/store/authSlice";
import "./style.css";

interface SignupFormValues {
  name: string;
  email: string;
  password: string;
}

export default function SignupPage() {
  const navigate = useNavigate();
  const { loginSuccess } = useAuthStore();

  const onFinish = async (values: SignupFormValues) => {
    try {
      const { data } = await signup(values);
      loginSuccess(data);
      message.success("Signed up successfully!");
      navigate("/");
    } catch (err: any) {
      const apiMessage = err?.response?.data?.error;
      message.error(apiMessage || "Sign up failed");
      console.log(err);
      navigate("/sign-up");
    }
  };

  return (
    <div className="auth-form-container">
      <h2>Sign Up</h2>
      <Form onFinish={onFinish} layout="vertical">
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, type: 'email' }]}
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
        <Button type="primary" htmlType="submit" block>Sign Up</Button>
      </Form>
      <Link to="/login">Already have an account?</Link>
    </div>
  );
}
