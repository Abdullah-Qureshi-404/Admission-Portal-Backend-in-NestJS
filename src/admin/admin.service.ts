import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserApplication } from '../shared/entities/user-application.entity';
import { Repository } from 'typeorm';
import { Status } from 'src/user-application/enum/applicationStatus.enum';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(UserApplication)
    private readonly userRepo: Repository<UserApplication>,
  ) {}

  findAll() {
    try {
      return this.userRepo.find({ order: { createdAt: 'DESC' } });
    } catch (error) {
      throw error;
    }
  }

  async updateStatus(id: string) {
    try {
      const application = await this.userRepo.findOne({
        where: { id },
        relations: ['degree'],
      });
      if (!application) {
        throw new HttpException(
          { error: 'Application Not found by this ID' },
          HttpStatus.NOT_FOUND,
        );
      }

      //merit_calculation = metric*50% + fsc*50%

      const merit = application.metric * 0.5 + application.FSC * 0.5;
      application.meritScore = merit;

      if (merit < application.degree.merit_criteria) {
        application.status = Status.REJECTED;
        await this.userRepo.save(application);
        return 'Application has been rejected,Your merit is below the Degree Criteria';
      } else {
        application.status = Status.APPROVED;
        await this.userRepo.save(application);
        return 'Application has been Accepted';
      }
    } catch (error) {
      console.log(error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        { error: 'Something went wrong while updating application status' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
