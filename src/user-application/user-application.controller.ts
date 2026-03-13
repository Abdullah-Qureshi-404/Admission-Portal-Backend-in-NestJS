import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UploadedFiles,
  UseInterceptors,
  UseGuards,
  UploadedFile,
} from '@nestjs/common';
import { UserApplicationService } from './user-application.service';
import { CreateUserApplicationDto } from './dto/create-user-application.dto';
import { UpdateUserApplicationDto } from './dto/update-user-application.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { GetUser } from 'src/auth/getUser.decorator';
import { Auth } from 'src/shared/entities/auth.entity';
import { AuthGuard } from 'src/auth/auth.guard';
import { RolesGuard } from 'src/auth/roles/roles.guard';
import { Roles } from 'src/auth/roles/roles.decorator';
import { Role } from 'src/auth/roles/roles.enum';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import multer from 'multer';

@ApiTags('User-Application')
@ApiBearerAuth()  
@UseGuards(AuthGuard, RolesGuard)
@Controller('user-application')
export class UserApplicationController {
  constructor(
    private readonly userApplicationService: UserApplicationService,
  ) {}

  @Roles(Role.USER)
  @Post()
  @ApiOperation({ summary: 'Only User can add Application' })
  @ApiResponse({
    status: 200,
    description: 'Application Registered Successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid Application' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 500, description: 'Internal Server Error' })
  @ApiBody({ type: CreateUserApplicationDto })
  @UseInterceptors(FilesInterceptor('images', 10, { storage: multer.memoryStorage() }))
  createApplication(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: CreateUserApplicationDto,
    @GetUser() user: Auth,
  ) {
    return this.userApplicationService.createApplication(files, dto, user);
  }

  @Roles(Role.USER)
  @Get()
  @ApiOperation({ summary: 'Only User can search Application' })
  @ApiResponse({
    status: 200,
    description: 'Application returned Successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid Application' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 500, description: 'Internal Server Error' })
  findMyApplication(@GetUser() user: Auth) {
    return this.userApplicationService.findById(user);
  }

  @Roles(Role.USER)
  @Patch()
  @UseInterceptors(FilesInterceptor('images', 10, { storage: multer.memoryStorage() }))
  @ApiOperation({ summary: 'Only User can Update Application' })
  @ApiResponse({ status: 200, description: 'Application Update Successfully' })
  @ApiResponse({ status: 400, description: 'Invalid Application' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 500, description: 'Internal Server Error' })
  @ApiBody({ type: UpdateUserApplicationDto })
  update(
    @GetUser() user: Auth,
    @Body() updateUserDto: UpdateUserApplicationDto,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.userApplicationService.update({files} as any, updateUserDto, user);
  }

  @Roles(Role.USER)
  @Delete()
  @ApiOperation({ summary: 'Only User can Delete Application' })
  @ApiResponse({ status: 200, description: 'Application Deleted successfully' })
  @ApiResponse({ status: 400, description: 'Invalid Application' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 500, description: 'Internal Server Error' })
  @ApiBody({ type: UpdateUserApplicationDto })
  remove(@GetUser() user: Auth) {
    return this.userApplicationService.remove(user);
  }
}
