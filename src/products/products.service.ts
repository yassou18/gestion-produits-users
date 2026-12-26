import { Injectable } from '@nestjs/common';
import { Product, ProductDocument } from './products.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable() // injecti l service fi west l controller 

export class ProductsService {
    constructor(
        @InjectModel(Product.name) private productModel:
        Model<ProductDocument>,
    ){}
    create(data: Product){
        return this.productModel.create(data);
    }
    async findOne(id: string): Promise<Product | null> {
      return this.productModel.findById(id).exec();
    }
    async findAll(): Promise<Product[]> {
  return this.productModel.find().exec();
}
async remove(id: string) {
    const deletedProduct = await this.productModel.findByIdAndDelete(id).exec();

    return {
      message: 'Product deleted successfully',
      deletedProduct,
    };
  }
}  