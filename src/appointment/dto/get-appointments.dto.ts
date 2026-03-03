import { IsDateString, IsOptional, IsString } from 'class-validator';

export class GetAppointmentsQueryDto {
  @IsString()
  @IsOptional()
  masterId: string;

  @IsString()
  @IsOptional()
  locationId: string;

  @IsString()
  @IsOptional()
  mode: 'day' | 'week';

  @IsDateString()
  date: string;
}
