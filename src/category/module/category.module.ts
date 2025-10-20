import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CategoryController } from '../controller/category.controller';
import { CategoryService } from '../service/category.service';
import { Category, CategorySchema } from '../schema/category.schema';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Category.name,
        useFactory: () => {
          const schema = CategorySchema;
          schema.index({ slug: 1 }, { unique: true });
          schema.index({ deletedAt: 1 });
          return schema;
        },
      },
    ]),
  ],
  controllers: [CategoryController],
  providers: [CategoryService],
  exports: [CategoryService],
})
export class CategoryModule {}


