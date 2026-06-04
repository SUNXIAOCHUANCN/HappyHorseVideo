import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import T2VPage from './pages/T2VPage';
import I2VPage from './pages/I2VPage';
import R2VPage from './pages/R2VPage';
import EditPage from './pages/EditPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<T2VPage />} />
        <Route path="/i2v" element={<I2VPage />} />
        <Route path="/r2v" element={<R2VPage />} />
        <Route path="/edit" element={<EditPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
