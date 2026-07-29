export const getAllBlogs = async () => {
    
    const res = await fetch("https://trongnhandev.com/wp-json/wp/v2/posts");
    const data = await res.json();
    //cách 1: bắt lỗi từ api
    // if (!data.ok) {
    //     return { message: 'Failed to get all posts' }
    // }
    return data;
}


export const getDetailBlog = async (slug: string) => {
    const res = await fetch(`https://trongnhandev.com/wp-json/wp/v2/posts/${slug}`);
    const data = await res.json();
    //cách 1: bắt lỗi từ api
    // if (!data.ok) {
    //     return { message: 'Failed to get single post' }
    // }
    return data;
}
