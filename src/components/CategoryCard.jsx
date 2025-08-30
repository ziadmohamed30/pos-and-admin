import { useNavigate } from "react-router-dom";
import { domain } from "../store";

export default function CategoryCard({ el }) {
  const navigate = useNavigate();
  return (
    <div>
      <div
        onClick={() => {
          navigate(`/pos/categories/${el.documentId}`);
        }}
        className="card bg-base-100 w-96 hover:scale-105 shadow-sm transition cursor-pointer"
      >
        <figure className="px-10 pt-10">
          <img
            src={domain + el.img?.formats.thumbnail.url}
            alt="Shoes"
            className="rounded-xl"
          />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">{el.name}</h2>
          <p>{el.products.length} items</p>
          <div className="card-actions"></div>
        </div>
      </div>
    </div>
  );
}
