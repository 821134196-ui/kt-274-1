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
        ADDRESS: (id) => `/api/users/addresses/${id}`
    },
    ORDER: {
        BASE: '/api/orders',
        ESTIMATE: '/api/orders/estimate',
        LIST: '/api/orders',
        CREATE: '/api/orders',
        DETAIL: (id) => `/api/orders/${id}`,
        CANCEL: (id) => `/api/orders/${id}/cancel`,
        PAY: (id) => `/api/orders/${id}/pay`,
        REFUND: (id) => `/api/orders/${id}/refund`,
        REVIEW: (id) => `/api/orders/${id}/review`,
        TRACK: (id) => `/api/orders/${id}/track`
    },
    APPOINTMENT: {
        BASE: '/api/appointments',
        AVAILABLE: '/api/appointments/available',
        RESCHEDULE: (id) => `/api/appointments/${id}/reschedule`
    },
    RIDER: {
        BASE: '/api/riders',
        TASKS: '/api/riders/tasks',
        TASK: (id) => `/api/riders/tasks/${id}`,
        ACCEPT: (id) => `/api/riders/tasks/${id}/accept`,
        COMPLETE: (id) => `/api/riders/tasks/${id}/complete`,
        LOCATION: (id) => `/api/riders/tasks/${id}/location`
    },
    FACTORY: {
        BASE: '/api/factories',
        CHECKIN: (id) => `/api/factories/${id}/checkin`,
        GARMENT_STATUS: '/api/factories/garments/status',
        BATCH_STATUS: '/api/factories/batches/status',
        BATCHES: '/api/factories/batches',
        EXCEPTIONS: '/api/factories/exceptions'
    },
    EXCEPTION: {
        BASE: '/api/exceptions',
        REPORT: '/api/exceptions/report',
        CONFIRM: (id) => `/api/exceptions/${id}/confirm`,
        COMPENSATION: (id) => `/api/exceptions/${id}/compensation`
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
        DAILY_TASKS: (id) => `/api/stores/${id}/daily-tasks`,
        SORT: (id) => `/api/stores/${id}/sort`,
        GARMENTS: (id) => `/api/stores/${id}/garments`,
        RECONCILIATION: (id) => `/api/stores/${id}/reconciliation`
    },
    PRICE: {
        LIST: '/api/prices/list'
    },
    ADMIN: {
        BASE: '/api/admin',
        RECONCILIATION: '/api/admin/reconciliation'
    }
};
//# sourceMappingURL=routes.js.map