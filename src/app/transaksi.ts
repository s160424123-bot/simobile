// import { Injectable } from '@angular/core';
// import { ApiService } from './services/api';
// import { Observable } from 'rxjs';

// export interface CartItem {
//   product: any;
//   quantity: number;
// }

// export interface Customer {
//   id: number;
//   name: string;
//   address: string;
// }

// export interface Transaction {
//   id: string;
//   date: string;
//   customer: Customer;
//   items: CartItem[];
//   totalAmount: number;
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class Transaksi {

//   private cart: CartItem[] = [];
//   private transactions: Transaction[] = [];

//   constructor(private api: ApiService) { }

//   getCart(): CartItem[] {
//     return this.cart;
//   }

//   //ini untuk menambahkan produk ke keranjang
//   addToCart(product: any, quantity: number = 1) {
//     const existing = this.cart.find(
//       item => item.product.nama === product.nama
//     );

//     if (existing) {
//       existing.quantity += quantity;
//     } else {
//       this.cart.push({
//         product: product,
//         quantity: quantity
//       });
//     }

//     this.saveCart();
//   }

//   //ini untuk menghapus produk dari keranjang
//   hapusDariCart(index: number) {
//     this.cart.splice(index, 1);
//     this.saveCart();
//   }
//   //ini untuk menghitung total harga dari keranjang
//   getTotalAmount(): number {
//     return this.cart.reduce(
//       (sum, item) =>
//         sum + (item.product.HargaJual * item.quantity), 0);
//   }

//   checkout(): Observable<Transaction> {

//     const newTransaction: Transaction = {
//       id: 'TRX-' + Date.now().toString().slice(-6),
//       date: new Date().toISOString(),
//       customer: {
//         id: 1,
//         name: 'Budi',
//         address: 'Surabaya'
//       },
//       items: [...this.cart],
//       totalAmount: this.getTotalAmount()
//     };

//     return this.api.addTransaction(newTransaction);
//   }

//   clearCart() {
//     this.cart = [];
//   }

//   getTransactions(): Observable<Transaction[]> {
//     return this.api.getTransactions();
//   }

//   getTransactionById(id: string): Observable<Transaction> {
//     return this.api.getTransactionById(id);
//   }
// }

import { Injectable } from '@angular/core';
import { ApiService } from './services/api';
import { Observable } from 'rxjs';

export interface CartItem {
  product: any;
  quantity: number;
}

export interface Customer {
  id: number;
  name: string;
  address: string;
}

export interface Transaction {
  id: string;
  date: string;
  customer: Customer;
  items: CartItem[];
  totalAmount: number;
}

@Injectable({
  providedIn: 'root'
})
export class Transaksi {

  private cart: CartItem[] = [];
  private transactions: Transaction[] = [];

  constructor(private api: ApiService) {}

  getCart(): CartItem[] {
    return this.cart;
  }

  //ini untuk menambahkan produk ke keranjang
  addToCart(product: any, quantity: number = 1) {

    const existing = this.cart.find(
      item => item.product.nama === product.nama
    );

    if (existing) {

      existing.quantity += quantity;

    } else {

      this.cart.push({
        product: product,
        quantity: quantity
      });

    }

    console.log('================================');
    console.log('Produk ditambahkan:', product.nama);
    console.log('Jumlah:', quantity);
    console.log('Isi keranjang:', this.cart);
    console.log('Jumlah item:', this.cart.length);
    console.log('================================');
  }

  //ini untuk menghapus produk dari keranjang
  hapusDariCart(index: number) {
    this.cart.splice(index, 1);
  }
//ini untuk menghitung total harga dari keranjang
  getTotalAmount(): number {
    return this.cart.reduce(
      (sum, item) =>
        sum + (item.product.HargaJual * item.quantity),
      0
    );
  }

checkout(): Observable<Transaction> {

  const newTransaction: Transaction = {
    id: 'TRX-' + Date.now().toString().slice(-6),
    date: new Date().toISOString(),
    customer: {
      id: 1,
      name: 'Budi',
      address: 'Surabaya'
    },
    items: [...this.cart],
    totalAmount: this.getTotalAmount()
  };

  return this.api.addTransaction(newTransaction);
}

  clearCart() {
    this.cart = [];
  }

getTransactions(): Observable<Transaction[]> {
  return this.api.getTransactions();
}

getTransactionById(id: string): Observable<Transaction> {
  return this.api.getTransactionById(id);
}
}