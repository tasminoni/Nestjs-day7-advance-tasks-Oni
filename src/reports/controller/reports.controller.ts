import { Controller, Get, Query } from '@nestjs/common';
import { ReportsService } from '../service/reports.service';
import { ok } from '../../common/response/response-payload';
import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';

class ReportsQueryDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(12)
  month: number;

  @Type(() => Number)
  @IsInt()
  year: number;
}

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('summary')
  async summary(@Query() q: ReportsQueryDto) {
    const result = await this.reportsService.monthlySummary(q.year, q.month);
    return ok(result, 'Monthly summary');
  }
}


