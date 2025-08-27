import type { MessageEntity } from "../entities/message.entity";

export abstract class MessageDatasource {
    abstract addMessage( message: MessageEntity ): Promise<void>;
    abstract getMessages(): Promise<MessageEntity[]>;
}