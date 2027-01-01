const test=require('node:test');
const assert=require('node:assert/strict');
const {once}=require('node:events');
const {createApp}=require('../dist/app');
const {ChatService}=require('../dist/services/chatService');
test('memory remains bounded',()=>{
  const chat=new ChatService(2);
  for(const text of ['a','b','c'])chat.saveMessage('test',text);
  assert.deepEqual(chat.fetchMessages().map(m=>m.content),['b','c']);
});
test('local API round trip and validation',async t=>{
 const server=createApp().listen(0,'127.0.0.1');
 t.after(()=>server.close());
 await once(server,'listening');
 const origin='http://127.0.0.1:'+server.address().port;
 const send=(body,o=origin)=>fetch(origin+'/api/chat/send',{method:'POST',headers:{origin:o,'Content-Type':'application/json'},body:JSON.stringify(body)});
 const message={sender:'اختبار',content:'مرحبا'};
 assert.equal((await send(message,'https://example.invalid')).status,403);
 assert.equal((await send({...message,content:'  '})).status,400);
 assert.equal((await send({...message,content:'x'.repeat(1001)})).status,400);
 const saved=await send(message);
 assert.equal(saved.status,201);
 const result=await (await fetch(origin+'/api/chat/messages')).json();
 assert.deepEqual(result,[await saved.json()]);
 assert.equal(result[0].content,message.content);
});
