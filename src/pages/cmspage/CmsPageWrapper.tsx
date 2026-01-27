import { useParams } from "react-router-dom";
import CmsPage from "../cmspage/Index";

const CmsPageWrapper = () => {
  const { slug } = useParams<{ slug: string }>();

  if (!slug) return null;

  return <CmsPage slug={slug} />;
};

export default CmsPageWrapper;