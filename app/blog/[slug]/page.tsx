
import { getDetailBlog } from "@/app/lib/posts";


const BlogDetail = async ({
    params,
}: {
    params: Promise<{ slug: string }>
}) => {
    const { slug } = await params
    //get data for blog detail
    const post = await getDetailBlog(slug);
    const { title, content } = post;

    


return (
    
    <div className="content" suppressHydrationWarning={true}>
        <h1 dangerouslySetInnerHTML={{ __html: title.rendered }}></h1>
        <div dangerouslySetInnerHTML={{ __html: content.rendered }}></div>
    </div>
);
}

export default BlogDetail;