import { Row, Col } from 'antd';
import PricingCard from '../../components/Card/index';
import './styles.scss';

const pricingTiers = [
  {
    tier: 1,
    name: 'Dasar',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '1.000.000',
    features: [
      'Mencatat barang masuk',
      'Mencatat barang keluar',
      'Mencatat hasil keuntungan'
    ],
    highlighted: false,
    buttonText: 'Pilih Paket',
  },
  {
    tier: 2,
    name: 'Bisnis',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '25.000.000',
    features: [
      'Mencatat barang masuk dan keluar',
      'Mencatat Keuntungan',
      'Dapat menganalisa hasil penjualan dengan CHART',
      'Support 7x24 Jam'
    ],
    highlighted: true,
    buttonText: 'Coba Gratis',
  },
  {
    tier: 3,
    name: 'Korporasi',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '50.000.000',
    features: [
      'Mencatat barang masuk dan keluar',
      'Mencatat Keuntungan',
      'Dapat menganalisa hasil penjualan dengan CHART',
      'Support 7x24 Jam',
      'Export data ke Excel',
      'AI Prediksi penghasilan'
    ],
    highlighted: false,
    buttonText: 'Pilih Paket',
  },
];

const Pricing = () => {
  return (
    <div className="pricing">
      <div className="pricing-container">
        <div className="pricing-header">
          <h2 className="pricing-title">Cobain dulu sekarang!</h2>
          <p className="pricing-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        <Row gutter={[32, 48]} justify="center" align="stretch">
          {pricingTiers.map((tier) => (
            <Col xs={24} sm={12} lg={8} key={tier.tier}>
              <PricingCard {...tier} />
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default Pricing;
