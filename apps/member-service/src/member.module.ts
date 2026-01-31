import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {MemberRepository} from "./member/repository/member.repository";
import {MemberService} from "./member/service/member.service";
import {MemberController} from "./member/controller/member.controller";
import {Member} from "./core/entity/member.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Member])],
  controllers: [MemberController],
  providers: [MemberService, MemberRepository],
  exports: [MemberService, MemberRepository],
})
export class MemberModule {}