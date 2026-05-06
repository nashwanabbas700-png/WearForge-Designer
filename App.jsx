import Home from './pages/Home';
import Customizer from './pages/Customizer';
import SceneCanvas from './canvas';

function App() {
  return (
    <main className="relative w-full h-full overflow-hidden">
      {/* 3D Canvas fills the entire background */}
      <div className="absolute inset-0">
        <SceneCanvas />
      </div>

      {/* UI Overlay layers */}
      <Home />
      <Customizer />
    </main>
  );
}

export default App;
