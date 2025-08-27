export enum UserType {
    user = 'user',
    ai = 'ai',
}

export class MessageEntity {
    public message: string;
    public from: UserType;

    constructor(message: string, from: UserType) {
        this.message = message;
        this.from = from;
    }
}