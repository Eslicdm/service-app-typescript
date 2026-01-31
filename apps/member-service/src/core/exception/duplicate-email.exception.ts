import { ConflictException } from '@nestjs/common';

export class DuplicateEmailException extends ConflictException {
  constructor(message: string) {
    super(message);
    this.name = 'DuplicateEmailException';
  }
}