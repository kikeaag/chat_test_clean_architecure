import type { MessageEntity } from "../entities/message.entity";

export abstract class MessageRepository {
    abstract addMessage( message: MessageEntity ): Promise<void>;
    abstract getMessages(): Promise<MessageEntity[]>;
}