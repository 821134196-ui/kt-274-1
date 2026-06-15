import {
  User,
  Address,
  Membership,
  TimesCard,
  Coupon,
  Store,
  ReconciliationRecord,
  ReconciliationDetail,
  MembershipInfoResponse,
  CreateAddressRequest,
  UpdateAddressRequest,
  RechargeRequest,
  ReconciliationRequest,
  ReconciliationResponse,
  StoreDailyTaskResponse,
  UserRole,
  MembershipLevel,
  CouponType,
  CouponStatus,
  ClothingCategory,
  WashProcess,
  PaymentStatus,
  ID
} from '@laundry/common';
import {
  UserRepository,
  AddressRepository,
  MembershipRepository,
  TimesCardRepository,
  CouponRepository,
  StoreRepository,
  ReconciliationRepository,
  initSampleData,
  createNewId
} from './repository';
import { v4 as uuidv4 } from 'uuid';

export function loginOrRegister(phone: string, role: UserRole): { user: User; token: string } {
  let user = UserRepository.findByPhone(phone);

  if (!user) {
    const now = new Date();
    const userId = createNewId();
    const membershipId = createNewId();

    const membership: Membership = {
      id: membershipId,
      userId,
      level: MembershipLevel.NORMAL,
      discountRate: 1,
      points: 0,
      storedValue: 0,
      timesCards: [],
      createdAt: now,
      updatedAt: now
    };
    MembershipRepository.save(membership);

    user = {
      id: userId,
      phone,
      nickname: `用户${phone.slice(-4)}`,
      role,
      membership,
      addressIds: [],
      createdAt: now,
      updatedAt: now
    };
    UserRepository.save(user);

    const welcomeCoupon: Coupon = {
      id: createNewId(),
      userId,
      type: CouponType.FIRST_ORDER,
      code: CouponRepository.generateCouponCode(),
      name: '新用户首单优惠券',
      fixedAmount: 10,
      minOrderAmount: 30,
      status: CouponStatus.ACTIVE,
      expireDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      createdAt: now,
      updatedAt: now
    };
    CouponRepository.save(welcomeCoupon);
  }

  return {
    user,
    token: `token_${user.id}_${Date.now()}`
  };
}

export function getUserById(userId: ID): User | null {
  return UserRepository.findById(userId) || null;
}

export function createAddress(userId: ID, request: CreateAddressRequest): Address {
  const now = new Date();
  const address: Address = {
    id: createNewId(),
    userId,
    name: request.name,
    phone: request.phone,
    province: request.province,
    city: request.city,
    district: request.district,
    detail: request.detail,
    longitude: request.longitude,
    latitude: request.latitude,
    isDefault: request.isDefault || false,
    tag: request.tag,
    createdAt: now,
    updatedAt: now
  };

  AddressRepository.save(address);

  if (address.isDefault) {
    AddressRepository.setDefault(userId, address.id);
  }

  return address;
}

export function updateAddress(userId: ID, request: UpdateAddressRequest): Address | null {
  const address = AddressRepository.findById(request.id);
  if (!address || address.userId !== userId) return null;

  if (request.name !== undefined) address.name = request.name;
  if (request.phone !== undefined) address.phone = request.phone;
  if (request.province !== undefined) address.province = request.province;
  if (request.city !== undefined) address.city = request.city;
  if (request.district !== undefined) address.district = request.district;
  if (request.detail !== undefined) address.detail = request.detail;
  if (request.longitude !== undefined) address.longitude = request.longitude;
  if (request.latitude !== undefined) address.latitude = request.latitude;
  if (request.tag !== undefined) address.tag = request.tag;
  if (request.isDefault !== undefined) {
    address.isDefault = request.isDefault;
    if (request.isDefault) {
      AddressRepository.setDefault(userId, address.id);
    }
  }

  address.updatedAt = new Date();
  return AddressRepository.save(address);
}

export function deleteAddress(userId: ID, addressId: ID): boolean {
  const address = AddressRepository.findById(addressId);
  if (!address || address.userId !== userId) return false;
  return AddressRepository.delete(addressId);
}

export function getUserAddresses(userId: ID): Address[] {
  return AddressRepository.findByUserId(userId);
}

export function getMembershipInfo(userId: ID): MembershipInfoResponse | null {
  const membership = MembershipRepository.findByUserId(userId);
  if (!membership) return null;

  const activeCoupons = CouponRepository.findByUserId(userId, CouponStatus.ACTIVE);

  return {
    level: membership.level,
    discountRate: membership.discountRate,
    points: membership.points,
    storedValue: membership.storedValue,
    timesCards: membership.timesCards.map(tc => ({
      id: tc.id,
      name: tc.name,
      totalTimes: tc.totalTimes,
      usedTimes: tc.usedTimes,
      expireDate: tc.expireDate
    })),
    coupons: activeCoupons.map(c => ({
      id: c.id,
      name: c.name,
      type: c.type,
      discountRate: c.discountRate,
      fixedAmount: c.fixedAmount,
      expireDate: c.expireDate
    }))
  };
}

export function rechargeStoredValue(userId: ID, request: RechargeRequest): Membership | null {
  return MembershipRepository.addStoredValue(userId, request.amount) || null;
}

export function purchaseTimesCard(
  userId: ID,
  cardTemplate: {
    name: string;
    totalTimes: number;
    applicableCategories: ClothingCategory[];
    applicableProcesses: WashProcess[];
    expireDays: number;
  }
): TimesCard {
  const now = new Date();
  const timesCard: TimesCard = {
    id: createNewId(),
    membershipId: '',
    name: cardTemplate.name,
    totalTimes: cardTemplate.totalTimes,
    usedTimes: 0,
    applicableCategories: cardTemplate.applicableCategories,
    applicableProcesses: cardTemplate.applicableProcesses,
    expireDate: new Date(now.getTime() + cardTemplate.expireDays * 24 * 60 * 60 * 1000),
    createdAt: now,
    updatedAt: now
  };

  TimesCardRepository.save(timesCard);
  MembershipRepository.addTimesCard(userId, timesCard);
  return timesCard;
}

export function getUserCoupons(userId: ID, status?: CouponStatus): Coupon[] {
  return CouponRepository.findByUserId(userId, status);
}

export function getStores(): Store[] {
  initSampleData();
  return StoreRepository.findAll();
}

export function getStoreById(storeId: ID): Store | null {
  initSampleData();
  return StoreRepository.findById(storeId) || null;
}

export function getStoreDailyTasks(storeId: ID): StoreDailyTaskResponse {
  const today = new Date().toISOString().split('T')[0];

  return {
    date: today,
    totalTasks: 50,
    completedTasks: 32,
    pendingTasks: 18,
    garmentsInStore: 120,
    garmentsToSort: 25,
    garmentsToShip: 15
  };
}

export function sortGarments(storeId: ID, garmentIds: ID[], targetStoreId: ID): boolean {
  return true;
}

export function generateReconciliation(
  request: ReconciliationRequest
): ReconciliationResponse {
  const date = request.date;
  const mockDetails: ReconciliationDetail[] = [
    { orderId: uuidv4(), garmentCount: 5, amount: 150, status: 'completed', paymentStatus: PaymentStatus.PAID },
    { orderId: uuidv4(), garmentCount: 3, amount: 90, status: 'completed', paymentStatus: PaymentStatus.PAID },
    { orderId: uuidv4(), garmentCount: 2, amount: 60, status: 'delivered', paymentStatus: PaymentStatus.PENDING }
  ];

  return {
    date,
    orderCount: mockDetails.length,
    garmentCount: mockDetails.reduce((sum, d) => sum + d.garmentCount, 0),
    totalAmount: mockDetails.reduce((sum, d) => sum + d.amount, 0),
    paidAmount: mockDetails.filter(d => d.paymentStatus === PaymentStatus.PAID).reduce((sum, d) => sum + d.amount, 0),
    pendingAmount: mockDetails.filter(d => d.paymentStatus === PaymentStatus.PENDING).reduce((sum, d) => sum + d.amount, 0),
    refundedAmount: 0
  };
}

export function getStoreGarments(storeId: ID) {
  return [];
}

export {
  UserRepository,
  AddressRepository,
  MembershipRepository,
  TimesCardRepository,
  CouponRepository,
  StoreRepository
};
