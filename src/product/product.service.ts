import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
    private products = [
        { id: 1, name: "Mobile", price: 15999 },
        { id: 2, name: "Tablet", price: 79999 },
        { id: 3, name: "Laptop", price: 5999 }
    ]
    getAllProducts(){
        return this.products;
    }
    getByIdProduct(id:number){
        return this.products.find((product)=>product.id===id)
    }
}
