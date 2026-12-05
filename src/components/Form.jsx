import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
const preview = process.env.NEXT_PUBLIC_SITE_PREVIEW === "true";
const serviceId = process.env.NEXT_PUBLIC_APPLICATION_SERVICE_ID?.trim();
const templateId = process.env.NEXT_PUBLIC_APPLICATION_TEMPLATE_ID?.trim();
const publicKey = process.env.NEXT_PUBLIC_APPLICATION_PUBLIC_KEY?.trim();

const controller = process.env.NEXT_PUBLIC_APPLICATION_CONTROLLER?.trim();
const privacyEmail = process.env.NEXT_PUBLIC_APPLICATION_PRIVACY_EMAIL?.trim();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const formEnabled = preview || (
  process.env.NEXT_PUBLIC_APPLICATION_FORM_ENABLED === "true" &&
  !!controller &&
  emailPattern.test(privacyEmail ?? "") && !!serviceId && !!templateId && !!publicKey);

export default function ApplicationForm() {
  const inFlight = useRef(false);
  const [state, setState] = useState("idle");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!formEnabled || inFlight.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phoneDigits = phone.replace(/\D/g, "");
    if (!name || phoneDigits.length < 7 || phoneDigits.length > 15 || !emailPattern.test(email)) {
      setState("invalid");
      return;
    }

    if (preview) {
      form.reset();
      setState("simulated");
      return;
    }

    inFlight.current = true;
    setState("loading");
    try {
      await emailjs.send(serviceId, templateId, { name, phone, email }, { publicKey });
      form.reset();
      setState("success");
    } catch {
      setState("error");
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <section className="application-panel" aria-labelledby="application-title" dir="rtl">
      <h2 id="application-title">התעניינות בלימודים באקדמיה</h2>
      {!formEnabled ? (
        <p>לפרטים על הלימודים אפשר להתקשר ל־<a href="tel:+972527481028">052-7481028</a>.</p>
      ) : (
        <>
          {preview ? (
            <p id="application-privacy">זהו טופס בדיקה בלבד. השתמשו בפרטים בדויים: השליחה מדומה, ושום פרט לא נשלח למספרה או ל־EmailJS.</p>
          ) : (
          <p id="application-privacy">
            מסירת הפרטים היא מרצון ואין חובה חוקית למסור אותם. בלי הפרטים לא נוכל לטפל בפנייה שנשלחת דרך הטופס; אפשר גם להתקשר ל־
            <a href="tel:+972527481028">052-7481028</a>.
            נשתמש בשם, בטלפון ובאימייל כדי לטפל בפנייה ולחזור אליך לגבי הלימודים.
            המידע מועבר ל־EmailJS, שמעבד אותו בארה״ב לצורך מסירת הפנייה לעסק.
            בעל השליטה במידע: {controller}. אפשר לפנות ל־
            <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>
            {" "}למימוש זכות העיון במידע ולבקשת תיקונו לפי החוק.
          </p>
          )}
          <form method="post" onSubmit={handleSubmit} aria-describedby="application-privacy" aria-busy={state === "loading"}>
            <div className="application-field">
              <label htmlFor="application-name">שם מלא (חובה)</label>
              <input id="application-name" name="name" type="text" required maxLength={100} autoComplete="name" />
            </div>
            <div className="application-field">
              <label htmlFor="application-phone">טלפון (חובה)</label>
              <input id="application-phone" name="phone" type="tel" required maxLength={25} autoComplete="tel" dir="ltr" />
            </div>
            <div className="application-field">
              <label htmlFor="application-email">אימייל (חובה)</label>
              <input id="application-email" name="email" type="email" required maxLength={254} autoComplete="email" dir="ltr" />
            </div>
            <button type="submit" disabled={!ready || state === "loading"}>{state === "loading" ? "שולח…" : "שליחת פנייה"}</button>
          </form>
          <p role="status">{state === "success" ? "הפנייה נשלחה." : state === "simulated" ? "בדיקת הטופס הצליחה. לא נשלח מידע." : ""}</p>
          <p role="alert">
            {state === "error" ? "לא הצלחנו לשלוח את הפנייה. הפרטים נשארו בטופס; אפשר לנסות שוב או להתקשר." : ""}
            {state === "invalid" ? "יש למלא שם, כתובת אימייל תקינה ומספר טלפון תקין." : ""}
          </p>
        </>
      )}
    </section>
  );
}
