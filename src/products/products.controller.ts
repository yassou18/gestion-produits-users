import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './products.schema';

@Controller('products')
 export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}
@Post()
create(@Body() body: Product) {
    return this.productsService.create(body);
}
  @Get(':id')
findOne(@Param('id') id: string) {
  return this.productsService.findOne(id);
}
@Get()
findAll() {
  return this.productsService.findAll();
}



}


