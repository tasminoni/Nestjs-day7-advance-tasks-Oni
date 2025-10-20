import { Type } from 'class-transformer';
import { IsInt, IsMongoId, IsOptional, Max, Min } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class QueryExpenseDto extends PaginationDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(12)
  month?: number; // 1-12

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  year?: number; // e.g. 2025

  @IsOptional()
  @IsMongoId()
  categoryId?: string;
}


