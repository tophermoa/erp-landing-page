import { Row, Col } from 'antd';
import imgCsAbout from '../../assets/images/jpg/cs_about.jpg';
import imgAiAbout from '../../assets/images/jpg/AI_about.jpg';
import imgAboutChart from '../../assets/images/png/about_chart.png';
import './styles.scss';

import { BoxLine, TruckLine, ChartLineLine } from '@mingcute/react';

const features = [
  {
    icon: (<BoxLine />),
    title: 'Barang Masuk',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    color: '#1B6CFC',
  },
  {
    icon: (<TruckLine />),
    title: 'Barang Keluar',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    color: '#1EBEF8',
  },
  {
    icon: (<ChartLineLine />),
    title: 'Pencatatan Keuntungan',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    color: '#C096E0',
  },
  {
    image: imgCsAbout,
    title: 'Support 7x24 Jam',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    image: imgAiAbout,
    title: 'Prediksi pakai AI',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    image: imgAboutChart,
    title: 'Analisa Chart',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
];

const About = () => {
  return (
    <div className="about">
      <div className="about-container">
        <div className="about-header">
          <h2 className="about-title">Fitur terkemuka dapat memudahkan pekerjaan Anda</h2>
          <p className="about-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        <Row gutter={[32, 32]} justify="center">
          {features.map((feature, index) => (
            <Col xs={24} sm={12} md={8} key={index}>
              <div className="about-feature-card">
                {feature.image ? (
                  <div className="about-feature-image-wrapper">
                    <img src={feature.image} alt={feature.title} className="about-feature-image" />
                  </div>
                ) : (
                  <div
                    className="about-feature-icon"
                    style={{ background: `${feature.color}12` }}
                  >
                    {feature.icon}
                  </div>
                )}
                <h3 className="about-feature-title">{feature.title}</h3>
                <p className="about-feature-description">
                  {feature.description}
                </p>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default About;
