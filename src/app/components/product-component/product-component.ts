import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-component',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent implements OnInit {

  constructor(private _productService: ProductService,  private cdr: ChangeDetectorRef) {}
  allProductsList: any[] = [];

  productModel = {
    name: '',
    companyName: '',
    category: '',
    barCodeNo: '',
    purchasePrice: 0,
    sellPrice: 0,
    bulkPrice: 0,
    stock: '0',
    state: 'Available',
    remarks: ''
  };


  ngOnInit(): void {
    this.loadProducts();
  }

  onSubmit() {
    console.log('model product', this.productModel);

    this.productModel.stock = this.productModel.stock.toString();

    this._productService.addProduct(this.productModel).subscribe({
      next: (response) => {
        console.log('Success:', response);
        alert('Product added successfully ✅');

        // 🔄 Reset form
        this.resetForm();
         this.loadProducts();
      },
      error: (error) => {
        console.error('Error:', error);
        alert('Failed to add product ❌');
      }
    });

  }
  loadProducts() {
    this._productService.getAllProducts().subscribe({
      next: (res) => {
        this.allProductsList = [...res];
            this.cdr.detectChanges();
        console.log('Products:', this.allProductsList);
      },
      error: (err) => {
        console.error('Error loading products', err);
      }
    });

  }

  resetForm() {
    this.productModel = {
      name: '',
      companyName: '',
      category: '',
      barCodeNo: '',
      purchasePrice: 0,
      sellPrice: 0,
      bulkPrice: 0,
      stock: '0',
      state: 'Available',
      remarks: ''
    };

  }
}
