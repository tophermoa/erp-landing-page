import { useLogin } from './hooks/useLogin';
import { Modal, Form, Input, Button, Checkbox, Image } from 'antd';
import './styles.scss';

import Logo from ".././../assets/images/svgs/company_logo.svg"
import { MailLine, LockLine } from '@mingcute/react';

const Login = ({ open, onClose, setLoginOpen }) => {
  const { form, loading, handleSubmit } = useLogin(onClose);

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      destroyOnClose
      width={480}
      className="login-modal"
      closable={false}
    >
      <div className="login">
        <div className="login-header">
          <div className="login-icon">
            <Image width={150} preview={false} src={Logo} />
          </div>

        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="login-form"
          requiredMark={false}
        >
          <Form.Item
            label="Alamat Email"
            name="email"
            rules={[
              { required: true, message: 'Alamat email tidak boleh kosong!' },
              { type: 'email', message: 'Format email tidak valid!' },
            ]}
          >
            <Input
              prefix={<MailLine />}
              placeholder="Masukan alamat email"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label={
              <div className="login-password-label">
                <span>Kata Sandi</span>
              </div>
            }
            name="password"
            rules={[{ required: true, message: '' }]}
          >
            <Input.Password
              prefix={<LockLine />}
              placeholder="••••••••"
              size="large"
            />
          </Form.Item>

          <Form.Item name="remember" valuePropName="checked">
            <Checkbox style={{ fontWeight: 500 }}>Remember Me</Checkbox>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
              className="login-submit-btn"
            >
              Login
            </Button>
            <Button
              loading={loading}
              block
              size="large"
              style={{ marginTop: 10 }}
              onClick={() => setLoginOpen(!open)}
            >
              Close
            </Button>
          </Form.Item>
        </Form>

        <div className="login-footer">
          <p>
            <a href="#" className="login-register-link" onClick={(e) => e.preventDefault()}>
              Lupa kata sandi?
            </a>
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default Login;
