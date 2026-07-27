import Link from "next/link";
import styles from "../styles/Blog.module.css";
import { getAllBlogs } from "../lib/posts";

const Blog = async () => {
    const data = await getAllBlogs();
    return (
        <ul>
            {
                data.map((item: any) => (
                    <li className={styles.blogContainerList} key={item.id}>
                        <Link href={"/blog/" + item.id}>
                            <h3>{item.title.rendered}</h3>
                        </Link>
                    </li>
                ))
            }
        </ul>
    );
}

export default Blog;