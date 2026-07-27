export const getAllBlogs = async () => {
    const res = await fetch("https://trongnhandev.com/wp-json/wp/v2/posts");
    const data = await res.json();
    return data;
}


export const getDetailBlog = async (slug: string) => {
    const res = await fetch(`https://trongnhandev.com/wp-json/wp/v2/posts/${slug}`);
    const data = await res.json();
    return data;
}
