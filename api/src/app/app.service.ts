import { Injectable } from '@nestjs/common';
import { Message } from '@p-os/shared-types';

@Injectable()
export class AppService {
  getData(): Message {
    return { 
      id: 1, 
      content: 'Hello from NestJS!', 
      createdAt: new Date() 
    };
  }
}
