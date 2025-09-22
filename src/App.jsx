import Title from "./componentes/Title";
import Header from "./componentes/Header";
import Article from "./componentes/Article";
import Sidebar from "./componentes/Sidebar";
import RelatedPost from "./componentes/RelatedPost";
import Footer from "./componentes/Footer";
import "./index.css";

function App() {
  return (
    <>
      <Title />
      <div className="container">
        <Header />
        <div className="content">
          <Article />
        </div>
        <Sidebar />
        <RelatedPost />
        <Footer />
      </div>
    </>
  );
}

export default App;
