import AppProvider from '@/provider.tsx';
import Router from '@/router.tsx';

function App() {
  return (
    <AppProvider >
      <Router />
    </AppProvider>
  );
}

export default App;
