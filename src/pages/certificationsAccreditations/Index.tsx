import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";

import LightGallery from "lightgallery/react";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";

import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";

import {
  CertificationService,
  type CertificationResponse,
} from "../../api/certificationService";

const CertificationsAccreditations: React.FC = () => {
  const [certification, setCertification] =
    useState<CertificationResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadCertifications = async () => {
      try {
        const data = await CertificationService.getCertifications();
        if (mounted) setCertification(data);
      } catch (error) {
        console.error("Error loading certifications", error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadCertifications();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return <div className="text-center py-5">Loading certifications...</div>;
  }

  if (!certification) {
    return <div className="text-center py-5">No certifications found</div>;
  }

  return (
    <>
      <InnerBanner/>

      <section className="common-section images-gallery-section">
        <Container>
          <div className="gallery-images">
            {certification.certification_images?.length > 0 ? (
              <LightGallery speed={500} plugins={[lgThumbnail, lgZoom]}>
                {certification.certification_images.map((img) => (
                  <a key={img.id} href={img.image_url}>
                    <img
                      src={img.image_url}
                      alt={`certification-${img.id}`}
                      loading="lazy"
                    />
                  </a>
                ))}
              </LightGallery>
            ) : (
              <p className="text-center">No images available</p>
            )}
          </div>
        </Container>
      </section>
    </>
  );
};

export default CertificationsAccreditations;
