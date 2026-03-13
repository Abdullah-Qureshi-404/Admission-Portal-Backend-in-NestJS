import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { DegreeService } from './degree.service';
import { CreateDegreeDto } from './dto/create-degree.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { RolesGuard } from 'src/auth/roles/roles.guard';
import { Roles } from 'src/auth/roles/roles.decorator';
import { Role } from 'src/auth/roles/roles.enum';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';


@ApiTags('Degree')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('degree')
export class DegreeController {
  constructor(private readonly degreeService: DegreeService) {}

  @Roles(Role.ADMIN)
  @Post()
  @ApiOperation({ summary: 'Only Admin can add new degree' })
  @ApiResponse({ status: 200, description: 'Registered Successfully' })
  @ApiResponse({ status: 400, description: 'Invalid Degree' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 500, description: 'Internal Server Error' })
  @ApiBody({ type: CreateDegreeDto })
  addDegree(@Body() createDegreeDto: CreateDegreeDto) {
    return this.degreeService.addDegree(createDegreeDto);
  }

  @Roles()
  @Get()
  @ApiOperation({ summary: 'Anyone can get All degrees just display' })
  @ApiResponse({ status: 200, description: 'All degree returned Successfully' })
  @ApiResponse({ status: 400, description: 'Invalid Degree' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 500, description: 'Internal Server Error' })
  getAllDegree() {
    return this.degreeService.getAllDegree();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Anyone can get degrees by ID just display' })
  @ApiResponse({ status: 200, description: 'Degree returned Successfully' })
  @ApiResponse({ status: 400, description: 'Invalid ID' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 500, description: 'Internal Server Error' })
  findDegreeByID(@Param('id') id: string) {
    return this.degreeService.findDegreeByID(id);
  }

  @Roles(Role.ADMIN)
  @Patch(':id')
  @ApiOperation({ summary: 'Only Admin can update degree status' })
  @ApiResponse({ status: 200, description: 'Degree returned Successfully' })
  @ApiResponse({ status: 400, description: 'Invalid Degree' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 500, description: 'Internal Server Error' })
  @ApiBody({ type: CreateDegreeDto })
  updateDegreeById(
    @Param('id') id: string,
    @Body() createDegreeDto: CreateDegreeDto,
  ) {
    return this.degreeService.updateDegreeById(id, createDegreeDto);
  }

  @Roles(Role.ADMIN)
  @Delete(':id')
  @ApiOperation({ summary: 'Only Admin can delete degree by ID' })
  @ApiResponse({ status: 200, description: 'Degree deleted Successfully' })
  @ApiResponse({ status: 400, description: 'Invalid Degree' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 500, description: 'Internal Server Error' })
  deleteDegreeById(@Param('id') id: string) {
    return this.degreeService.deleteDegreeById(id);
  }
}
