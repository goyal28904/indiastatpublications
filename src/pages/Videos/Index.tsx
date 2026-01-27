import { Col, Container, Row } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getVideoPageBySlug } from "../../api/videoService";

interface Video {
  videoId: number;
  videoUrl: string;
  videoTitle: string;
  videoHeading: string;
  videoDetails: string;
  uploadDate:string;
}

interface VideoPage {
  title: string;
  bannerImage: string;
  videos: Video[];
}

const Videos: React.FC = () => {
  const { videourl } = useParams<{ videourl: string }>();
  const [page, setPage] = useState<VideoPage | null>(null);

  useEffect(() => {
  if (videourl) {
    getVideoPageBySlug(videourl).then(res => {
      const data = res.data;

      setPage({
        title: data.title,
        bannerImage: data.banner_image,
        videos: data.cms_videos?.map((v: any) => ({
          videoId: v.video_id,
          videoUrl: v.video_url,
          videoTitle: v.video_title,
          videoHeading: v.video_heading,
          videoDetails: v.video_details,
          uploadDate:v.upload_date
        })) || []
      });
    });
  }
}, [videourl]);

if (!page) return <p>Loading videos...</p>;
if (page.videos.length === 0) return <p>No videos available</p>;

  return (
    <>
      {page.bannerImage && (
        <section className="hero-section">
          <Container>
            <Row className="justify-content-between align-items-center gy-4">
              <Col md={6}>
                <div className="hero-content">
                  <h1>{page.title}</h1>
                  <p>Explore our video guides and tutorials.</p>
                </div>
              </Col>
              <Col lg={5} md={6}>
                <div className="banner-img">
                  <img
                    className="img-fluid"
                    src={page.bannerImage}
                    alt={page.title}
                  />
                </div>
              </Col>
            </Row>
          </Container>
        </section>
      )}

      <section className="common-section about-section">
        <Container>
          <Row className="gy-4">
            {page.videos.map(video => (
              <Col lg={3} md={4} sm={6} key={video.videoId}>
                <div className="video-card">
                  <div className="video-thumbnail">
                    <iframe
                      src={video.videoUrl}
                      title={video.videoTitle}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>

                  <div className="video-content">
                    <div className="video-title">
                      {video.videoHeading}
                    </div>
                    <div className="video-info">
                      {video.videoDetails}
                    </div>
                    <div className="video-info">
                      {video.uploadDate}
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Videos;
