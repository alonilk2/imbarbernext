const one = s=>document.querySelector(s);
const all = s=>document.querySelectorAll(s);
const root=document.documentElement;
const current={photos:["facial","cut","coach"]};
const alt={facial:"מריחת מסכה במהלך טיפול פנים במבלייב",hands:'עבודת דירוג מקרוב עם מכונה ומסרק',idan:'עידן מבלייב בסינר עבודה',cut:'הדגמת תספורת במספרה',lesson:'תרגול במספרה בליווי מדריך',group:'לימוד בקבוצה מול לוח',fade:'דירוג בתספורת גברים',coach:'ליווי אישי בעמדת התספורת',student:'הדגמה מעשית במהלך שיעור'};
const picture=key=>'media/'+key+'.webp';
let position=0;
function display(n){
  position=(n+3)%3;
  const item=current.photos[position];
  one('.lead').alt=alt[item];
  one('.lead').src=picture(item);
  one('.counter b').textContent='0'+(position+1);
  one('.counter i').style.left=position*100/3+'%';
  one('.controls .sr').textContent='תמונה '+(position+1)+' מתוך 3. '+alt[item];
}
display(0);
one('.prev').onclick=()=>display(position-1);
one('.next').onclick=()=>display(position+1);
const toggle=one('#toggle');
function menu(expanded){
  toggle.setAttribute('aria-expanded',expanded);
  toggle.setAttribute('aria-label',expanded?'סגירת תפריט':'פתיחת תפריט');
}
toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')!=='true');
one('#navigation').addEventListener('click',()=>menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){menu(false);toggle.focus()}});
const interest=one('#interest');
function prepareEmail(){
 const subject=['שאלה לצוות מבלייב','טיפולי פנים','תספורת וטיפול פנים','תספורת או זקן','קורס קבוצתי','לימודי ספרות אחד על אחד'][interest.selectedIndex];
 const message=[
  'היי, רציתי לשאול את הצוות של מבלייב שאלה.',
  'היי, אשמח לקבל פרטים על ההבדל בין הטיפול הקלאסי לדלוקס ועל התורים הקרובים.',
  'היי, אפשר לקבל פרטים על תור משולב לתספורת וטיפול פנים של 70 דקות?',
  'היי, יש לי שאלה על תספורת ועיצוב זקן.',
  'היי, מתי נפתחת הקבוצה הבאה? אשמח לקבל את הימים והשעות של השיעורים ולדעת מה המחיר ואיזה ציוד מקבלים.',
  'היי, מעניין אותי המסלול האישי. אשמח לשמוע מתי אפשר להתחיל ומה המחיר.'
 ][interest.selectedIndex];
 one('.mail').href='mailto:imbarberil2@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message);
}
interest.onchange=prepareEmail;
prepareEmail();
all('[data-choice]').forEach(el=>el.onclick=()=>{interest.value=el.dataset.choice;prepareEmail()});
const info={
 access:['הצהרת נגישות','צריכים עזרה בתיאום תור, בהרשמה או בהגעה? אפשר לדבר איתנו ישירות.','גלישה באתר','אפשר לדלג לתוכן, לעבור בין הקישורים במקלדת ולבחור תמונה באמצעות כפתורי הגלריה. לחלופין, אפשר לקבוע תור ולברר על לימודים גם בטלפון.','לפני שמגיעים','המספרה והאקדמיה נמצאות בחני סנטר, הלולב 25 בנוף הגליל. לבירור על חניה נגישה, הכניסה לכיתה או התאמה בטיפול או בשיעור, פנו אלינו לפני הביקור.','נתקלת בקושי?','אפשר לפנות בטלפון או במייל ולציין באיזה עמוד ובאיזה שלב נעצרת. אין צורך לשלוח מידע רפואי.'],
 privacy:['מדיניות פרטיות','פנייה למספרה ולאקדמיה','יצירת קשר','בחירת נושא בעמוד מכינה נוסח להודעת דואר במכשיר שלך. הבחירה אינה שולחת פרטים לעסק. רק שליחה דרך אפליקציית המייל מעבירה אלינו את הכתובת ואת תוכן הפנייה כדי שנוכל להשיב. אין צורך לצרף פרטי תשלום או מסמכי זיהוי.','שירותים חיצוניים','האתר מתארח בשירות GitHub Pages. בעת גלישה, ספק האירוח עשוי לתעד נתוני חיבור, לרבות כתובת רשת. קישורים להזמנות, לניווט ולאינסטגרם מובילים לשירותים חיצוניים שמדיניות הפרטיות שלהם חלה בשימוש בהם.','עיון ותיקון','לבירור על המידע שמסרת לנו, לעיון בו או לבקשת תיקון אפשר לפנות אלינו בטלפון או במייל.'],
 terms:['תנאי שימוש','מידע על הלימודים, המספרה וטיפולי הפנים','הרשמה לקורס','בירור על קורס אינו כרוך בהרשמה, בתשלום או בשמירת מקום. לפני ההרשמה אפשר לקבל מהצוות את מועדי המפגשים, המחיר, פירוט הציוד ותנאי הביטול.','קביעת תור','לבחירת תספורת או טיפול פנים עוברים למערכת התורים החיצונית. לפני האישור כדאי לבדוק את המחיר, משך השירות והשעה שבחרת. התור נקבע עם קבלת אישור מהמערכת או מהמספרה.','שאלות ובירורים','אפשר לפנות לצוות בכל שאלה על טיפול, מסלול לימודים, תור או תנאי השירות.'],
 cancel:['שינויים וביטולים','אפשר לפנות אלינו בטלפון או במייל.','שינוי או ביטול תור','אם קיבלת קישור לניהול התור בהודעת האישור, אפשר להיעזר בו. אפשר גם להתקשר למספרה עם התאריך והשעה של התור.','ביטול הרשמה לקורס','אפשר למסור הודעת ביטול למספרה בחני סנטר, הלולב 25 בנוף הגליל, או לפנות אלינו ישירות. כדאי לציין שם, מסלול ותאריך התחלה כדי שנוכל לאתר את ההרשמה. אין לשלוח פרטי כרטיס אשראי.']
};
const dialog=one('dialog'), detail=one('#detail');
const close=one('#close');
close.onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function show(key){
  const [title,sub,...rest]=info[key];
  detail.innerHTML='<h2 id="dialogTitle">'+title+'</h2><strong>'+sub+'</strong>'+rest.map((t,i)=>i%2?'<p>'+t+'</p>':'<h3>'+t+'</h3>').join('');
  detail.innerHTML+='<div class="quick"><a href="tel:+972527481028">טלפון <bdi dir="ltr">052-7481028</bdi></a><a href="mailto:imbarberil2@gmail.com">מייל <bdi dir="ltr">imbarberil2@gmail.com</bdi></a></div>';
  dialog.showModal();
  dialog.scrollTop=0;
}
all('[data-info]').forEach(el=>el.onclick=()=>show(el.dataset.info));
for(const key of ['coach','fade','student','hands']){
 const b=document.createElement('button');
 b.innerHTML='<img loading="lazy" src="'+picture(key)+'" alt="'+alt[key]+'">';
 b.setAttribute('aria-label','הגדלה של '+alt[key]);
 b.onclick=()=>{
  detail.innerHTML='<img src="'+picture(key)+'" alt=""><p id="dialogTitle">'+alt[key]+'</p>';
  dialog.showModal();
  dialog.scrollTop=0;
 };
 one('.gallery').appendChild(b);
}
