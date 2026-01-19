import {BrowserRouter, Routes,Route} from "react-router-dom"
import './App.css'
import Home from './assets/pages/Home'
import Details from './assets/pages'
import Favorites from './assets/pages'
import Navigation from './assets/components'

function App() {


  return (
    <>
     <BrowserRouter>
     <Navigation/>
     <Routes>


        <Route path="/" element= {<Home/>}/>
         <Route path="/movie/:id" element= {<Details/>}/>
        <Route path="/Favourites"  element= {<Favorites/>}/>
     </Routes>
     </BrowserRouter>
    
    </>
  );
};

export default App
