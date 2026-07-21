import { Form, Input, Button } from 'antd';
import { useFormContact } from './hooks/useFormContact';
import './styles.scss';

const { TextArea } = Input;

const FormContact = () => {
  const { form, loading, handleSubmit } = useFormContact();

  return (
    <div className="form-contact">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark={false}
        className="form-contact-form"
      >
        <Form.Item
          label="Nama Lengkap"
          name="name"
          rules={[{ required: true, message: 'Masukkan nama lengkap!' }]}
        >
          <Input placeholder="Nama Anda" size="large" />
        </Form.Item>

        <Form.Item
          label="Alamat Email"
          name="email"
          rules={[
            { required: true, message: 'Masukkan alamat email!' },
            { type: 'email', message: 'Format email tidak valid!' },
          ]}
        >
          <Input placeholder="email@contoh.com" size="large" />
        </Form.Item>

        <Form.Item
          label="Subjek"
          name="subject"
          rules={[{ required: true, message: 'Masukkan subjek!' }]}
        >
          <Input placeholder="Subjek pesan" size="large" />
        </Form.Item>

        <Form.Item
          label="Pesan"
          name="message"
          rules={[{ required: true, message: 'Masukkan pesan Anda!' }]}
        >
          <TextArea rows={4} placeholder="Tulis pesan Anda di sini..." size="large" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            block
            size="large"
            className="form-contact-submit-btn"
          >
            Send
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default FormContact;
