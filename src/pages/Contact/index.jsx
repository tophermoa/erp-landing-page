import { Row, Col } from 'antd';
import FormContact from '../../components/FormContact/index';
import './styles.scss';

import { MailLine, PhoneLine } from '@mingcute/react';

const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-container">
        <Row className='row-contact' gutter={[0, 0]} align="stretch">
          <Col xs={24} md={10}>
            <div className="contact-info">
              <h2 className="contact-title">Mari terhubung dengan kami segera!</h2>
              <p className="contact-subtitle">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="contact-details">
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <MailLine style={{ color: "#FFFF" }} />
                  </div>
                  <span>hello@erp.com</span>
                </div>
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <PhoneLine style={{ color: "#FFFF" }} />
                  </div>
                  <span>+62 812 xxxx xxxx</span>
                </div>
              </div>
            </div>
          </Col>
          <Col xs={24} md={14}>
            <div className="contact-form-wrapper">
              <FormContact />
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Contact;
