import { useState } from 'react';
import { Form, message } from 'antd';

export const useFormContact = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    const { name, email, subject, message: textMessage } = values;
    const contactEmail = 'hello@erp.com';
    const replaceSubject = encodeURIComponent(subject);
    const bodyEmailCombine = encodeURIComponent(
      `Nama Lengkap: ${name}\nAlamat Email: ${email}\n\nPesan:\n${textMessage}`
    );

    window.open(`mailto:${contactEmail}?subject=${replaceSubject}&body=${bodyEmailCombine}`);

    message.success('Aplikasi email akan terbuka');
    form.resetFields();
  };

  return { form, loading, handleSubmit };
};
