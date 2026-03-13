import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserApplicationDto } from './dto/create-user-application.dto';
import { UserApplication } from '../shared/entities/user-application.entity';
import { Degree } from '../shared/entities/degree.entity';
import { GetUser } from 'src/auth/getUser.decorator';
import { Auth } from 'src/shared/entities/auth.entity';
import { UpdateUserApplicationDto } from './dto/update-user-application.dto';
import { uploadImage } from './imageUpload';

@Injectable()
export class UserApplicationService {
  constructor(
    @InjectRepository(UserApplication)
    private readonly userRepo: Repository<UserApplication>,
    @InjectRepository(Degree)
    private readonly degreeRepo: Repository<Degree>,
  ) {}

  async createApplication(
    files: Express.Multer.File[],
    dto: CreateUserApplicationDto,
    user: Auth,
  ) {
    try {
      const { degreeID, metric, FSC } = dto;

      if (!files || files.length === 0) {
        throw new HttpException('No image uploaded', HttpStatus.BAD_REQUEST);
      }

      const degree = await this.degreeRepo.findOne({ where: { id: degreeID } });

      if (!degree) {
        throw new HttpException('Degree not found', HttpStatus.NOT_FOUND);
      }
      degree.name;

      // const imageFilenames = files.map((file) => file.filename);

      const imageFilenames: string[] = [];

      console.log('📤 Uploading images...');
      const uploaded = await uploadImage(files);
      console.log('✅ Images uploaded:', uploaded);

      for (const image of uploaded) {
        imageFilenames.push(image.downloadUrl);
      }


      console.log('📝 Creating new application...');


      const newApp = this.userRepo.create({
        degree,
        metric,
        FSC,
        submittedAt: new Date(),
        imageFile: imageFilenames,
        userId: user.id,
      });

      return await this.userRepo.save(newApp);
    } catch (error) {
      console.error('Application save error:', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        { error: 'Failed To save Application' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  getAllApplication() {
    try {
      return this.userRepo.find({
        relations: ['degree', 'user'],
        order: { createdAt: 'DESC' },
      });
    } catch (error) {
      throw error;
    }
  }

  async findById(user: Auth): Promise<UserApplication> {
    try {
      const data = await this.userRepo.findOne({
        where: { user: { id: user.id } },
        // relations: ['user', 'degree'],
      });

      if (!data) {
        throw new HttpException(
          {
            error: 'No Application found of this user',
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
        { error: 'Failed to find Application by this id' },
        HttpStatus.NOT_FOUND,
      );
    }
  }

  async update(
    files: Express.Multer.File[],
    updateUserDto: UpdateUserApplicationDto,
    user,
  ) {
    try {
      const application = await this.userRepo.findOne({
        where: { user: { id: user.id } },
      });

      if (!application) {
        throw new HttpException(
          {
            error: 'No Application found of this user',
          },
          HttpStatus.NOT_FOUND,
        );
      }

      // let imageFiles: string[] = [];
      // if (imageFiles.length > 0) {
      //   const imageFiles = files.map((file) => file.filename);
      // } else {
      //   imageFiles = application.imageFile;
      // }
       const imageFilenames: string[] = [];

      console.log('📤 Uploading images...');
      const uploaded = await uploadImage(files);
      console.log('✅ Images uploaded:', uploaded);

      for (const image of uploaded) {
        imageFilenames.push(image.downloadUrl);
      }
      const updated = this.userRepo.merge(application, {
        ...updateUserDto,
        imageFile: imageFilenames,
      });
      return await this.userRepo.save(updated);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        { error: 'Failed to Update Application' },
        HttpStatus.NOT_FOUND,
      );
    }
  }

  async remove(@GetUser() user: Auth) {
    try {
      const application = await this.userRepo.findOne({
        where: { user: { id: user.id } },
        relations: ['user'],
      });

      console.log(application?.id);
      console.log(user.id);
      if (!application) {
        throw new HttpException(
          {
            error: 'No Application found of this user',
          },
          HttpStatus.NOT_FOUND,
        );
      }

      await this.userRepo.delete(application.id);
    } catch (error) {
      console.log(error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        { error: 'Failed to remove Application' },
        HttpStatus.NOT_FOUND,
      );
    }
  }
}
