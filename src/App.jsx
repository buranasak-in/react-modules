import "./App.css";
import {Header} from "./components/header.jsx";
import {MainContent} from "./components/main-contain.jsx";
import {ProductSection} from "./components/product-section.jsx";
import {FAQ} from "./components/FAQ.jsx";
import {Footer} from "./components/footer.jsx";
import Button from "./components/common/button.jsx";

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
