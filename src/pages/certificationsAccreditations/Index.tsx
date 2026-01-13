// src/pages/Home/Index.tsx
import { Container } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import LimcaRecord from "@images/limca_record.jpg"

import LightGallery from 'lightgallery/react';

import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';

import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';

const CertificationsAccreditations: React.FC = () => {
  const onInit = () => {
        console.log('lightGallery has been initialized');
    };
  return (
    <>
     <InnerBanner />

     <section className="common-section images-gallery-section">
        <Container>
          <div className="gallery-images">
            <LightGallery
              onInit={onInit}
              speed={500}
              plugins={[lgThumbnail, lgZoom]}
              >
              <a href={LimcaRecord}>
                  <img alt="img1" src={LimcaRecord} />
              </a>
              <a href={LimcaRecord}>
                  <img alt="img2" src={LimcaRecord} />
              </a>
              <a href={LimcaRecord}>
                  <img alt="img3" src={LimcaRecord} />
              </a>
              <a href={LimcaRecord}>
                  <img alt="img4" src={LimcaRecord} />
              </a>
              <a href={LimcaRecord}>
                  <img alt="img5" src={LimcaRecord} />
              </a>
              <a href={LimcaRecord}>
                  <img alt="img6" src={LimcaRecord} />
              </a>
              <a href={LimcaRecord}>
                  <img alt="img7" src={LimcaRecord} />
              </a>
            </LightGallery>
          </div>
        </Container>
      </section>

    </>
  );
};

export default CertificationsAccreditations;
