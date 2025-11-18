
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Appabout from "./pages/Appabout.jsx";
import App from './App.jsx';
import Contact from "./compnents/Contact.jsx";
import Appshoplist from "./pages/Appshoplist.jsx";
import AppBlog from "./pages/AppBlog.jsx";
const Allapp = () => {
  return (
  <div>
<BrowserRouter>
<Routes>
    <Route index element={<App />} />
    <Route path="/home" element={<App />}/>
  <Route path="/about" element={<Appabout />}/>
  <Route path="/Contact" element={<Contact />}/>
  <Route path="/shoplist" element={<Appshoplist />}/>
  <Route path="/AppBlog" element={<AppBlog />}/>
</Routes>
</BrowserRouter>
</div>
  )
}

export default Allapp
