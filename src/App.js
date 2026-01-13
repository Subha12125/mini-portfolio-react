
import './App.css';
import {Main} from './pages/main';
// import {About} from './pages/about';
// import {Contact} from './pages/contact';
import {DefaultLayout} from './layouts/default';
import  {BrowserRouter , Routes, Route} from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayout/>}>
          <Route path="/" element={<Main/>}/>
          {/* <Route path="about" element={<About/>}/> */}
          {/* <Route path="contact" element={<Contact/>}/> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
