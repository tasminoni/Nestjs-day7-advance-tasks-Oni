import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ExpenseController } from '../controller/expense.controller';
import { ExpenseService } from '../service/expense.service';
import { Expense, ExpenseSchema } from '../schema/expense.schema';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Expense.name,
        useFactory: () => {
          const schema = ExpenseSchema;
          schema.index({ date: 1 });
          schema.index({ categoryId: 1, date: 1 });
          schema.index({ deletedAt: 1 });
          return schema;
        },
      },
    ]),
  ],
  controllers: [ExpenseController],
  providers: [ExpenseService],
  exports: [ExpenseService],
})
export class ExpenseModule {}


