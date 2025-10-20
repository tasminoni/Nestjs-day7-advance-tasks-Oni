import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CreateExpenseDto } from '../dto/create-expense.dto';
import { ExpenseService } from '../service/expense.service';
import { ok } from '../../common/response/response-payload';
import { QueryExpenseDto } from '../dto/query-expense.dto';

@Controller('expenses')
export class ExpenseController {
  constructor(private readonly expenseService: ExpenseService) {}

  @Post()
  async create(@Body() dto: CreateExpenseDto) {
    const created = await this.expenseService.create(dto);
    return ok(created, 'Expense created');
  }

  @Get()
  async list(@Query() query: QueryExpenseDto) {
    const result = await this.expenseService.findAll(query);
    return ok(result.items, 'Expense list', {
      pagination: { total: result.total, page: result.page, limit: result.limit },
    });
  }
}


