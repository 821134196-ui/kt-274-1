import {
  User,
  Address,
  Membership,
  TimesCard,
  Coupon,
  Store,
  ReconciliationRecord,
  ReconciliationDetail,
  UserRole,
  MembershipLevel,
  CouponType,
  CouponStatus,
  ID
} from '@laundry/common';
import { v4 as uuidv4 } from 'uuid';
import { MEMBERSHIP_DISCOUNT_RATES } from '@laundry/common';

const users = new Map<ID, User>();
const addresses = new Map<ID, Address>();
const memberships = new Map<ID, Membership>();
const timesCards = new Map<ID, TimesCard>();
const coupons = new Map<ID, Coupon>();
const stores = new Map<ID, Store>();
const reconciliationRecords = new Map<ID, ReconciliationRecord>();

function createNewId(): ID {
  return uuidv4();
}

export const UserRepository = {
  save(user: User): User {
    users.set(user.id, user);
    return user;
  },

  findById(id: ID): User | undefined {
    return users.get(id);
  },

  findByPhone(phone: string): User | undefined {
    return Array.from(users.values()).find(u => u.phone === phone);
  },

  findByRole(role: UserRole): User[] {
    return Array.from(users.values()).filter(u => u.role === role);
  }
};

export const AddressRepository = {
  save(address: Address): Address {
    addresses.set(address.id, address);
    const user = users.get(address.userId);
    if (user) {
      if (!user.addressIds.includes(address.id)) {
        user.addressIds.push(address.id);
      }
      if (address.isDefault) {
        user.defaultAddressId = address.id;
      }
    }
    return address;
  },

  findById(id: ID): Address | undefined {
    return addresses.get(id);
  },

  findByUserId(userId: ID): Address[] {
    return Array.from(addresses.values())
      .filter(a => a.userId === userId)
      .sort((a, b) => {
        if (a.isDefault && !b.isDefault) return -1;
        if (!a.isDefault && b.isDefault) return 1;
        return b.updatedAt.getTime() - a.updatedAt.getTime();
      });
  },

  setDefault(userId: ID, addressId: ID): void {
    const userAddresses = this.findByUserId(userId);
    userAddresses.forEach(a => {
      a.isDefault = a.id === addressId;
      if (a.isDefault) {
        const user = users.get(userId);
        if (user) user.defaultAddressId = a.id;
      }
    });
  },

  delete(id: ID): boolean {
    const address = addresses.get(id);
    if (!address) return false;
    const user = users.get(address.userId);
    if (user) {
      user.addressIds = user.addressIds.filter(aid => aid !== id);
      if (user.defaultAddressId === id) {
        user.defaultAddressId = undefined;
      }
    }
    return addresses.delete(id);
  }
};

export const MembershipRepository = {
  save(membership: Membership): Membership {
    memberships.set(membership.id, membership);
    return membership;
  },

  findById(id: ID): Membership | undefined {
    return memberships.get(id);
  },

  findByUserId(userId: ID): Membership | undefined {
    return Array.from(memberships.values()).find(m => m.userId === userId);
  },

  updateLevel(userId: ID, level: MembershipLevel): Membership | undefined {
    const membership = this.findByUserId(userId);
    if (!membership) return undefined;
    membership.level = level;
    membership.discountRate = MEMBERSHIP_DISCOUNT_RATES[level];
    membership.updatedAt = new Date();
    return membership;
  },

  addPoints(userId: ID, points: number): Membership | undefined {
    const membership = this.findByUserId(userId);
    if (!membership) return undefined;
    membership.points += points;
    membership.updatedAt = new Date();
    return membership;
  },

  addStoredValue(userId: ID, amount: number): Membership | undefined {
    const membership = this.findByUserId(userId);
    if (!membership) return undefined;
    membership.storedValue += amount;
    membership.updatedAt = new Date();
    return membership;
  },

  deductStoredValue(userId: ID, amount: number): boolean {
    const membership = this.findByUserId(userId);
    if (!membership || membership.storedValue < amount) return false;
    membership.storedValue -= amount;
    membership.updatedAt = new Date();
    return true;
  },

  addTimesCard(userId: ID, timesCard: TimesCard): Membership | undefined {
    const membership = this.findByUserId(userId);
    if (!membership) return undefined;
    membership.timesCards.push(timesCard);
    timesCards.set(timesCard.id, timesCard);
    membership.updatedAt = new Date();
    return membership;
  }
};

export const TimesCardRepository = {
  save(card: TimesCard): TimesCard {
    timesCards.set(card.id, card);
    return card;
  },

  findById(id: ID): TimesCard | undefined {
    return timesCards.get(id);
  },

  findByMembershipId(membershipId: ID): TimesCard[] {
    return Array.from(timesCards.values()).filter(c => {
      const m = memberships.get(membershipId);
      return m?.timesCards.some(tc => tc.id === c.id);
    });
  },

  useTimes(id: ID, times: number = 1): boolean {
    const card = timesCards.get(id);
    if (!card || card.usedTimes + times > card.totalTimes) return false;
    card.usedTimes += times;
    card.updatedAt = new Date();
    return true;
  },

  getRemainingTimes(id: ID): number {
    const card = timesCards.get(id);
    if (!card) return 0;
    return card.totalTimes - card.usedTimes;
  }
};

export const CouponRepository = {
  save(coupon: Coupon): Coupon {
    coupons.set(coupon.id, coupon);
    return coupon;
  },

  findById(id: ID): Coupon | undefined {
    return coupons.get(id);
  },

  findByUserId(userId: ID, status?: CouponStatus): Coupon[] {
    let result = Array.from(coupons.values()).filter(c => c.userId === userId);
    if (status) {
      result = result.filter(c => c.status === status);
    }
    return result.sort((a, b) => a.expireDate.getTime() - b.expireDate.getTime());
  },

  markUsed(id: ID, orderId: ID): boolean {
    const coupon = coupons.get(id);
    if (!coupon || coupon.status !== CouponStatus.ACTIVE) return false;
    coupon.status = CouponStatus.USED;
    coupon.usedOrderId = orderId;
    coupon.updatedAt = new Date();
    return true;
  },

  generateCouponCode(): string {
    return 'CP' + Math.random().toString(36).substring(2, 10).toUpperCase();
  }
};

export const StoreRepository = {
  save(store: Store): Store {
    stores.set(store.id, store);
    return store;
  },

  findById(id: ID): Store | undefined {
    return stores.get(id);
  },

  findAll(): Store[] {
    return Array.from(stores.values());
  },

  findByDistrict(province: string, city: string, district: string): Store[] {
    return Array.from(stores.values()).filter(
      s => s.province === province && s.city === city && s.district === district
    );
  }
};

export const ReconciliationRepository = {
  save(record: ReconciliationRecord): ReconciliationRecord {
    reconciliationRecords.set(record.id, record);
    return record;
  },

  findById(id: ID): ReconciliationRecord | undefined {
    return reconciliationRecords.get(id);
  },

  findByStoreId(storeId: ID, date?: string): ReconciliationRecord[] {
    let result = Array.from(reconciliationRecords.values()).filter(r => r.storeId === storeId);
    if (date) {
      result = result.filter(r => r.date === date);
    }
    return result.sort((a, b) => b.date.localeCompare(a.date));
  },

  findByFactoryId(factoryId: ID, date?: string): ReconciliationRecord[] {
    let result = Array.from(reconciliationRecords.values()).filter(r => r.factoryId === factoryId);
    if (date) {
      result = result.filter(r => r.date === date);
    }
    return result.sort((a, b) => b.date.localeCompare(a.date));
  },

  findByDate(date: string): ReconciliationRecord[] {
    return Array.from(reconciliationRecords.values()).filter(r => r.date === date);
  }
};

export function initSampleData(): void {
  if (stores.size > 0) return;

  const sampleStores: Store[] = [
    {
      id: createNewId(),
      name: '浦东陆家嘴门店',
      code: 'ST001',
      address: '陆家嘴环路1000号',
      province: '上海市',
      city: '上海市',
      district: '浦东新区',
      workerIds: [],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: createNewId(),
      name: '静安寺门店',
      code: 'ST002',
      address: '南京西路1688号',
      province: '上海市',
      city: '上海市',
      district: '静安区',
      workerIds: [],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: createNewId(),
      name: '徐家汇门店',
      code: 'ST003',
      address: '虹桥路1号',
      province: '上海市',
      city: '上海市',
      district: '徐汇区',
      workerIds: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  sampleStores.forEach(s => stores.set(s.id, s));
}

export { createNewId };
