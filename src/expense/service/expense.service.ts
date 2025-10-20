import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Expense, ExpenseDocument } from '../schema/expense.schema';
import { CreateExpenseDto } from '../dto/create-expense.dto';
import { QueryExpenseDto } from '../dto/query-expense.dto';

@Injectable()
export class ExpenseService {
  constructor(
    @InjectModel(Expense.name)
    private readonly expenseModel: Model<ExpenseDocument>,
  ) {}

  async create(dto: CreateExpenseDto): Promise<ExpenseDocument> {
    const created = new this.expenseModel({ ...dto });
    return await created.save();
  }

  async findAll(query: QueryExpenseDto) {
    const { page = 1, limit = 10, month, year, categoryId } = query;

    const filter: Record<string, unknown> = { deletedAt: null };
    if (categoryId) filter['categoryId'] = new Types.ObjectId(categoryId);
    if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 1);
      filter['date'] = { $gte: start, $lt: end };
    }

    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      this.expenseModel
        .find(filter)
        .sort({ date: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(false),
      this.expenseModel.countDocuments(filter),
    ]);

    return { items, total, page, limit };
  }

  async monthlySummary(year: number, month: number, categoryId?: string) {
    const match: any = { deletedAt: null };
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    match.date = { $gte: start, $lt: end };
    if (categoryId) match.categoryId = new Types.ObjectId(categoryId);

    const pipeline: any[] = [
      { $match: match },
      {
        $group: {
          _id: '$categoryId',
          total: { $sum: '$amount' },
        },
      },
    ];

    const [byCategory] = await Promise.all([
      this.expenseModel.aggregate(pipeline),
    ]);

    const total = byCategory.reduce((acc, row) => acc + row.total, 0);
    return { total, byCategory };
  }
}


