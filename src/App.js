import ProductCard from "./component.js/ProductCard";
import "./App.css";

function App() {
    return (
        <div className="container">
            <ProductCard
                name="Shoes"
                price={300}
                image="https://via.placeholder.com/200"
            />

            <ProductCard
                name="Jacket"
                price={500}
                image="https://via.placeholder.com/200"
            />
        </div>
    );
}

export default App;
