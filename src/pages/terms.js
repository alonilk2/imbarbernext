import Link from "next/link";
import PolicyPage, { controller } from "@/components/PolicyPage";

export default function Terms() {
  return <PolicyPage title="תנאי שימוש">
    <p>האתר מציג מידע על המספרה ועל מסלולי הלימוד של Mavlayev Barbershop &amp; Academy ומאפשר לשלוח בקשת התעניינות. {controller ? <>מפעיל האתר: {controller}.</> : <>שם המפעיל הרשום טרם אומת.</>}</p>
    <h2>פנייה, תורים והרשמה</h2>
    <p>שליחת טופס התעניינות אינה הרשמה לקורס, אינה יוצרת חיוב ואינה מבטיחה מקום. תור במספרה נקבע בשירות התורים המקושר ומאושר רק לפי האישור המתקבל ממנו או מהמספרה. פרטי הקורס, המחיר, מועדי הלימוד והסדרי ההרשמה והביטול יימסרו לפני התחייבות או תשלום.</p>
    <h2>זכויות ופרטיות</h2>
    <p>אין בתנאים אלה כדי לגרוע מזכויות על פי דין, לרבות זכויות צרכניות ככל שהן חלות. לפרטי השימוש במידע האישי ראו <Link href="/privacy/">מדיניות פרטיות</Link>. למידע על קבלת שירות נגיש ראו <Link href="/accessibility/">הצהרת נגישות</Link>.</p>
    <h2>יצירת קשר</h2>
    <p>אפשר לפנות למספרה בטלפון <a href="tel:+972527481028">052-7481028</a> או במייל <a href="mailto:imbarberil2@gmail.com">imbarberil2@gmail.com</a>.</p>
  </PolicyPage>;
}
