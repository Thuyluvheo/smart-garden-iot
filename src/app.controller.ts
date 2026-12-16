import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('App')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Kiểm tra trạng thái hệ thống Smart Garden IoT' })
  @ApiResponse({ status: 200, description: 'Server đang hoạt động' })
  getHealth() {
    return this.appService.getHealth();
  }
}
