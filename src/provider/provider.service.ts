import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { ProviderDto } from './dto/provider.dto';

@Injectable()
export class ProviderService {
  constructor(private prisma: PrismaService) {}
  async create(dto: ProviderDto, userId: string) {
    const { description, name } = dto;
    const isExist = await this.prisma.provider.findUnique({
      where: {
        name,
      },
    });
    if (isExist)
      throw new BadRequestException('Майстер з такою назвою вже існує');
    return await this.prisma.provider.create({
      data: {
        userId,
        ...dto,
      },
    });
  }

  findAll() {
    return `This action returns all provider`;
  }

  findOne(id: number) {
    return `This action returns a #${id} provider`;
  }

  update(id: number, dto: ProviderDto) {
    return `This action updates a #${id} provider`;
  }

  remove(id: number) {
    return `This action removes a #${id} provider`;
  }
}
