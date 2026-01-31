import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Member } from '../../core/entity/member.entity';

@Injectable()
export class MemberRepository {
  constructor(
    @InjectRepository(Member)
    private readonly repository: Repository<Member>,
  ) {}

  async findAll(): Promise<Member[]> {
    return this.repository.find();
  }

  async findAllByManagerId(managerId: string): Promise<Member[]> {
    return this.repository.find({
      where: { managerId },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: number): Promise<Member | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findByEmail(email: string): Promise<Member | null> {
    return this.repository.findOne({ where: { email } });
  }

  async save(member: Member): Promise<Member> {
    return this.repository.save(member);
  }

  async existsById(id: number): Promise<boolean> {
    const count = await this.repository.count({ where: { id } });
    return count > 0;
  }

  async deleteById(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}