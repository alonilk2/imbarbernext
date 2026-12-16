const one = s=>document.querySelector(s);
const all = s=>document.querySelectorAll(s);
const root=document.documentElement;
const current={photos:["cut","fade","coach"]};
const alt={hands:'עבודת דירוג מקרוב עם מכונה ומסרק',idan:'עידן מבלייב בסינר עבודה',cut:'הדגמת תספורת במספרה',lesson:'תרגול במספרה בליווי מדריך',group:'לימוד בקבוצה מול לוח',fade:'דירוג בתספורת גברים',coach:'ליווי אישי בעמדת התספורת',student:'הדגמה מעשית במהלך שיעור'};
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
all('[data-choice]').forEach(el=>el.onclick=()=>one('select').value=el.dataset.choice);
one('form').onsubmit=e=>{
  e.preventDefault();
  one('[role=status]').textContent='ההדמיה הושלמה. באתר הפעיל תוצג הודעת הצלחה רק אחרי אישור מהשירות. כאן לא נשלח דבר.';
  e.target.reset();
};
const info={
  access:['הצהרת נגישות','טיוטת מבנה להשלמה אחרי בדיקה','נגישות האתר','נפרט את היקף הבדיקה ותאריכה, ההתאמות שנבדקו, מגבלות ידועות, חלופות לתכנים ודרך חלופית להזמנה.', 'נגישות המספרה והאקדמיה','נפרט מה יש במקום בפועל, לרבות חניה, דרך נגישה, כניסה, עמדות לימוד, שירותים וסיוע. אין בדוגמה אישור לנגישות המקום.','בקשת התאמה או דיווח על קושי','יופיעו ערוצי פנייה נגישים ופרטי רכז נגישות ככל שחלה חובת מינוי.'],
  privacy:['מדיניות פרטיות','טיוטת מבנה להשלמה לפני הפעלת הטופס','פנייה בנוגע ללימודים','הכוונה היא להשתמש בשם, בטלפון ובמסלול שבחרתם כדי להשיב לפנייה. מסירת הפרטים היא לבחירתכם. בלי מספר טלפון לא נוכל לחזור בשיחה.','מי יקבל את הפרטים?','יש לזהות את בעל השליטה ודרכי הקשר, ספקי הטופס והדואר, מטרת כל העברה, מקום ותקופת השמירה. קביעת תור עוברת לשירות חיצוני נפרד.','עיון ותיקון','נציג כתובת לפנייה לבקשת עיון במידע אישי או תיקונו, בכפוף לדין. ההודעה המלאה הנדרשת תופיע גם בטופס עצמו.'],
  terms:['תנאי שימוש','טיוטה לסקירה עסקית ומשפטית','שיחת ייעוץ','הפנייה לקבלת פרטים אינה רישום לקורס. לפני הרשמה נפרט את זהות העוסק, עלות המסלול, מה כלול בו, התנאים והמועדים.','קביעת תור','שירות ההזמנות נפתח במערכת חיצונית. תנאי התור, אמצעי תשלום ודרכי ביטול יופיעו לפני כל התחייבות בהתאם למסלול בפועל.'],
  cancel:['ביטול עסקה','הדמיה בלבד. אי אפשר למסור כאן הודעת ביטול.','ביטול תור למספרה','נציג את דרך הביטול במערכת החיצונית ואת ערוצי הפנייה הישירים של המספרה. לשינוי תור קיים השתמשו באישור ההזמנה שקיבלתם.','ביטול הרשמה לקורס','נפריד בין מסלולים ודרכי התקשרות. נפרסם את הזכויות, המועדים, דרכי ההודעה ופרטי העוסק לאחר בדיקה. כשנדרש, נפעיל בדף הבית קישור ייעודי לשליחת הודעה עם אישור קבלה.'],
  book:['קביעת תור לתספורת','המשך למערכת התורים החיצונית','מספרת מבלייב בנוף הגליל','הקישור הבא יפתח את מערכת ההזמנות האמיתית בחלון חדש. ההדמיה עצמה אינה מזמינה תור.']
};
const dialog=one('dialog'), detail=one('#detail');
const close=one('#close');
close.onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function show(key){
  const [title,sub,...rest]=info[key];
  detail.innerHTML='<h2 id="dialogTitle">'+title+'</h2><strong>'+sub+'</strong>'+rest.map((t,i)=>i%2?'<p>'+t+'</p>':'<h3>'+t+'</h3>').join('');
  if(key==='book')detail.innerHTML+='<a class="btn" href="https://calmark.io/p/ff2yx" target="_blank" rel="noopener noreferrer">לפתיחת מערכת התורים ↗</a>';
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
