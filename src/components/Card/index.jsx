import { Card as AntCard, Button } from 'antd';
import './styles.scss';
import { CheckLine } from '@mingcute/react';

const PricingCard = ({
  tier,
  name,
  description,
  price,
  period = '/bln',
  features,
  highlighted = false,
  buttonText = 'Pilih Paket',
}) => {
  return (
    <AntCard
      className={`pricing-card ${highlighted ? 'pricing-card-highlighted' : ''}`}
      bordered
    >
      {highlighted && (
        <div className="pricing-card-badge">Paling Populer</div>
      )}
      <div className="pricing-card-header">
        <h3 className="pricing-card-name">{name}</h3>
        <p className="pricing-card-description">{description}</p>
      </div>
      <div className="pricing-card-price">
        <span className="pricing-card-price-currency">Rp</span>
        <span className="pricing-card-price-amount">{price}</span>
        <span className="pricing-card-price-period">{period}</span>
      </div>
      <ul className="pricing-card-features">
        {features.map((feature, index) => (
          <li key={index} className="pricing-card-feature">
            <CheckLine style={{ color: "green" }} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        type={highlighted ? 'primary' : 'default'}
        block
        size="large"
        className={`pricing-card-btn ${highlighted ? 'pricing-card-btn-primary' : ''}`}
      >
        {buttonText}
      </Button>
    </AntCard>
  );
};

export default PricingCard;
