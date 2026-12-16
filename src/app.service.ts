import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      service: 'Smart Garden IoT API',
      timestamp: new Date().toISOString(),
    };
  }
}
