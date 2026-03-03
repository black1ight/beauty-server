import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppointmentModule } from './appointment/appointment.module';
import { AuthModule } from './auth/auth.module';
import { LocationModule } from './location/location.module';
import { MasterModule } from './master/master.module';
import { OrganisationModule } from './organisation/organisation.module';
import { PrismaService } from './prisma.service';
import { ProviderModule } from './provider/provider.module';
import { ServiceModule } from './service/service.module';
import { UserModule } from './user/user.module';
import { SpecializationModule } from './specialization/specialization.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    UserModule,
    ProviderModule,
    OrganisationModule,
    LocationModule,
    MasterModule,
    ServiceModule,
    AppointmentModule,
    SpecializationModule,
  ],
  providers: [PrismaService],
})
export class AppModule {}
