import type { MessageDatasource } from "../../domain/datasources/message.datasource";
import type { MessageEntity } from "../../domain/entities/message.entity";
import type { MessageRepository } from "../../domain/repositories/message.repository";

export class MessageRepositoryImpl implements MessageRepository {

    constructor(
        private readonly messageDatasource: MessageDatasource,
    ) {}

    async addMessage(message: MessageEntity): Promise<void> {
        this.messageDatasource.addMessage(message);
    }
    getMessages(): Promise<MessageEntity[]> {
        return this.messageDatasource.getMessages();
    }
}