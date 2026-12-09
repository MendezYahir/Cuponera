import { Injectable } from '@angular/core';
import { Coupon, ICouponData } from '../models/coupon.model';

@Injectable({
  providedIn: 'root'
})
export class CouponService {

  private couponsKey = 'user_coupons_v7';

  private initialCoupons: ICouponData[] = [
    //Walmart
    { idProduct: 'WAL_01', name: 'Manzana Roja (Malla 1kg)', discount: 15, store: 'Walmart', img: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&q=80', active: false, price: 42.50, originalPrice: 50.00 },
    { idProduct: 'WAL_02', name: 'Pechuga de Pollo 1kg', discount: 20, store: 'Walmart', img: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=400&q=80', active: false, price: 96.00, originalPrice: 120.00 },
    { idProduct: 'WAL_03', name: 'Leche Entera 1L', discount: 10, store: 'Walmart', img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=400&q=80', active: false, price: 22.50, originalPrice: 25.00 },
    { idProduct: 'WAL_04', name: 'Aceite Vegetal 1L', discount: 18, store: 'Walmart', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80', active: false, price: 41.00, originalPrice: 50.00 },
    { idProduct: 'WAL_05', name: 'Pan de Caja Bimbo', discount: 12, store: 'Walmart', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80', active: false, price: 35.00, originalPrice: 40.00 },

    // Soriana
    { idProduct: 'SOR_01', name: 'Bistec de Res 1kg', discount: 25, store: 'Soriana', img: 'https://images.unsplash.com/photo-1602470521006-59ab77068b0d?auto=format&fit=crop&w=400&q=80', active: false, price: 187.50, originalPrice: 250.00 },
    { idProduct: 'SOR_02', name: 'Plátano Tabasco 1kg', discount: 15, store: 'Soriana', img: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80', active: false, price: 25.50, originalPrice: 30.00 },
    { idProduct: 'SOR_03', name: 'Huevo Blanco 30 pzs', discount: 10, store: 'Soriana', img: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=400&q=80', active: false, price: 54.00, originalPrice: 60.00 },
    { idProduct: 'SOR_04', name: 'Arroz Morelos 1kg', discount: 20, store: 'Soriana', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80', active: false, price: 28.00, originalPrice: 35.00 },
    { idProduct: 'SOR_05', name: 'Jabón Líquido 1L', discount: 30, store: 'Soriana', img: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=400&q=80', active: false, price: 49.00, originalPrice: 70.00 },

    // Chedraui
    { idProduct: 'CHE_01', name: 'Aguacate Hass (Malla)', discount: 20, store: 'Chedraui', img: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=400&q=80', active: false, price: 64.00, originalPrice: 80.00 },
    { idProduct: 'CHE_02', name: 'Pollo Entero', discount: 15, store: 'Chedraui', img: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=400&q=80', active: false, price: 85.00, originalPrice: 100.00 },
    { idProduct: 'CHE_03', name: 'Yogurt Natural 1kg', discount: 18, store: 'Chedraui', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&q=80', active: false, price: 41.00, originalPrice: 50.00 },
    { idProduct: 'CHE_04', name: 'Papas Francesas 1kg', discount: 12, store: 'Chedraui', img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80', active: false, price: 44.00, originalPrice: 50.00 },
    { idProduct: 'CHE_05', name: 'Detergente en Polvo 1kg', discount: 25, store: 'Chedraui', img: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=400&q=80', active: false, price: 52.50, originalPrice: 70.00 },

    // Oxxo
    { idProduct: 'OXX_01', name: 'Sabritas Clásicas 45g', discount: 15, store: 'Oxxo', img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=400&q=80', active: false, price: 17.00, originalPrice: 20.00 },
    { idProduct: 'OXX_02', name: 'Cerveza Corona 6-pack', discount: 20, store: 'Oxxo', img: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=400&q=80', active: false, price: 96.00, originalPrice: 120.00 },
    { idProduct: 'OXX_03', name: 'Hielo 5kg', discount: 10, store: 'Oxxo', img: 'https://images.unsplash.com/photo-1578323851363-cf6a1a6afbb6?auto=format&fit=crop&w=400&q=80', active: false, price: 27.00, originalPrice: 30.00 },
    { idProduct: 'OXX_04', name: 'Refresco Cola 2L', discount: 12, store: 'Oxxo', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80', active: false, price: 35.00, originalPrice: 40.00 },
    { idProduct: 'OXX_05', name: 'Chocolate Snickers', discount: 25, store: 'Oxxo', img: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=400&q=80', active: false, price: 15.00, originalPrice: 20.00 },
    { idProduct: 'OXX_06', name: 'Galletas Emperador', discount: 15, store: 'Oxxo', img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=400&q=80', active: false, price: 17.00, originalPrice: 20.00 },

    // Liverpool
    { idProduct: 'LIV_01', name: 'Smart TV 55" 4K', discount: 25, store: 'Liverpool', img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=400&q=80', active: false, price: 7499.00, originalPrice: 9999.00 },
    { idProduct: 'LIV_02', name: 'Audífonos Bluetooth', discount: 30, store: 'Liverpool', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80', active: false, price: 699.00, originalPrice: 999.00 },
    { idProduct: 'LIV_03', name: 'Bocina Portátil', discount: 20, store: 'Liverpool', img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&q=80', active: false, price: 1199.00, originalPrice: 1499.00 },
    { idProduct: 'LIV_04', name: 'Licuadora 600W', discount: 18, store: 'Liverpool', img: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=400&q=80', active: false, price: 820.00, originalPrice: 1000.00 },

    // Amazon
    { idProduct: 'AMA_01', name: 'Smart TV 50" Fire TV', discount: 28, store: 'Amazon', img: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=400&q=80', active: false, price: 5799.00, originalPrice: 7999.00 },
    { idProduct: 'AMA_02', name: 'Echo Dot 5ta Gen', discount: 35, store: 'Amazon', img: 'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=400&q=80', active: false, price: 649.00, originalPrice: 999.00 },
    { idProduct: 'AMA_03', name: 'Kindle Paperwhite', discount: 20, store: 'Amazon', img: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?auto=format&fit=crop&w=400&q=80', active: false, price: 2399.00, originalPrice: 2999.00 },
    { idProduct: 'AMA_04', name: 'Cargador Inalámbrico', discount: 15, store: 'Amazon', img: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=400&q=80', active: false, price: 339.00, originalPrice: 399.00 },
    { idProduct: 'AMA_05', name: 'Mouse Inalámbrico', discount: 22, store: 'Amazon', img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&q=80', active: false, price: 311.00, originalPrice: 399.00 },
  ];

  constructor() {}

  async getCoupons(): Promise<Coupon[]> {
    const saved = localStorage.getItem(this.couponsKey);
    if (!saved) {
      localStorage.setItem(this.couponsKey, JSON.stringify(this.initialCoupons));
      return this.initialCoupons.map(c => new Coupon(c));
    }
    const data: ICouponData[] = JSON.parse(saved);
    return data.map(c => new Coupon(c));
  }

  async saveCoupons(coupons: Coupon[]): Promise<void> {
    localStorage.setItem(this.couponsKey, JSON.stringify(coupons));
  }

  getStores(coupons: Coupon[]): string[] {
    const stores = [...new Set(coupons.map(c => c.store).filter(Boolean))];
    return stores.sort();
  }
}