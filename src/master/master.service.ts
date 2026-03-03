import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateMasterDto } from './dto/create-master.dto';
import { UpdateMasterDto } from './dto/update-master.dto';

@Injectable()
export class MasterService {
  constructor(private prisma: PrismaService) {}
  async create(dto: CreateMasterDto) {
    const { locationId, ...rest } = dto;
    return await this.prisma.master.create({
      data: {
        ...rest,

        locations: {
          create: {
            locationId: locationId,
            isActive: true,
          },
        },
      },
    });
  }

  async findAll() {
    return await this.prisma.master.findMany({
      include: { organisation: true, locations: true, appointments: true },
    });
  }

  async byLocationId(id: string) {
    return await this.prisma.master.findMany({
      where: {
        locations: { some: { locationId: id } },
      },
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} master`;
  }

  update(id: number, updateMasterDto: UpdateMasterDto) {
    return `This action updates a #${id} master`;
  }

  remove(id: number) {
    return `This action removes a #${id} master`;
  }
}
