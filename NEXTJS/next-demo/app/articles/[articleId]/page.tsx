import Link from "next/link";
import { Suspense } from "react";
export const instant = false

export async function generateStaticParams() {
  return [{ articleId: "1" }];
}
// type Props = {
//   params: Promise<{ articleId: string }>;
//   searchParams: Promise<{ lang?: "en" | "es" | "fr" }>;
// };

// export default function NewsArticle(props: Props) {
//   return (
//     <Suspense fallback={<p>Loading article...</p>}>
//       <ArticleContent {...props} />
//     </Suspense>
//   );
// }


export default async function NewsArticle({params, searchParams}:
    {params:Promise<{articleId:string}>; searchParams:Promise<{lang?:"en"|"es"|"fr"}>}){
        const { articleId } = await params;
        const { lang="en"} = await searchParams;
    return(
        <div>
            <h1>New article {articleId}</h1>
            <p>Reading in {lang}</p>
            <div>
                <Link href={`/articles/${articleId}?lang=en`}>English</Link>
                <Link href={`/articles/${articleId}?lang=es`}>Spanish</Link>
                <Link href={`/articles/${articleId}?lang=fr`}>French</Link>
            </div>
        </div>
    )
}