import React, { useState } from 'react'
import { catRepo } from '../data/repo';

export default function useCats() {
 const [categories, setCategories] = useState([]);
const getCats=()=>{
    catRepo
          .auth_categories()
          .then((res) => {
            setCategories(res.data.data);
          })
          .catch((err) => {
            console.log(err);
          });
}




  return {getCats}
}
