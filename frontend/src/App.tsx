import { Route, Routes } from 'react-router-dom';
import { UserDetailPage } from './pages/UserDetailPage';
import { UserListPage } from './pages/UserListPage';

export function App() {
  return (
    <Routes>
      <Route path='/' element={<UserListPage />} />
      <Route path='/users/:id' element={<UserDetailPage />} />
    </Routes>
  );
}
