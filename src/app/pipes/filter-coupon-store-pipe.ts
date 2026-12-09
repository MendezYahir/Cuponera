import { Pipe, PipeTransform } from '@angular/core';
import { Coupon } from '../models/coupon.model';

@Pipe({
  name: 'filterCouponStore',
  standalone: true
})
export class FilterCouponStorePipe implements PipeTransform {
  transform(coupons: Coupon[], store: string): Coupon[] {
    if (!coupons || !store) {
      return [];
    }
    return coupons.filter(coupon =>
      coupon.store?.toLowerCase() === store.toLowerCase()
    );
  }
}