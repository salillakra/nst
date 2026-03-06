import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/createProfile.dto';

@Injectable()
export class ProfileService {
  private profiles = [
    {
      id: randomUUID(),
      name: 'John Doe',
      age: 30,
      email: 'johndoe@gmail.com',
    },
    {
      id: randomUUID(),
      name: 'Jane Doe',
      age: 25,
      email: 'janedoe@gmail.com',
    },
    {
      id: randomUUID(),
      name: 'Bob Smith',
      age: 40,
      email: 'bobsmith@gmail.com',
    },
    {
      id: randomUUID(),
      name: 'Alice Johnson',
      age: 35,
      email: 'alicejohnson@gmail.com',
    },
  ];

  findAll() {
    return this.profiles;
  }

  findById(id: string) {
    return this.profiles.find((profile) => profile.id === id);
  }

  create(profile: CreateProfileDto) {
    const newProfile = {
      id: randomUUID(),
      ...profile,
    };
    this.profiles.push(newProfile);
    return newProfile;
  }

  update(id: string, profile: CreateProfileDto) {
    const index = this.profiles.findIndex((p) => p.id === id);

    if (index === -1) {
      return null;
    }

    const updatedProfile = {
      ...this.profiles[index],
      ...profile,
    };
    this.profiles[index] = updatedProfile;
    return updatedProfile;
  }

  remove(id: string) {
    const index = this.profiles.findIndex((p) => p.id === id);

    if (index === -1) {
      return null;
    }

    this.profiles.splice(index, 1);
    return {
      id,
      status: 'success',
      message: 'Profile deleted successfully',
    };
  }
}
