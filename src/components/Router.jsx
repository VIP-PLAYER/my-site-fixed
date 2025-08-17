import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout.jsx";
import Homeglav from "./Home/Homeglav.jsx";
import OurWorkGlav from "./ourWork/OurWorkGlav.jsx";
import FeedpackGlav from "./feedpack/FeedpackGlav.jsx";
import ArticlesGlav from "./Articless/ArticlesGlav.jsx";
import Companyglav from "./company/Companyglav.jsx";
import ContactsGlav from "./Contacts/ContactsGlav.jsx";
import Zakaz from "./Home/Zakazat/Zakaz.jsx";
import About from "./Home/About/About.jsx";
import AllWorks from "./Home/AllWorks/AllWorks.jsx";

export const myRouter = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '/', element: <Homeglav /> },
      { path: 'company', element: <Companyglav /> },
      { path: 'our-work', element: <OurWorkGlav /> },
      { path: 'reviews', element: <FeedpackGlav /> },
      { path: 'articles', element: <ArticlesGlav /> },
      { path: 'contacts', element: <ContactsGlav /> },
      { path: 'zakaz', element: <Zakaz /> },
      { path: 'about', element: <About /> },
      { path: 'allworks', element: <AllWorks /> },
    ],
  },
]);
