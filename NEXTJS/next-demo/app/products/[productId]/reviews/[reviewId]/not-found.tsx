'use client';
import { usePathname } from "next/navigation"

const NotFound = () => {

  const pathname = usePathname();
  const productId = pathname.split("/")[2];
  const reviewId = pathname.split("/")[4]

  return (
    <div>
        <h1>Review {reviewId} not found for product {productId}</h1>
        <p>Could not find the requested resource</p>
        
    </div>
  )
}

export default NotFound