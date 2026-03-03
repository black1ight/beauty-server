import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { slugGenerate } from 'src/utils/slug-generate';
import { CreateOrganisationDto } from './dto/create-organisation.dto';
import { UpdateOrganisationDto } from './dto/update-organisation.dto';

@Injectable()
export class OrganisationService {
  constructor(private prisma: PrismaService) {}
  async create(dto: CreateOrganisationDto) {
    const isExist = await this.prisma.organisation.findUnique({
      where: {
        name: dto.name,
      },
    });
    if (isExist)
      throw new BadRequestException('Організація з такою назвою вже існує');
    return await this.prisma.organisation.create({
      data: {
        slug: slugGenerate(dto.name),
        ...dto,
      },
    });
  }

  async findAll() {
    return await this.prisma.organisation.findMany();
  }

  async byProviderId(id: string) {
    return await this.prisma.organisation.findMany({
      where: {
        providerId: id,
      },
      include: {
        locations: true,
      },
    });
  }

  async findOne(id: string) {
    return await this.prisma.organisation.findUnique({ where: { id } });
  }

  update(id: string, updateOrganisationDto: UpdateOrganisationDto) {
    return `This action updates a #${id} organisation`;
  }

  remove(id: string) {
    return `This action removes a #${id} organisation`;
  }
}
