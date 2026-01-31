import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { MemberService } from '../service/member.service';
import { CreateMemberRequestDto } from '../dto/create-member-request.dto';
import { UpdateMemberRequestDto } from '../dto/update-member-request.dto';
import { Member } from '../../core/entity/member.entity';
import { JwtAuthGuard, RolesGuard } from '../../core/config/security.config';
import { Roles, UserId } from '../../core/config/auth.decorators';

@ApiTags('Member Management')
@ApiBearerAuth()
@Controller('members')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MemberController {
  constructor(private readonly memberService: MemberService) {}

  @Get()
  @Roles('manager', 'admin')
  @ApiOperation({
    summary: 'Get all members for a manager',
    description:
      'Retrieves a list of all members associated with the authenticated manager. The manager is identified by the subject of the JWT.',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved the list of members',
    type: [Member],
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT is missing or invalid',
  })
  @ApiResponse({
    status: 403,
    description: "Forbidden - User does not have 'manager' or 'admin' role",
  })
  async getAllMembersByManagerId(@UserId() managerId: string): Promise<Member[]> {
    return this.memberService.getAllMembersByManagerId(managerId);
  }

  @Get(':memberId')
  @Roles('manager', 'admin')
  @ApiOperation({
    summary: 'Get a member by ID',
    description: 'Retrieves a single member by their ID',
  })
  @ApiParam({
    name: 'memberId',
    type: 'number',
    description: 'The ID of the member',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved the member',
    type: Member,
  })
  @ApiResponse({ status: 404, description: 'Member not found' })
  @ApiResponse({ status: 403, description: 'Not authorized to access this member' })
  async getMemberById(
    @UserId() managerId: string,
    @Param('memberId', ParseIntPipe) memberId: number,
  ): Promise<Member> {
    return this.memberService.getMemberById(managerId, memberId);
  }

  @Post()
  @Roles('manager', 'admin')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a new member',
    description: 'Creates a new member associated with the authenticated manager',
  })
  @ApiResponse({
    status: 201,
    description: 'Member successfully created',
    type: Member,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - Invalid input data',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - Email already exists',
  })
  async createMember(
    @UserId() managerId: string,
    @Body() request: CreateMemberRequestDto,
  ): Promise<Member> {
    return this.memberService.createMember(managerId, request);
  }

  @Put(':memberId')
  @Roles('manager', 'admin')
  @ApiOperation({
    summary: 'Update a member',
    description: 'Updates an existing member by their ID',
  })
  @ApiParam({
    name: 'memberId',
    type: 'number',
    description: 'The ID of the member to update',
  })
  @ApiResponse({
    status: 200,
    description: 'Member successfully updated',
    type: Member,
  })
  @ApiResponse({ status: 404, description: 'Member not found' })
  async updateMember(
    @Param('memberId', ParseIntPipe) memberId: number,
    @Body() request: UpdateMemberRequestDto,
  ): Promise<Member> {
    return this.memberService.updateMember(memberId, request);
  }

  @Delete(':memberId')
  @Roles('manager', 'admin')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete a member',
    description: 'Deletes a member by their ID',
  })
  @ApiParam({
    name: 'memberId',
    type: 'number',
    description: 'The ID of the member to delete',
  })
  @ApiResponse({ status: 204, description: 'Member successfully deleted' })
  @ApiResponse({ status: 404, description: 'Member not found' })
  async deleteMember(
    @Param('memberId', ParseIntPipe) memberId: number,
  ): Promise<void> {
    await this.memberService.deleteMember(memberId);
  }
}