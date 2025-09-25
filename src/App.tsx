
import { Toaster } from "react-hot-toast";
import { Route, Routes } from 'react-router-dom';
import Connexion from './assets/pages/Connexion';
import Expanse from './assets/pages/Expanse';

function App() {


  return (
    <div>
      <Toaster />
      <Routes>
        <Route path='/' element={<Connexion />} />
        <Route path='/expanse' element={<Expanse />} />
      </Routes>
    </div>
  )
}

export default App
