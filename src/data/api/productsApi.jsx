import axios from "axios"
import { domain } from "../../store"
import { useParams } from "react-router-dom"

export const productsApi=async(params)=>{
    let res=await axios
      .get(domain + `/api/categories/${params.catId}`, {
        params: {
          populate: {
            products: {
              populate: "*",
            },
          },
        },
      })
      return res
}