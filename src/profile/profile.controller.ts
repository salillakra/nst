import {
  Controller,
  Get,
  Param,
  Query,
  Post,
  Body,
  HttpCode,
  Put,
  Delete,
  HttpStatus,
} from '@nestjs/common';
import { CreateProfileDto } from './dto/createProfile.dto';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  findAllProfiles() {
    return this.profileService.findAll();
  }

  @Get()
  getProfile(@Query('id') id: string): any {
    return [
      {
        id,
      },
    ];
  }

  @Get(':id')
  getProfileById(@Param('id') id: string) {
    const profile = this.profileService
      .findAll()
      .find((profile) => profile.id === id);
    return {
      profile,
    };
  }

  @Post()
  @HttpCode(201)
  createProfile(@Body() createProfileDto: CreateProfileDto) {
    return {
      status: 'success',
      data: createProfileDto,
    };
  }

  @Put(':id')
  updateProfile(
    @Param('id') id: string,
    @Body() updateProfileDto: CreateProfileDto,
  ) {
    return {
      id,
      status: 'success',
      data: updateProfileDto,
    };
  }

  // Delete profile
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // 204 No Content
  deleteProfile(@Param('id') id: string) {
    return {
      id,
      status: 'success',
      message: 'Profile deleted successfully',
    };
  }
}
