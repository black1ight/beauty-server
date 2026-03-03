import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';

@Injectable()
export class LocationService {
  constructor(private prisma: PrismaService) {}
  async create(dto: CreateLocationDto) {
    const isExist = await this.prisma.location.findUnique({
      where: { name: dto.name },
    });
    if (isExist)
      throw new BadRequestException('Локація з такою назвою вже існує');
    return await this.prisma.location.create({
      data: {
        ...dto,
      },
    });
  }

  async findAll() {
    return await this.prisma.location.findMany();
  }

  async byProviderId(providerId: string) {
    return await this.prisma.location.findMany({
      where: {
        providerId,
      },
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} location`;
  }

  update(id: number, updateLocationDto: UpdateLocationDto) {
    return `This action updates a #${id} location`;
  }

  remove(id: number) {
    return `This action removes a #${id} location`;
  }
}
