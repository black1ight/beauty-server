import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import {
  CreateMasterSpecializationDto,
  CreateSpecializationDto,
} from './dto/create-specialization.dto';
import { UpdateSpecializationDto } from './dto/update-specialization.dto';

@Injectable()
export class SpecializationService {
  constructor(private prisma: PrismaService) {}
  async create(dto: CreateSpecializationDto) {
    return await this.prisma.specialization.create({
      data: {
        ...dto,
      },
    });
  }

  attachMaster(dto: CreateMasterSpecializationDto) {
    const { masterId, specializationId } = dto;
    return this.prisma.masterSpecialization.create({
      data: {
        specializationId,
        masterId,
      },
    });
  }

  findAll() {
    return `This action returns all specialization`;
  }

  findOne(id: number) {
    return `This action returns a #${id} specialization`;
  }

  update(id: number, updateSpecializationDto: UpdateSpecializationDto) {
    return `This action updates a #${id} specialization`;
  }

  remove(id: number) {
    return `This action removes a #${id} specialization`;
  }
}
