import express, { type NextFunction, type Request, type Response } from 'express';
import path from 'node:path';
import { setChatRoutes } from './routes/chatRoutes';

export function createApp(){
  const app = express();
  app.disable('x-powered-by');
  let sends: number[] = [];
  app.use((req,res,next)=>{
    const host=req.headers.host || '';
    if (!/^(127\.0\.0\.1|localhost)(:\d{1,5})?$/.test(host)
        || !['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress || '')) {
      res.sendStatus(403); return;
    }
    res.set('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'");
    res.set('X-Content-Type-Options','nosniff');
    res.set('Cache-Control','no-store');
    if (req.method === 'POST') {
      if (req.get('origin') !== 'http://' + host || !req.is('application/json')) {
        res.sendStatus(403); return;
      }
      sends=sends.filter(t=>t>Date.now()-60000);
      if(sends.length>=60){res.status(429).json({error:'انتظر قليلًا قبل المتابعة'});return}
      sends.push(Date.now());
    }
    next();
  });
  app.use(express.json({limit:'8kb'}));
  app.use(express.static(path.join(__dirname,'../public')));
  setChatRoutes(app);
  app.use((err: {status?:number}, _req:Request,res:Response,_next:NextFunction)=>{
    res.status(err.status===413?413:400).json({error:'تعذرت قراءة الطلب'});
  });
  return app;
}
if(require.main===module) {
  const port=Number(process.env.PORT||3100);
  createApp().listen(port,'127.0.0.1',()=>console.log('Miny Chat • http://127.0.0.1:'+port));
}
