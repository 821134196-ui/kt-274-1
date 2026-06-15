export declare const API_ROUTES: {
    readonly AUTH: {
        readonly LOGIN: "/api/auth/login";
        readonly LOGOUT: "/api/auth/logout";
        readonly ME: "/api/auth/me";
    };
    readonly USER: {
        readonly BASE: "/api/users";
        readonly PROFILE: "/api/users/profile";
        readonly ADDRESSES: "/api/users/addresses";
        readonly ADDRESS: (id: string) => string;
    };
    readonly ORDER: {
        readonly BASE: "/api/orders";
        readonly ESTIMATE: "/api/orders/estimate";
        readonly LIST: "/api/orders";
        readonly CREATE: "/api/orders";
        readonly DETAIL: (id: string) => string;
        readonly CANCEL: (id: string) => string;
        readonly PAY: (id: string) => string;
        readonly REFUND: (id: string) => string;
        readonly REVIEW: (id: string) => string;
        readonly TRACK: (id: string) => string;
    };
    readonly APPOINTMENT: {
        readonly BASE: "/api/appointments";
        readonly AVAILABLE: "/api/appointments/available";
        readonly RESCHEDULE: (id: string) => string;
    };
    readonly RIDER: {
        readonly BASE: "/api/riders";
        readonly TASKS: "/api/riders/tasks";
        readonly TASK: (id: string) => string;
        readonly ACCEPT: (id: string) => string;
        readonly COMPLETE: (id: string) => string;
        readonly LOCATION: (id: string) => string;
    };
    readonly FACTORY: {
        readonly BASE: "/api/factories";
        readonly CHECKIN: (id: string) => string;
        readonly GARMENT_STATUS: "/api/factories/garments/status";
        readonly BATCH_STATUS: "/api/factories/batches/status";
        readonly BATCHES: "/api/factories/batches";
        readonly EXCEPTIONS: "/api/factories/exceptions";
    };
    readonly EXCEPTION: {
        readonly BASE: "/api/exceptions";
        readonly REPORT: "/api/exceptions/report";
        readonly CONFIRM: (id: string) => string;
        readonly COMPENSATION: (id: string) => string;
    };
    readonly MEMBERSHIP: {
        readonly BASE: "/api/membership";
        readonly INFO: "/api/membership/info";
        readonly RECHARGE: "/api/membership/recharge";
        readonly TIMES_CARDS: "/api/membership/times-cards";
        readonly PURCHASE_CARD: "/api/membership/times-cards/purchase";
        readonly COUPONS: "/api/membership/coupons";
    };
    readonly STORE: {
        readonly BASE: "/api/stores";
        readonly DAILY_TASKS: (id: string) => string;
        readonly SORT: (id: string) => string;
        readonly GARMENTS: (id: string) => string;
        readonly RECONCILIATION: (id: string) => string;
    };
    readonly PRICE: {
        readonly LIST: "/api/prices/list";
    };
    readonly ADMIN: {
        readonly BASE: "/api/admin";
        readonly RECONCILIATION: "/api/admin/reconciliation";
    };
};
export type ApiRoute = typeof API_ROUTES;
//# sourceMappingURL=routes.d.ts.map