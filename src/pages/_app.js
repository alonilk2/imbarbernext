import "@/styles/globals.css";
import '../../App.min.css'

export default function App({ Component, pageProps }) {
  const preview = process.env.NEXT_PUBLIC_SITE_PREVIEW === "true";
  return <>
    {preview && <div className="preview-banner" lang="he" dir="rtl">גרסת בדיקה בלבד. הטופס אינו שולח נתונים והתכנים המשפטיים עדיין בבדיקה.</div>}
    <Component {...pageProps} />
  </>;
}
