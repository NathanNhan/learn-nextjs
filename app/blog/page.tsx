import Link from "next/link";
import styles from "../styles/Blog.module.css";

const Blog = async () => {
    const res = await fetch("https://trongnhandev.com/wp-json/wp/v2/posts");
    const data = await res.json();
    return (
        <ul>
            {
                data.map((item: any) => (
                    <li className={styles.blogContainerList} key={item.id}>
                        <Link href={item.link}>
                            <h3>{item.title.rendered}</h3>
                        </Link>
                    </li>
                ))
            }
        </ul>
    );
}

export default Blog;