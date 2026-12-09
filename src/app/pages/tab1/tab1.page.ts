import { Component, inject } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonSegment,
  IonSegmentButton, IonCard, IonCardHeader, IonCardSubtitle,
  IonCol, IonGrid, IonRow, IonIcon, IonButtons, IonButton
} from '@ionic/angular/standalone';
import { CouponService } from 'src/app/services/coupon.service';
import { ToastService } from 'src/app/services/toast.service';
import { Coupon, ICouponData } from 'src/app/models/coupon.model';
import { FilterCouponStorePipe } from 'src/app/pipes/filter-coupon-store-pipe';
import { addIcons } from 'ionicons';
import { cameraOutline, ticketOutline } from 'ionicons/icons';
import { CapacitorBarcodeScanner, CapacitorBarcodeScannerTypeHint, CapacitorBarcodeScannerScanResult } from '@capacitor/barcode-scanner';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonSegment,
    IonSegmentButton, FilterCouponStorePipe,
    IonCard, IonCardHeader, IonCardSubtitle,
    IonCol, IonGrid, IonRow, IonIcon, IonButtons, IonButton
  ],
})
export class Tab1Page {

  private couponService: CouponService = inject(CouponService);
  private toastService: ToastService = inject(ToastService);

  coupons: Coupon[] = [];
  stores: string[] = [];
  selectedStore: string = '';

  private storeLogos: { [key: string]: string } = {
    'amazon': 'assets/logos/amazon.png',
    'chedraui': 'assets/logos/chedraui.png',
    'liverpool': 'assets/logos/liverpool.png',
    'oxxo': 'assets/logos/oxxo.png',
    'soriana': 'assets/logos/soriana.png',
    'walmart': 'assets/logos/walmart.png',
};

  constructor() {
    addIcons({ cameraOutline, ticketOutline });
  }

  async ionViewWillEnter() {
    this.coupons = await this.couponService.getCoupons();
    this.stores = this.couponService.getStores(this.coupons);

    if (this.stores.length > 0 && !this.selectedStore) {
      this.selectedStore = this.stores[0];
    }
  }

  onStoreChange(event: any) {
    this.selectedStore = event.detail.value;
  }

  getStoreLogo(store: string): string {
    if (!store) return '';
    const key = store.toLowerCase().trim();
    return this.storeLogos[key] || '';
  }

  changeActive(coupon: Coupon) {
    coupon.active = !coupon.active;
    this.couponService.saveCoupons(this.coupons);
  }

  startCamera() {
    CapacitorBarcodeScanner.scanBarcode({
      hint: CapacitorBarcodeScannerTypeHint.QR_CODE
    })
    .then((resultBarcode: CapacitorBarcodeScannerScanResult) => {
      if (resultBarcode.ScanResult) {
        try {
          const couponData: ICouponData = JSON.parse(resultBarcode.ScanResult);
          const coupon = new Coupon(couponData);

          if (coupon.isValid()) {
            const couponExist = this.coupons.some((c: Coupon) => c.isEqual(coupon));

            if (!couponExist) {
              this.coupons = [...this.coupons, coupon];
              this.couponService.saveCoupons(this.coupons);
              this.stores = this.couponService.getStores(this.coupons);
              this.toastService.showToast("Cupón agregado");
            } else {
              this.toastService.showToast("El cupón ya existe");
            }
          } else {
            this.toastService.showToast("El cupón es inválido");
          }
        } catch (error) {
          console.error(error);
          this.toastService.showToast("Error en QR");
        }
      }
    });
  }
}