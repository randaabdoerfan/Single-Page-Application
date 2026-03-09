import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './Pages/Home';
import NavBar from './Pages/NavBar';
import Contact from './Pages/Contact';
import About from './Pages/About';
import Registration from './Pages/Registration';
import Counter from './Pages/Counter';


function App() {
  return (
    <div className="App">


      <NavBar/>
      <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/about' element={<About/>}/>
         <Route path='/register' element={<Registration/>}/>
          <Route path='/counter' element={<Counter/>}/>
        </Routes>
    </div>
  );
}

export default App;
