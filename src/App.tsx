import { BrowserRouter as Router, Routes, Route, useParams} from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.tsx";
import MainLayout from './layout/MainLayout'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Home from './pages/home/Index';
import List from './pages/list/Index';
import DetailPage from './pages/detailPage/Index';
import CartPage from './pages/cart/Index';
import CheckoutPage from './pages/checkout/Index';
import WishlistPage from './pages/wishlist/Index';
import AboutUs from './pages/aboutUs/Index';
// import SocioEconomic from './pages/socioEconomic/Index';
// import ElectoralBooks from './pages/electoralBooks/Index';
// import AssemblyBooks from './pages/assemblyBooks/Index';
// import ConstituencyBooks from './pages/constituencyBooks/Index';
// import DistrictBooks from './pages/districtBooks/Index';
// import AndhraPradesh from './pages/andhraPradesh/Index';
import ContactUs from './pages/contactUs/Index';
import BulkOrders from './pages/bulkOrders/Index';
import LibraryLicensing from './pages/libraryLicensing/Index';
import AcademicPartnerships from './pages/academicPartnerships/Index';
import Support from './pages/support/Index';
import RequestQuote from './pages/requestQuote/Index';

// import OurStory from './pages/ourStory/Index';
// import MissionVision from './pages/missionVision/Index';
// import MilestonesAchievement from './pages/milestonesAchievement/Index';
// import PressAndMedia from './pages/pressAndMedia/Index';
import CertificationsAccreditations from './pages/certificationsAccreditations/Index';
import Faqs from './pages/faqs/Index';
// import HelpCentre from './pages/helpCentre/Index';
// import UserGuides from './pages/userGuides/Index';
// import Downloads from './pages/downloads/Index';
// import Tutorials from './pages/tutorials/Index';
// import Webinar from './pages/webinar/Index';
import TermsAndConditions from './pages/termsAndConditions/Index';
import PrivacyPolicy from './pages/privacyPolicy/Index';
import CookiesPolicy from './pages/cookiesPolicy/Index';

import PrintBooks from './pages/printBook/Index';
import EflipBooks from './pages/eFlipBook/Index';
import WebBasedEflipbooks from './pages/webBasedEflipbooks/Index';

import MyProfile from './pages/myProfile/Index.tsx';
// import LoginPage from './pages/login/Index';

import CmsPageWrapper from "./pages/cmspage/CmsPageWrapper.tsx";
import Videos from "./pages/Videos/Index.tsx";
import CategoryPage from "./pages/category/Index.tsx";
import Books from "./pages/book/Index.tsx";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PrivateRoute from "./components/PrivateRoute.tsx";

const CategoryWrapper = () => {
  const { categoryurl } = useParams();
  return <CategoryPage categoryurl={categoryurl!} />;
};

function App() {
  return (
    <Router basename="/indiastatpublications">
      <ScrollToTop />
      <MainLayout>
         <ToastContainer
          position="top-right"
          autoClose={3000}
          pauseOnHover
        />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/list" element={<List />} />
          <Route path="/detail-page" element={<DetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/about-us" element={<AboutUs />} />

          {/* <Route path="/socio-economic" element={<SocioEconomic />} />
          <Route path="/electoral-books" element={<ElectoralBooks />} /> */}

          {/* <Route path="/assembly-books" element={<AssemblyBooks />} />
          <Route path="/constituency-books" element={<ConstituencyBooks />} />
          <Route path="/district-books" element={<DistrictBooks />} /> */}
          {/* <Route path="/andhra-pradesh" element={<AndhraPradesh />} /> */}

          <Route path="/assembly-books" element={<Books />} />
          <Route path="/constituency-books" element={<Books />} />
          <Route path="/district-books" element={<Books />} />

          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/bulk-orders" element={<BulkOrders />} />
          <Route path="/library-licensing" element={<LibraryLicensing />} />
          <Route path="/academic-partnerships" element={<AcademicPartnerships />} />
          <Route path="/support" element={<Support />} />
          <Route path="/request-quote" element={<RequestQuote />} />

          {/* <Route path="/Our-story" element={<OurStory />} />
          <Route path="/mission-vision" element={<MissionVision />} />
          <Route path="/milestones-and-achievement" element={<MilestonesAchievement />} />
          <Route path="/press-and-media" element={<PressAndMedia  />} /> */}                    

          <Route path="/certifications-accreditations" element={<CertificationsAccreditations  />} />
          <Route path="/faqs" element={<Faqs  />} />
          {/* <Route path="/help-centre" element={<HelpCentre  />} />
          <Route path="/user-guides" element={<UserGuides  />} />
          <Route path="/downloads" element={<Downloads  />} /> */}
          {/* <Route path="/tutorials" element={<Tutorials  />} />
          <Route path="/webinar" element={<Webinar  />} /> */}
                              
          <Route path="/terms-and-conditions" element={<TermsAndConditions  />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy  />} />
          <Route path="/cookies-policy" element={<CookiesPolicy  />} />

          <Route path="/print-books" element={<PrintBooks  />} />
          <Route path="/e-flipbooks" element={<EflipBooks  />} />
          <Route path="/web-based-eflipbooks" element={<WebBasedEflipbooks  />} />


          <Route
            path="/my-profile"
            element={
              <PrivateRoute>
                <MyProfile />
              </PrivateRoute>
            }
          />

          <Route path="/page/:slug" element={<CmsPageWrapper />} />
          <Route path="/videos/:videourl" element={<Videos />} />
          <Route
            path="/categories/:categoryurl"
            element={<CategoryWrapper />}
          />
                    
          <Route path="/genre/:slug" element={<Books />} />
          <Route path="/format/:slug" element={<Books />} />
          <Route path="/state/:slug" element={<Books />} />
          <Route path="/books/:slug" element={<DetailPage />} />
          {/* <Route path="/login" element={<LoginPage />} /> */}          
        </Routes>
      </MainLayout>
    </Router>
  )
}

export default App
