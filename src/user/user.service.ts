import { BadRequestException, Injectable } from '@nestjs/common';
import { hash } from 'argon2';
import { AuthDto } from 'src/auth/dto/auth.dto';
import { PrismaService } from 'src/prisma.service';
import { getUsername } from 'src/utils/getUsername';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    return await this.prisma.user.findMany();
  }

  async getById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        provider: true,
      },
    });
    return user;
  }

  async getByEmail(email: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        email,
      },
    });
    return user;
  }

  async create(dto: AuthDto) {
    const isExist = await this.getByEmail(dto.email);

    if (isExist)
      throw new BadRequestException('Користувач з таким Email вже існує');

    const { password, ...rest } = dto;

    return await this.prisma.user.create({
      data: {
        username: getUsername(dto.email),
        password: dto.password ? await hash(dto.password) : null,
        ...rest,
      },
    });
  }
}
