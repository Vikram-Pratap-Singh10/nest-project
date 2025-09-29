import { Controller, Get, Param } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
    constructor(private readonly productServie:ProductService){}

    @Get()
    getAllProduct(){
        return this.productServie.getAllProducts();
    }
    @Get(':id')
    getProductById(@Param('id') id:string){
        return this.productServie.getByIdProduct(Number(id))
    }
}
