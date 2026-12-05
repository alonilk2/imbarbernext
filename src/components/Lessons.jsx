import CourseHeader from "./CourseHeader";
export default function Lessons() {
  return (
    <section className="third-section">
      <div className="rounded-outline"></div>
      <div className="brush brush--headline" style={{marginTop: '24px'}}>
        <h2 className="courses-title" style={{fontSize: '32px'}}>מסלולים</h2>
      </div>
      <CourseHeader
        courseType={"קורס קבוצתי"}
        lessonsCount={8}
        equipType={"ציוד מתקדם"}
      />
      <div className="course-container">
        <ul>
          <li>יחס אישי של מדריכי האקדמיה.</li>
          <li>עד חמישה תלמידים בשיעור.</li>
          <li>ציורי ראש - איך להפוך כל פנס רגיל לאומנות.</li>
          <li>עבודת מספריים - זווית גזירה, התאמת גזירה לסוג התספורת.</li>
          <li>אפשרות לפיתוח עתידי וכניסת עבודה במספרה.</li>
          <li>עבודה עם תער - איך להתאים סוגי מסגרות לכל סוג תספורת.</li>
          <li>ציוד ברמה הגבוהה ביותר.</li>
          <li>ליווי מקצועי ותרגול במהלך הקורס</li>
          <li>תורת הזקן.</li>
          <li>
            מעסק קטן לאימפריה - הגדרת יעדים מדויקים, פעולות עסקיות, בידול,
            שיווק, מיינדסט מנצח ועוד!
          </li>
          <li>תעודה שתוכיח לקהל הלקוחות שלכם שאתם מקצוענים עם תעודות</li>
        </ul>
      </div>

      <CourseHeader
        courseType={"אחד על אחד"}
        lessonsCount={8}
        equipType={"ציוד מתקדם"}
      />
      <div className="course-container">
        <ul>
          <li>יחס אישי של מדריך האקדמייה איתכם ב-4 עיניים!</li>
          <li>ציורי ראש - איך להפוך כל פנס רגיל לאומנות.</li>
          <li>עבודת מספריים - זווית גזירה, התאמת גזירה לסוג התספורת.</li>
          <li>אפשרות לפיתוח עתידי וכניסת עבודה במספרה.</li>
          <li>עבודה עם תער - איך להתאים סוגי מסגרות לכל סוג תספורת.</li>
          <li>ציוד ברמה הגבוהה ביותר.</li>
          <li>ליווי מקצועי ותרגול במהלך הקורס</li>
          <li>תורת הזקן.</li>
          <li>
            מעסק קטן לאימפריה - הגדרת יעדים מדויקים, פעולות עסקיות, בידול,
            שיווק, מיינדסט מנצח ועוד!
          </li>
          <li>תעודה שתוכיח לקהל הלקוחות שלכם שאתם מקצוענים עם תעודות</li>
          <li>אנטומיית הדירוג ואנטומייה כללית.</li>
        </ul>
      </div>
    </section>
  );
}
