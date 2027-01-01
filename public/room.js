const byId = id => document.getElementById(id);
const sender = byId('sender'), content = byId('content'), feed = byId('messages');
const statusLine = byId('status');
sender.value = sessionStorage.getItem('miny-name') || '';
let previous = '', reading = false, posting = false;

function make(tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  return element;
}
async function refresh(){
  if (reading || document.hidden) return;
  reading = true;
  try {
    const response = await fetch('/api/chat/messages');
    if (!response.ok) throw new Error();
    const items = await response.json();
    statusLine.textContent = 'متصل محليًا';
    const key = JSON.stringify([sender.value.trim(),items]);
    if (key === previous) return;
    previous = key;
    const atEnd = feed.scrollHeight-feed.clientHeight-feed.scrollTop < 80;
    const elements = items.map(message => {
      const card = document.createElement('article');
      if (message.sender === sender.value.trim()) card.className='mine';
      card.append(make('strong',message.sender),make('time',new Date(message.timestamp).toLocaleTimeString('ar',{hour:'2-digit',minute:'2-digit'})),make('p',message.content));
      return card;
    });
    feed.replaceChildren(...(items.length ? elements : [make('h2','ابدأ المحادثة برسالة')]));
    if (atEnd) feed.scrollTop = feed.scrollHeight;
  } catch { statusLine.textContent = 'بانتظار عودة الاتصال'; }
  finally { reading = false; }
}
byId('form').addEventListener('submit', async event => {
  event.preventDefault();
  if (posting || !sender.value.trim() || !content.value.trim()) return;
  posting = true;
  const draft = content.value;
  try {
    const response = await fetch('/api/chat/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sender:sender.value,content:draft})});
    if (!response.ok) throw new Error();
    sessionStorage.setItem('miny-name',sender.value.trim());
    if (content.value===draft) content.value='';
    content.focus();
    await refresh();
  } catch { statusLine.textContent='تعذر الإرسال. أعد المحاولة لاحقًا'; }
  finally { posting = false; }
});
document.addEventListener('visibilitychange',refresh);
refresh();
setInterval(refresh,1600);
