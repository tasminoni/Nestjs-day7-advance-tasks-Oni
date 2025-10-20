import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { CategoryService } from '../service/category.service';
import { ok } from '../../common/response/response-payload';

@Controller('categories')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  async create(@Body() dto: CreateCategoryDto) {
    const created = await this.categoryService.create(dto);
    return ok(created, 'Category created');
  }

  @Get()
  async list() {
    const categories = await this.categoryService.findAll();
    return ok(categories, 'Category list');
  }
}


