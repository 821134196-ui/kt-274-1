export const API_ROUTES = {
  AUTH: {
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me'
  },
  USER: {
    BASE: '/api/users',
    PROFILE: '/api/users/profile',
    ADDRESSES: '/api/users/addresses',
    ADDRESS: (id: string) => `/api/users/addresses/${id}`
  },
  ORDER: {
    BASE: '/api/orders',
    ESTIMATE: '/api/orders/estimate',
    LIST: '/api/orders',
    CREATE: '/api/orders',
    DETAIL: (id: string) => `/api/orders/${id}`,
    CANCEL: (id: string) => `/api/orders/${id}/cancel`,
    PAY: (id: string) => `/api/orders/${id}/pay`,
    REFUND: (id: string) => `/api/orders/${id}/refund`,
    REVIEW: (id: string) => `/api/orders/${id}/review`,
    TRACK: (id: string) => `/api/orders/${id}/track`
  },
  APPOINTMENT: {
    BASE: '/api/appointments',
    AVAILABLE: '/api/appointments/available',
    RESCHEDULE: (id: string) => `/api/appointments/${id}/reschedule`
  },
  RIDER: {
    BASE: '/api/riders',
    TASKS: '/api/riders/tasks',
    TASK: (id: string) => `/api/riders/tasks/${id}`,
    ACCEPT: (id: string) => `/api/riders/tasks/${id}/accept`,
    COMPLETE: (id: string) => `/api/riders/tasks/${id}/complete`,
    LOCATION: (id: string) => `/api/riders/tasks/${id}/location`
  },
  FACTORY: {
    BASE: '/api/factories',
    CHECKIN: (id: string) => `/api/factories/${id}/checkin`,
    GARMENT_STATUS: '/api/factories/garments/status',
    BATCH_STATUS: '/api/factories/batches/status',
    BATCHES: '/api/factories/batches',
    EXCEPTIONS: '/api/factories/exceptions'
  },
  EXCEPTION: {
    BASE: '/api/exceptions',
    REPORT: '/api/exceptions/report',
    CONFIRM: (id: string) => `/api/exceptions/${id}/confirm`,
    COMPENSATION: (id: string) => `/api/exceptions/${id}/compensation`
  },
  MEMBERSHIP: {
    BASE: '/api/membership',
    INFO: '/api/membership/info',
    RECHARGE: '/api/membership/recharge',
    TIMES_CARDS: '/api/membership/times-cards',
    PURCHASE_CARD: '/api/membership/times-cards/purchase',
    COUPONS: '/api/membership/coupons'
  },
  STORE: {
    BASE: '/api/stores',
    DAILY_TASKS: (id: string) => `/api/stores/${id}/daily-tasks`,
    SORT: (id: string) => `/api/stores/${id}/sort`,
    GARMENTS: (id: string) => `/api/stores/${id}/garments`,
    RECONCILIATION: (id: string) => `/api/stores/${id}/reconciliation`
  },
  PRICE: {
    LIST: '/api/prices/list'
  },
  ADMIN: {
    BASE: '/api/admin',
    RECONCILIATION: '/api/admin/reconciliation'
  }
} as const;

export type ApiRoute = typeof API_ROUTES;
