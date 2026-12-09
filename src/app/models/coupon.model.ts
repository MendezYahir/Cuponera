export interface ICouponData {
  idProduct: string;
  name: string;
  discount: number;
  store: string;           // Antes era "category"
  img: string;
  active: boolean;
  price?: number;
  originalPrice?: number;
}

export class Coupon implements ICouponData {
  idProduct: string;
  name: string;
  discount: number;
  store: string;
  img: string;
  active: boolean;
  price?: number;
  originalPrice?: number;

  constructor(data: ICouponData) {
    this.idProduct = data.idProduct || '';
    this.name = data.name || '';
    this.discount = data.discount || 0;
    this.store = data.store || '';
    this.img = data.img || '';
    this.active = data.active ?? false;
    this.price = data.price;
    this.originalPrice = data.originalPrice;
  }

  isValid(): boolean {
    return !!(this.idProduct && this.name && this.store);
  }

  isEqual(other: Coupon): boolean {
    return this.idProduct === other.idProduct;
  }
}