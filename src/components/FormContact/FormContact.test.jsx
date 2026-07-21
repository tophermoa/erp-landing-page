import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FormContact from './index';

// wajib ditambahkan kalo pakai komponen antd di environment test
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

// Supaya Ant Design Form tidak error di environment test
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
    )
  };
});


describe('Testing Komponen Form Contact (UI Test)', () => {

  // Test 1: Cek apakah inputnya lengkap muncul di layar
  test('tampilkan input Nama, Email, Subjek, dan Pesan', () => {
    render(<FormContact />);

    // cari teks label dari setiap input
    expect(screen.getByText('Nama Lengkap')).toBeInTheDocument();
    expect(screen.getByText('Alamat Email')).toBeInTheDocument();
    expect(screen.getByText('Subjek')).toBeInTheDocument();
    expect(screen.getByText('Pesan')).toBeInTheDocument();

    // cari tombol Send
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument();
  });

  // Test 2: Simulasi user typing
  test('User type on input name', async () => {
    render(<FormContact />);

    // cari input nama dari placeholder
    const inputNama = screen.getByPlaceholderText('Nama Anda');

    // typing
    await userEvent.type(inputNama, 'Budi');

    // ekspektasi hasil typing masuk
    expect(inputNama).toHaveValue('Budi');
  });

});
