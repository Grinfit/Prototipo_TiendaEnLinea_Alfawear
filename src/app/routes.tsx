import { createBrowserRouter } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { Home } from './pages/Home';
import { Catalogo } from './pages/Catalogo';
import { useOutletContext } from 'react-router';

function HomeWrapper() {
  const { onAddToCart } = useOutletContext<{ onAddToCart: () => void }>();
  return <Home onAddToCart={onAddToCart} />;
}

function CatalogoWrapper() {
  const { onAddToCart } = useOutletContext<{ onAddToCart: () => void }>();
  return <Catalogo onAddToCart={onAddToCart} />;
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: HomeWrapper },
      { path: 'catalogo', Component: CatalogoWrapper }
    ]
  }
]);
