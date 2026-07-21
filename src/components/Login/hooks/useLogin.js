import { useState } from 'react';
import { Form, message } from 'antd';

export const useLogin = (onClose) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      message.success('Login berhasil!');
      form.resetFields();
      onClose();
    }, 1500);
  };

  return { form, loading, handleSubmit };
};
