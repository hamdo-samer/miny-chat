export class ChatService {
    constructor(private readonly limit = 200) {}
    private messages: { id: number; sender: string; content: string; timestamp: Date }[] = [];
    private currentId: number = 1;

    saveMessage(sender: string, content: string) {
        const message = {
            id: this.currentId++,
            sender,
            content,
            timestamp: new Date(),
        };
        this.messages.push(message);
        if (this.messages.length > this.limit) this.messages.shift();
        return message;
    }

    fetchMessages(): { id: number; sender: string; content: string; timestamp: Date }[] {
        return this.messages.map(m => ({...m}));
    }
}
