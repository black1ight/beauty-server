import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { OrganisationController } from './organisation.controller';
import { OrganisationService } from './organisation.service';

@Module({
  controllers: [OrganisationController],
  providers: [OrganisationService, PrismaService],
  exports: [OrganisationService],
})
export class OrganisationModule {}
