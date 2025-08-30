import toast from "react-hot-toast";
import { Cart, domain } from "../store";
import { motion } from "motion/react";

export default function ProductCard({ el, index }) {
  const { addToCart } = Cart();
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, transition: { duration: 0.5, delay: index * 0.3 } }}
      whileInView={{ opacity:2 }}
    >
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img src={domain + el.img?.formats.thumbnail.url} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{el.name}</h2>
          <p className="text-2xl text-center font-bold text-black">
            {el.price} EGP
          </p>

          <div className="card-actions justify-end">
            <button
              onClick={() => {
                addToCart(el);
                toast.success("added to cart");
              }}
              className="btn btn-primary"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
