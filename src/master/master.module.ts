import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { MasterController } from './master.controller';
import { MasterService } from './master.service';

@Module({
  controllers: [MasterController],
  providers: [MasterService, PrismaService],
})
export class MasterModule {}
