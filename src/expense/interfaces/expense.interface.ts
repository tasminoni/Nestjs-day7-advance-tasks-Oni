export interface ExpenseEntity {
  _id: string;
  title: string;
  amount: number;
  categoryId: string;
  date: Date;
  note?: string;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}


