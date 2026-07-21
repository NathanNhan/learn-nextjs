import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
    return ( 
        <nav>
            <div className="logo">
                <Image alt="trongnhandev" src="/logo-1.png" width={135} height={55} />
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