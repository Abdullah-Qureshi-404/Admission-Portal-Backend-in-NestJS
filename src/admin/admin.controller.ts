import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { RolesGuard } from 'src/auth/roles/roles.guard';
import { Roles } from 'src/auth/roles/roles.decorator';
import { Role } from 'src/auth/roles/roles.enum';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Admin')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Roles(Role.ADMIN)
  @Get()
  @ApiOperation({
    summary: 'This will find all the application of the different users',
  })
  @ApiResponse({
    status: 200,
    description: 'All applications returned successfully',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized. Token missing or invalid',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden. Only admin can access this route',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while fetching applications',
  })
  findAll() {
    return this.adminService.findAll();
  }

  @Roles(Role.ADMIN)
  @Patch(':id')
  @ApiOperation({
    summary: 'Update the status of a user application by ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Application status updated successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid application ID',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized. Token missing or invalid',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden. Only admin can access this route',
  })
  @ApiResponse({
    status: 404,
    description: 'Application not found',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while updating status',
  })
  updateStatus(@Param('id') id: string) {
    return this.adminService.updateStatus(id);
  }

  // @Delete(':id')
  // deleteApplication(@Param('id') id:string){

  // }
}
