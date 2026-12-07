import { Injectable } from '@angular/core';
import { CustomerLogin } from '../models/customer-login.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerActivityService {
  private readonly storageKey = 'cosmeBeautyCustomerLogins';

  recordCustomerLogin(username: string): void {
    const records = this.getCustomerLogins();
    const normalizedUsername = username.trim();
    const existingRecord = records.find(
      record => record.username.toLocaleLowerCase() === normalizedUsername.toLocaleLowerCase()
    );

    if (existingRecord) {
      existingRecord.username = normalizedUsername;
      existingRecord.lastLoginAt = new Date().toISOString();
      existingRecord.loginCount += 1;
    } else {
      records.push({
        username: normalizedUsername,
        lastLoginAt: new Date().toISOString(),
        loginCount: 1
      });
    }

    localStorage.setItem(this.storageKey, JSON.stringify(records));
  }

  getCustomerLogins(): CustomerLogin[] {
    const storedRecords = localStorage.getItem(this.storageKey);
    if (!storedRecords) {
      return [];
    }

    return (JSON.parse(storedRecords) as CustomerLogin[])
      .sort((left, right) => right.lastLoginAt.localeCompare(left.lastLoginAt));
  }
}
