import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { addMinutes } from 'src/utils/addMinutes';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { GetAppointmentsQueryDto } from './dto/get-appointments.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Injectable()
export class AppointmentService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAppointmentDto) {
    const { serviceIds, ...rest } = dto;
    const newAppointment = await this.prisma.$transaction(async (tx) => {
      const services = await tx.service.findMany({
        where: { id: { in: serviceIds } },
      });

      if (services.length !== dto.serviceIds.length) {
        throw new Error('Some services not found');
      }

      let totalMinutes = 0;

      const appointmentServices = dto.serviceIds.map((serviceId, index) => {
        const service = services.find((s) => s.id === serviceId)!;

        totalMinutes += service.durationMin;

        return {
          serviceId: service.id,
          name: service.name,
          durationMin: service.durationMin,
          price: service.price,
          order: index,
        };
      });

      const endTime = addMinutes(dto.startTime, totalMinutes);

      const totalPrice = appointmentServices.reduce(
        (sum, s) => sum + s.price,
        0,
      );

      return await tx.appointment.create({
        data: {
          ...rest,
          endTime,
          totalPrice,
          services: {
            create: appointmentServices,
          },
        },
      });
    });
    return newAppointment;
    // const { price, ...rest } = dto;
    // const currentService = await this.prisma.service.findUnique({
    //   where: { id: dto.serviceId },
    // });
    // return await this.prisma.appointment.create({
    //   data: {
    //     price: currentService?.price || 0,
    //     ...rest,
    //   },
    //   include: {
    //     client: true,
    //     services: true,
    //   },
    // });
  }

  async findAll() {
    return await this.prisma.appointment.findMany({
      include: {
        client: true,
        services: true,
        master: true,
      },
    });
  }

  async findByLocationAndDate({
    date,
    locationId,
    mode,
  }: GetAppointmentsQueryDto) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    const appointments = await this.prisma.appointment.findMany({
      where: {
        locationId,
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      orderBy: {
        startTime: 'asc',
      },
      include: {
        client: true,
        services: true,
        master: true,
      },
    });
    return appointments;
  }
  async findByMasterAndDateForWeek({
    date,
    masterId,
    mode,
  }: GetAppointmentsQueryDto) {
    console.log(mode, masterId);

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    mode && endOfDay.setDate(endOfDay.getDate() + 6);
    endOfDay.setHours(23, 59, 59, 999);
    const appointments = await this.prisma.appointment.findMany({
      where: {
        masterId,
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      orderBy: {
        startTime: 'asc',
      },
      include: {
        client: true,
        services: true,
        master: true,
      },
    });
    return appointments;
  }

  findOne(id: number) {
    return `This action returns a #${id} appointment`;
  }

  update(id: number, updateAppointmentDto: UpdateAppointmentDto) {
    return `This action updates a #${id} appointment`;
  }

  remove(id: number) {
    return `This action removes a #${id} appointment`;
  }
}
