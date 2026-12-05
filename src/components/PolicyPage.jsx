import Head from "next/head";
import Link from "next/link";
import Footer from "./Footer";

export const privacyEmail = process.env.NEXT_PUBLIC_APPLICATION_PRIVACY_EMAIL || "imbarberil2@gmail.com";
export const controller = process.env.NEXT_PUBLIC_APPLICATION_CONTROLLER;
export const preview = process.env.NEXT_PUBLIC_SITE_PREVIEW === "true";

export default function PolicyPage({ title, children }) {
  return <>
    <Head><title>{title} | Mavlayev Barbershop & Academy</title></Head>
    <main className="policy-page" dir="rtl">
      <p><Link href="/">חזרה לדף הבית</Link></p>
      <h1>{title}</h1>
      {children}
      <p>עודכן: 5 בדצמבר 2026</p>
    </main>
    <Footer />
  </>;
}
