import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import { ProductCardView } from "./ProductCardView";

export const CatalogView = ({ handler }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  return (
    <div className="row">
      {products.map((prod) => (
        <div className="col-4 my-2" key={prod.id}>
          {/* Imagen arriba */}
          <img
            src={prod.image}
            alt={prod.name}
            className="img-fluid"
            style={{
              width: "100%",
              height: "auto", // ajusta alto según proporción
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />

          {/* Card con resto de datos */}
          <ProductCardView
            handler={handler}
            id={prod.id}
            name={prod.name}
            description={prod.description}
            price={prod.price}
          />
        </div>
      ))}
    </div>
  );
};
