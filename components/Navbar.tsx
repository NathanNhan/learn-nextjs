import Link from "next/link";

const Navbar = () => {
    return ( 
        <nav>
            <div className="logo">
                <h1>Trong Nhan Dev</h1>
            </div>
            <Link href="/">
             Home
            </Link>
            <Link href="/about">
             About
            </Link>
            <Link href="/blog">
             Blog
            </Link>
            
        </nav>
     );
}
 
export default Navbar;