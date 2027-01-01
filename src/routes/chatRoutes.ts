import { ChatService } from '../services/chatService';
import { Router, type Express } from 'express';
import ChatController from '../controllers/chatController';



export function setChatRoutes(app: Express) {
    const router = Router();
    const chatController = new ChatController(new ChatService());
    app.use('/api/chat', router);
    router.post('/send', chatController.sendMessage.bind(chatController));
    router.get('/messages', chatController.getMessages.bind(chatController));
}
