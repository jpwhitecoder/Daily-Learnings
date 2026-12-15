import { notFound } from "next/navigation"


export const instant = false
export default async function ProductReview ({params}:{params:Promise<{productId:string, reviewId: string}>}){
    const {productId, reviewId} = await params;
    if(parseInt(reviewId) > 1000){
        notFound();
    }
    return (
        <div> Review {reviewId } of product {productId}</div>
    )
}