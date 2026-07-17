import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { Category } from '../category/category';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone:true,
  imports: [CommonModule,FormsModule ],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  searchText:string="";
  selectedCategory:string="";
  showDeleteModal=false;
  showEditModal=false;
  selectedId:number=0;
  editData:any={};

product = [
  {
    productid: 1,
    productname: "Coca",
    price: 1.50,
    qty: 300,
    description: "List Product Coca",
    created_date: new Date(),
    categoryname: "Soft Drink",
    get amount(): number {return this.qty * this.price},
    images:"https://static.vecteezy.com/system/resources/thumbnails/036/573/453/small/a-can-of-coca-cola-drink-isolated-free-png.png"
  },
  {
    productid: 2,
    productname: "ABC",
    price: 1.50,
    qty: 300,
    description: "List Product ABC",
    created_date: new Date(),
    categoryname: "Beer",
   get amount(): number {return this.qty * this.price},
   images:"https://static.wixstatic.com/media/6e3cc1_f98254d764474c21a8657f2a05123a8a~mv2.png/v1/fill/w_480,h_640,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e3cc1_f98254d764474c21a8657f2a05123a8a~mv2.png"
  },
  {
    productid: 3,
    productname: "Fanta",
    price: 1.50,
    qty: 300,
    description: "List Product Fanta",
    created_date: new Date(),
    categoryname: "Soft Drink",
    get amount(): number {return this.qty * this.price},
    images:"https://www.pngall.com/wp-content/uploads/15/Fanta-PNG-Photo.png"
  },
  {
    productid: 4,
    productname: "Anchor",
    price: 1.50,
    qty: 300,
    description: "List Product Anchor",
    created_date: new Date(),
    categoryname: "Beer",
    get amount(): number {return this.qty * this.price},
    images:"https://s.alicdn.com/@sc04/kf/A65bfcb892f6a48c896e2aa9a0088138ed.png"
  },
  {
    productid: 5,
    productname: "Cambodia",
    price: 1,
    qty: 300,
    description: "List Product Cambodia",
    created_date: new Date(),
    categoryname: "Water",
    get amount(): number {return this.qty * this.price},
    images:"https://www.monde-selection.com/wp-content/uploads/2025/05/1044847.png"
    
  },
  {
    productid: 6,
    productname: "Vital",
    price: 1,
    qty: 300,
    description: "List Product Vital",
    created_date: new Date(),
    categoryname: "Water",
    get amount(): number {return this.qty * this.price},
    images:"https://www.vital.com.kh/2018/image/cache/catalog/Vital-Bottle-1500ml-Eng-800x800.png"
    
  },

  {
    productid: 7,
    productname: "Sprite",
    price: 1.50,
    qty: 400,
    description: "List Product Sprite",
    created_date: new Date(),
    categoryname: "Soft Drink",
    get amount(): number {return this.qty * this.price},
    images:"https://static.vecteezy.com/system/resources/previews/071/508/482/non_2x/sprite-drink-in-a-can-on-a-transparent-background-free-png.png"
    
  },
  {
    productid: 8,
    productname: "Angkor",
    price: 2,
    qty: 400,
    description: "List of Angkor",
    created_date: new Date("2026-04-29"),
    categoryname: "Beer",
    get amount(): number{return this.qty * this.price},
    images:"https://media.danmurphys.com.au/dmo/product/123456789386-1.png"
  },
];
 get filteredProducts() {
    return this.product.filter((p) => {
      const matchSearch =
        p.productname.toLowerCase().includes(this.searchText.toLowerCase()) 
        || p.productid.toString().includes(this.searchText);
      const matchCategory =
        this.selectedCategory === '' || p.categoryname === 
        this.selectedCategory;

      return matchSearch && matchCategory;
        })}
 deleteProduct(id:number){
  this.selectedId=id;
  this.showDeleteModal=true;
 }
 confirmDelete(){
  this.product=this.product.filter(
    (p)=>p.productid !== this.selectedId
  );
  this.showDeleteModal=false;
  alert("Product Delete Successfully!");
 }
 cancelDelete(){
  this.showDeleteModal=false;
 }
editProduct(product: any){
  this.editData = {...product,
    created_date: new Date(product.created_date).toISOString().split('T')[0],
  };
  this.showEditModal = true;
}  
updateProduct(){
  const index = this.product.findIndex(p => p.productid === this.editData.productid);
  if(index !== -1){
  this.product[index] = this.editData;
}
this.showEditModal = false ;
alert('Product updated successfully!');

} 
}


