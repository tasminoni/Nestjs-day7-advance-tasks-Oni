import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category, CategoryDocument } from '../schema/category.schema';
import { CreateCategoryDto } from '../dto/create-category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectModel(Category.name)
    private readonly categoryModel: Model<CategoryDocument>,
  ) {}

  async create(dto: CreateCategoryDto): Promise<CategoryDocument> {
    const created = new this.categoryModel({ ...dto });
    return await created.save();
  }

  async findAll(): Promise<CategoryDocument[]> {
    return this.categoryModel.find({ deletedAt: null }).sort({ name: 1 }).lean(false);
  }
}


