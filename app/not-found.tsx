'use client'
import Link from 'next/link'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react';

export default function NotFound() {
    const route = useRouter();

    useEffect(() => {
        setTimeout(() => {
            route.push('/');
        }, 3000)
    }, [])

    return (
        <div>
            <h2>Not Found</h2>
            <p>Could not find requested resource</p>
            <Link href="/">Return Home</Link>
        </div>
    )
}