import React from 'react'
import { Metadata } from "next"
export const instant = false
type props = {
  params: Promise<{productId: string}>
}

export const generateMetadata = async ({params}:props) => {
  "use cache";
  const id = (await params).productId;
   const title = await new Promise<string>((resolve)=>{
      setTimeout(()=> {
        resolve(`iphone ${id}`);
      },2000);
    });
  return{
    title:`Product ${title}`,
  }
}
const ProductDetails = async({params}: props) => {
  
    const productId = (await params).productId;
   
    return (
    <div>productId = {productId}</div>
  )
}

export default ProductDetails 