import { Controller, Post, Body } from '@nestjs/common';
import { UserService } from './user.service';
import { CheckTicketsDto } from './dto/check-tickets.dto';

@Controller('api/users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('history')
  findHistory(@Body() checkTicketsDto: CheckTicketsDto) {
    return this.userService.findUserHistory(checkTicketsDto);
  }
}
