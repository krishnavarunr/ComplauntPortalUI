import {BrowserRouter, Route, Routes} from "react-router-dom";
import Login from "./Login.js";
import User from "./User.js";
import Manager from "./Manager.js";
import Complaint from "./Complaint.js";
import Signup from './Signup.js';
function App(){return(
  <BrowserRouter>
    <Routes>
      <Route path = "/" element={<Login />} />
      <Route path = "/user" element={<User />} />
      <Route path = "/manager" element={<Manager />} />
      <Route path = "/complaint" element={<Complaint />} />
      <Route path = "/signup" element={<Signup />} />
    </Routes>
  </BrowserRouter>
);
}
export default App;