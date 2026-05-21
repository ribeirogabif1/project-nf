import {Routes, Route} from 'react-router';
import Navbar from './components/Navbar';
import Homepage from './pages/Homepage';
import MoviePage from './pages/Moviepage';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import SearchPage from './pages/SearchPage';
import Categorypage from './pages/Categorypage';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';
import { useEffect } from 'react';


const App= () => {
  const {fetchUser, fetchingUser} = useAuthStore();

  useEffect(() => {
  fetchUser()
}, []); // eslint-disable-line react-hooks/exhaustive-deps

  if(fetchingUser){
    return <p>Loading...</p>
  }
  return (
    <div>
      <Toaster/>
      <Navbar />      
      <Routes>
        <Route path={"/"} element={<Homepage />} />
        <Route path={"/movie/:id"} element={<MoviePage />} />
        <Route path={"/Signin"} element={<SignIn />} />
        <Route path={"/Signup"} element={<SignUp />} />
        <Route path={"/search"} element={<SearchPage />} />
        <Route path={"/category/:category"} element={<CategoryPage />} />

      </Routes>
    </div>  
  ) 
}

export default App