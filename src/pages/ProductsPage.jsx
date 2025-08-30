import axios from "axios";
import { useEffect, useState } from "react";
import { domain } from "../store";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { catRepo } from "../data/repo";

export default function ProductsPage() {
  const [categoryInfo, setCategoryInfo] = useState({});
  const [products, setProducts] = useState([]);
  const params = useParams();
  useEffect(() => {
    catRepo.auth_products(params)
      .then((res) => {
        setCategoryInfo(res.data.data);
        setProducts(res.data.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <>
      <h1 className="text-2xl text-center text-black font-bold">All the {categoryInfo.name}</h1>
      <div className="grid grid-cols-3 gap-4">
        {products.map((el,index) => (
          <ProductCard key={el.documentId} el={el} index={index} />
        ))}
      </div>
    </>
  );
}
