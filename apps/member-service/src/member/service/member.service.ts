import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { MemberRepository } from '../repository/member.repository';
import { Member } from '../../core/entity/member.entity';
import { CreateMemberRequestDto } from '../dto/create-member-request.dto';
import { UpdateMemberRequestDto } from '../dto/update-member-request.dto';
import { DuplicateEmailException } from '../../core/exception/duplicate-email.exception';

@Injectable()
export class MemberService {
  constructor(private readonly memberRepository: MemberRepository) {}

  async getAllMembersByManagerId(managerId: string): Promise<Member[]> {
    return this.memberRepository.findAllByManagerId(managerId);
  }

  async getMemberById(managerId: string, memberId: number): Promise<Member> {
    const member = await this.memberRepository.findById(memberId);

    if (!member) {
      throw new NotFoundException(`Member not found with id: ${memberId}`);
    }

    if (member.managerId !== managerId) {
      throw new ForbiddenException('Not authorized to access this member');
    }

    return member;
  }

  async createMember(
    managerId: string,
    request: CreateMemberRequestDto,
  ): Promise<Member> {
    const existingMember = await this.memberRepository.findByEmail(request.email);

    if (existingMember) {
      throw new DuplicateEmailException('Member creation failed due to a conflict');
    }

    const member = new Member();
    member.name = request.name;
    member.email = request.email;
    member.birthDate = request.birthDate;
    member.photo = request.photo;
    member.serviceType = request.serviceType;
    member.managerId = managerId;

    return this.memberRepository.save(member);
  }

  async updateMember(
    memberId: number,
    request: UpdateMemberRequestDto,
  ): Promise<Member> {
    const member = await this.memberRepository.findById(memberId);

    if (!member) {
      throw new NotFoundException(`Member not found with id: ${memberId}`);
    }

    if (request.name !== undefined) {
      member.name = request.name;
    }
    if (request.email !== undefined) {
      member.email = request.email;
    }
    if (request.birthDate !== undefined) {
      member.birthDate = request.birthDate;
    }
    if (request.photo !== undefined) {
      member.photo = request.photo;
    }
    if (request.serviceType !== undefined) {
      member.serviceType = request.serviceType;
    }

    return this.memberRepository.save(member);
  }

  async deleteMember(memberId: number): Promise<void> {
    const exists = await this.memberRepository.existsById(memberId);

    if (!exists) {
      throw new NotFoundException(`Member not found with id: ${memberId}`);
    }

    await this.memberRepository.deleteById(memberId);
  }
}