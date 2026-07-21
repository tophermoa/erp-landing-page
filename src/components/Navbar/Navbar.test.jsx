import { render, screen, fireEvent } from '@testing-library/react';
import Navbar from './index';

describe('Testing Komponen Navbar', () => {

  // Test 1: Cek menu yang harus ada
  test('menampilkan menu Home, About, Pricing, dan Contact', () => {
    render(<Navbar onLoginClick={() => { }} />);

    // memastikan muncul di screen
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Pricing')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  // Test 2: Simulasi klik tombol hamburger untuk mobile
  test('class navbar-hamburger-open aktif saat diklik', () => {
    render(<Navbar onLoginClick={() => { }} />);

    // cari tombol hamburger dari aria-label
    const hamburgerBtn = screen.getByLabelText('Toggle menu');
    fireEvent.click(hamburgerBtn);

    // cek hamburger opened
    expect(hamburgerBtn).toHaveClass('navbar-hamburger-open');
  });

  // Test 3: Cek fungsi klik tombol Login utama
  test('fungsi onLoginClick kepanggil waktu tombol LOGIN diklik', () => {

    // create fungsi mock
    const mockLoginClick = jest.fn();

    // lempar fungsi mock tadi ke dalam props onLoginClick
    render(<Navbar onLoginClick={mockLoginClick} />);

    // cari tombol yang punya tulisan LOGIN
    const btnLogin = screen.getByRole('button', { name: 'LOGIN' });
    fireEvent.click(btnLogin);

    // ekspektasi mockLoginClick dapat dipanggil
    expect(mockLoginClick).toHaveBeenCalled();
  });

});
