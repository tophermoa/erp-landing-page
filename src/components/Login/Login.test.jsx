import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Login from './index';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Supaya Ant Design tidak error di environment test
jest.mock('antd', () => {
  const React = require('react');
  const antd = jest.requireActual('antd');
  return {
    ...antd,
    Form: Object.assign(
      ({ children }) => React.createElement('form', { 'data-testid': 'mock-form' }, children),
      {
        Item: ({ children, label }) => React.createElement('div', null, React.createElement('label', null, label), children),
        useForm: () => [{ resetFields: jest.fn() }]
      }
    ),
    Modal: ({ children, open }) => (open ? React.createElement('div', { role: 'dialog' }, children) : null)
  };
});

describe('Testing Komponen Login', () => {

  // Test 1: cek apakah form muncul di layar
  test('render teks Alamat Email dan tombol Login', () => {
    // render komponennya dengan open = true supaya modalnya kelihatan
    render(<Login open={true} onClose={() => { }} setLoginOpen={() => { }} />);

    const emailLabel = screen.getByText('Alamat Email');
    expect(emailLabel).toBeInTheDocument(); // cek apakah ada di dokumen
    const buttonLogin = screen.getByRole('button', { name: 'Login' });
    expect(buttonLogin).toBeInTheDocument();
  });

  // Test 2: simulasi user typing
  test('input email bisa diketik oleh user', async () => {
    render(<Login open={true} onClose={() => { }} setLoginOpen={() => { }} />);

    // cari input emaildari placeholder
    const inputEmail = screen.getByPlaceholderText('Masukan alamat email');


    // user ngetik email ini
    await userEvent.type(inputEmail, 'test@email.com');

    // cek apakah nilai inputnya berubah jadi yang tadi diketik
    expect(inputEmail).toHaveValue('test@email.com');
  });

  // Test 3: cek tombol close
  test('harusnya ada tombol close di dalam modal', () => {
    render(<Login open={true} onClose={() => { }} setLoginOpen={() => { }} />);

    const buttonClose = screen.getByRole('button', { name: 'Close' });
    expect(buttonClose).toBeInTheDocument();
  });

});
