import { Button, Row, Col, Image } from 'antd';
import './styles.scss';
import IllustrationHome from "../../assets/images/svgs/illustration_home_page.svg"

const Home = () => {
  return (
    <div className="home">
      <div className="home-container">
        <Row gutter={[48, 48]} align="middle">
          <Col xs={24} md={12}>
            <Image size={30} src={IllustrationHome} preview={false} />
          </Col>
          <Col xs={24} md={12}>
            <div className="home-content">
              <h1 className="home-title">
                Solusi Tepat Untuk Bisnis Anda Tanpa Pikir Pusing
              </h1>
              <p className="home-description">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="home-actions">
                <Button
                  type="primary"
                  size="large"
                  className="home-btn-primary"
                  onClick={() => {
                    document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Mulai Sekarang
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </div>

    </div>
  );
};

export default Home;
