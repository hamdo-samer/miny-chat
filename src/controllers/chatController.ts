import type { Request, Response } from 'express';
import { ChatService } from '../services/chatService';

export default class ChatController {
  constructor(private readonly chatService: ChatService) {}

  sendMessage(req: Request, res: Response) {
    const { sender, content } = req.body ?? {};
    if (typeof sender !== 'string' || typeof content !== 'string' ||
        !sender.trim() || !content.trim() || sender.length > 32 ||
        content.length > 1000 || /[\u0000-\u001f\u007f]/u.test(sender)) {
      res.status(400).json({error:'تحقق من الاسم ونص الرسالة'});
      return;
    }
    res.status(201).json(this.chatService.saveMessage(sender.trim(), content.trim()));
  }

  getMessages(_req: Request, res: Response) {
    res.json(this.chatService.fetchMessages());
  }
}
