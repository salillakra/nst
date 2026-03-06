import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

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
}
