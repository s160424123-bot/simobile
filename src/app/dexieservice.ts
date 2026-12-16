import { Injectable } from '@angular/core';
import Dexie from 'dexie';

export interface ProdukCache {
  id: number;
  name: string;
  stok: number;
  HargaBeli: number;
  HargaJual: number;
  gambar?: string;
}

@Injectable({ providedIn: 'root' })  
export class Dexieservice extends Dexie {
  produk: Dexie.Table<ProdukCache, number>;

  constructor() {
    super('SimobileDB');
    this.version(1).stores({
      produk: 'id, name',     
    });
    this.produk = this.table('produk');
  }

  async simpanSemuaProduk(list: ProdukCache[]): Promise<void> {
    await this.transaction('rw', this.produk, async () => {
      await this.produk.clear();
      await this.produk.bulkPut(list);
    });
  }

  async ambilSemuaProduk(): Promise<ProdukCache[]> {
    return this.produk.toArray();
  }
}