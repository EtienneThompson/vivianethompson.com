import Header from "./components/Header";
import Hero from "./components/Hero";
import Questions from "./components/Questions";
import LifeChangingStory from "./components/LifeChangingStory";
import Fees from "./components/Fees";
import RmdStory from "./components/RmdStory";
import Closing from "./components/Closing";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Questions />
        <LifeChangingStory />
        <Fees />
        <RmdStory />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
