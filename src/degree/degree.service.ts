import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateDegreeDto } from './dto/create-degree.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Degree } from '../shared/entities/degree.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DegreeService {
  constructor(
    @InjectRepository(Degree) private degreeRepo: Repository<Degree>,
  ) {}

  async addDegree(createDegreeDto: CreateDegreeDto): Promise<string> {
    try {
      const { id, name, merit_criteria } = createDegreeDto;
      const isExist = await this.degreeRepo.findOne({ where: { id } });
      if (isExist) {
        throw new HttpException(
          {
            error: 'This degree already exist',
          },
          HttpStatus.BAD_REQUEST,
        );
      }
      const degree = this.degreeRepo.create({
        id,
        name,
        merit_criteria,
      });
      await this.degreeRepo.save(degree);
      return 'Degree Added Successfully';
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  async getAllDegree(): Promise<Degree[]> {
    try {
      const data = await this.degreeRepo.find();
      if (data.length === 0) {
        throw new HttpException(
          {
            error: 'No Degree in the Database',
          },
          HttpStatus.NOT_FOUND,
        );
      }
      return data;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Failed to get data from the degree Table',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findDegreeByID(id: string): Promise<Degree> {
    try {
      const result = await this.degreeRepo.findOne({ where: { id } });
      if (!result) {
        throw new HttpException(
          {
            error: 'This degree does exist',
          },
          HttpStatus.BAD_REQUEST,
        );
      }
      return result;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Failed to get data from the degree Table',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async updateDegreeById(id: string, createDegreeDto: CreateDegreeDto) {
    try {
      const found = await this.degreeRepo.findOne({ where: { id } });
      if (!found) {
        throw new HttpException(
          {
            error: 'This degree does exist',
          },
          HttpStatus.BAD_REQUEST,
        );
      }
      this.degreeRepo.merge(found, createDegreeDto);
      return await this.degreeRepo.save(found);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Failed to update degree Table',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async deleteDegreeById(id: string) {
    try {
      const degree = await this.degreeRepo.findOne({ where: { id } });
      if (!degree) {
        throw new HttpException(
          {
            error: 'This degree does exist',
          },
          HttpStatus.NOT_FOUND,
        );
      }
      await this.degreeRepo.delete(degree.id);

      return ' Degree Delete Successfully ';
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Failed to delete degree Table',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
