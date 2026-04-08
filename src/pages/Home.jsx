import { Link } from "react-router-dom";
import { getProducts } from "../data/product";
import {ProductCard} from "../components/ProductCard";


function Home(){
    const products=getProducts();
    return(
        <div className="page">
            <div className="home-hero">
                <h1 className="home-title">
                    Welcome to ShopNow
                </h1>
                <p>Discover amazing products and great prices</p>

            </div>
            <div className="container">
                <h2 className="page-title">Our products</h2>
                <div className="product-grid">
                    {products.map((product) => (
                        <ProductCard product={product} key={product.id} />

                    ))}
                </div>
            </div>
        </div>

    );
}




export default Home;