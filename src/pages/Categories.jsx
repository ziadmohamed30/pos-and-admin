import { useEffect, useState } from "react";

import CategoryCard from "../components/CategoryCard";

import axios from "axios";
import { domain } from "../store";
import { catRepo } from "../data/repo";
import useCats from "../hooks/useCats";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const { getCats } = useCats();

  useEffect(() => {
    catRepo
      .auth_categories()
      .then((res) => {
        setCategories(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4">
      {categories.map((el) => (
        <CategoryCard key={el.documentId} el={el} />
      ))}
    </div>
  );
}
