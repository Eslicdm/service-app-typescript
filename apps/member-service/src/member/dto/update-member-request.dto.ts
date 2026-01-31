import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsEmail,
  IsEnum,
  IsOptional,
  IsDateString,
  IsUrl,
} from 'class-validator';
import { ServiceType } from '../../core/entity/service-type.enum';
import { Type } from 'class-transformer';

export class UpdateMemberRequestDto {
  @ApiProperty({
    description: 'Full name of the member',
    example: 'John Doe Updated',
    required: false,
  })
  @IsOptional()
  @IsNotEmpty({ message: 'Name cannot be blank' })
  name?: string;

  @ApiProperty({
    description: 'Email address of the member',
    example: 'john.updated@example.com',
    required: false,
  })
  @IsOptional()
  @IsNotEmpty({ message: 'Email cannot be blank' })
  @IsEmail({}, { message: 'Email should be valid' })
  email?: string;

  @ApiProperty({
    description: "Member's date of birth",
    example: '2000-12-30',
    required: false,
  })
  @IsOptional()
  @IsDateString({}, { message: 'Birth date must be a valid date' })
  @Type(() => Date)
  birthDate?: Date;

  @ApiProperty({
    description: "URL of the member's profile photo",
    example: 'https://example.com/photo-updated.jpg',
    required: false,
  })
  @IsOptional()
  @IsUrl({}, { message: 'Photo must be a valid URL' })
  photo?: string;

  @ApiProperty({
    description: 'Type of service subscription for the member',
    enum: ServiceType,
    example: ServiceType.HALF_PRICE,
    required: false,
  })
  @IsOptional()
  @IsEnum(ServiceType, { message: 'Service type must be a valid enum value' })
  serviceType?: ServiceType;
}