import { Controller, Get } from '@nestjs/common';

@Controller('user')
export class UserController {
    @Get()
    getUser(){
        return "My name is Vikram Pratap Singh"
    }
}
