import { renderHook, act } from '@testing-library/react';
import { useFormContact } from './useFormContact';

window.open = jest.fn();

// mock antd Form dan message
jest.mock('antd', () => ({
  Form: {
    useForm: () => [{ resetFields: jest.fn() }] // mock form antd
  },
  message: {
    success: jest.fn()
  }
}));

describe('Testing Logic Custom Hook useFormContact', () => {

  // Test 1: memastikan window.open(mailto:...) terpanggil
  test('panggil window.open saat fungsi handleSubmit dijalankan', async () => {
    const { result } = renderHook(() => useFormContact());

    // initial payload
    const dataKetikanUser = {
      name: 'Moa',
      email: 'moa@gmail.com',
      subject: 'Tanya Harga',
      message: 'saya mau beli'
    };

    // panggil fungsi handleSubmit yang ada di dalam hook
    await act(async () => {
      await result.current.handleSubmit(dataKetikanUser);
    });

    // ekspektasi window.open terpanggil
    expect(window.open).toHaveBeenCalled();
  });

});
