import { Injectable } from '@angular/core';

export interface CartItem {
  product: any;
  quantity: number;
}

export interface Transaction {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
}

@Injectable({
  providedIn: 'root'
})
export class Transaksi {

  private cart: CartItem[] = [];
  private transactions: Transaction[] = [];

  constructor() { }

  //ini untuk mendapatkan isi keranjang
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
//ini untuk menyimpan transaksi dan mengosongkan keranjang
  checkout(): Transaction {

    const newTransaction: Transaction = {
      id: 'TRX-' + Date.now().toString().slice(-6),
      date: new Date().toISOString(),
      items: [...this.cart],
      totalAmount: this.getTotalAmount()
    };

    this.transactions.unshift(newTransaction);

    this.clearCart();

    return newTransaction;
  }
//ini untuk mengosongkan keranjang
  clearCart() {
    this.cart = [];
  }
//ini untuk mendapatkan daftar transaksi
  getTransactions(): Transaction[] {
    return this.transactions;
  }
//ini untuk mendapatkan transaksi berdasarkan id
  getTransactionById(id: string): Transaction | undefined {
    return this.transactions.find(t => t.id === id);
  }
}