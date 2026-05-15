'use client'

import { useRouter } from "next/navigation";
import css from "./Home.module.css";
import { useEffect } from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "404 Not-found",
    description: "This page not found",
    openGraph: {
    title: "404 Not-found",
    description: "This page not found",
    url: process.env.OG_URL || "https://07-routing-nextjs-8kbt1iemt-lazoryshynmariias-projects.vercel.app/",
    images: [
      {
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          width: 1200,
          height: 630,
          alt: "NoteHub",
        },
    ]
  },
}

export default function NotFound() {
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => router.push("/"), 3000);
        return () => clearTimeout(timer);
    }, [router]);
    
    return (
        <div>
            <h1 className={css.title}>
                404 - Page not found
            </h1>
            <p className={css.description}>
                Sorry, the page you are looking for does not exist.
            </p>
        </div>
    );
};
