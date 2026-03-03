export class CreateAppointmentDto {
  date: Date;
  startTime: string;
  organisationId: string;
  masterId: string;
  serviceIds: string[];
  clientId: string;
  locationId: string;
  paid: boolean;
}
