import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { AdminKey, AdminLoginInput, CashProfile, GetCashProfileParams, HealthStatus, HeartbeatInput, KeyCreateInput, KeyCreateResult, KeyDetail, KeyStatusInput, KeyValidateInput, KeyValidateResult, OkResult, PaymentInput, PaymentResult, ProfileSyncInput } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getValidateKeyUrl: () => string;
/**
 * @summary Validate key and load session
 */
export declare const validateKey: (keyValidateInput: KeyValidateInput, options?: RequestInit) => Promise<KeyValidateResult>;
export declare const getValidateKeyMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof validateKey>>, TError, {
        data: BodyType<KeyValidateInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof validateKey>>, TError, {
    data: BodyType<KeyValidateInput>;
}, TContext>;
export type ValidateKeyMutationResult = NonNullable<Awaited<ReturnType<typeof validateKey>>>;
export type ValidateKeyMutationBody = BodyType<KeyValidateInput>;
export type ValidateKeyMutationError = ErrorType<unknown>;
/**
* @summary Validate key and load session
*/
export declare const useValidateKey: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof validateKey>>, TError, {
        data: BodyType<KeyValidateInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof validateKey>>, TError, {
    data: BodyType<KeyValidateInput>;
}, TContext>;
export declare const getHeartbeatUrl: () => string;
/**
 * @summary Send heartbeat to keep session alive
 */
export declare const heartbeat: (heartbeatInput: HeartbeatInput, options?: RequestInit) => Promise<OkResult>;
export declare const getHeartbeatMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof heartbeat>>, TError, {
        data: BodyType<HeartbeatInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof heartbeat>>, TError, {
    data: BodyType<HeartbeatInput>;
}, TContext>;
export type HeartbeatMutationResult = NonNullable<Awaited<ReturnType<typeof heartbeat>>>;
export type HeartbeatMutationBody = BodyType<HeartbeatInput>;
export type HeartbeatMutationError = ErrorType<unknown>;
/**
* @summary Send heartbeat to keep session alive
*/
export declare const useHeartbeat: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof heartbeat>>, TError, {
        data: BodyType<HeartbeatInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof heartbeat>>, TError, {
    data: BodyType<HeartbeatInput>;
}, TContext>;
export declare const getRecordPaymentUrl: () => string;
/**
 * @summary Record a payment
 */
export declare const recordPayment: (paymentInput: PaymentInput, options?: RequestInit) => Promise<PaymentResult>;
export declare const getRecordPaymentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof recordPayment>>, TError, {
        data: BodyType<PaymentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof recordPayment>>, TError, {
    data: BodyType<PaymentInput>;
}, TContext>;
export type RecordPaymentMutationResult = NonNullable<Awaited<ReturnType<typeof recordPayment>>>;
export type RecordPaymentMutationBody = BodyType<PaymentInput>;
export type RecordPaymentMutationError = ErrorType<unknown>;
/**
* @summary Record a payment
*/
export declare const useRecordPayment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof recordPayment>>, TError, {
        data: BodyType<PaymentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof recordPayment>>, TError, {
    data: BodyType<PaymentInput>;
}, TContext>;
export declare const getSyncProfileUrl: () => string;
/**
 * @summary Sync profile changes
 */
export declare const syncProfile: (profileSyncInput: ProfileSyncInput, options?: RequestInit) => Promise<OkResult>;
export declare const getSyncProfileMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof syncProfile>>, TError, {
        data: BodyType<ProfileSyncInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof syncProfile>>, TError, {
    data: BodyType<ProfileSyncInput>;
}, TContext>;
export type SyncProfileMutationResult = NonNullable<Awaited<ReturnType<typeof syncProfile>>>;
export type SyncProfileMutationBody = BodyType<ProfileSyncInput>;
export type SyncProfileMutationError = ErrorType<unknown>;
/**
* @summary Sync profile changes
*/
export declare const useSyncProfile: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof syncProfile>>, TError, {
        data: BodyType<ProfileSyncInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof syncProfile>>, TError, {
    data: BodyType<ProfileSyncInput>;
}, TContext>;
export declare const getGetCashProfileUrl: (params: GetCashProfileParams) => string;
/**
 * @summary Look up a Cash App profile by cashtag
 */
export declare const getCashProfile: (params: GetCashProfileParams, options?: RequestInit) => Promise<CashProfile>;
export declare const getGetCashProfileQueryKey: (params?: GetCashProfileParams) => readonly ["/api/cash-profile", ...GetCashProfileParams[]];
export declare const getGetCashProfileQueryOptions: <TData = Awaited<ReturnType<typeof getCashProfile>>, TError = ErrorType<unknown>>(params: GetCashProfileParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCashProfile>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCashProfile>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCashProfileQueryResult = NonNullable<Awaited<ReturnType<typeof getCashProfile>>>;
export type GetCashProfileQueryError = ErrorType<unknown>;
/**
 * @summary Look up a Cash App profile by cashtag
 */
export declare function useGetCashProfile<TData = Awaited<ReturnType<typeof getCashProfile>>, TError = ErrorType<unknown>>(params: GetCashProfileParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCashProfile>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getAdminLoginUrl: () => string;
/**
 * @summary Admin login
 */
export declare const adminLogin: (adminLoginInput: AdminLoginInput, options?: RequestInit) => Promise<OkResult>;
export declare const getAdminLoginMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, {
        data: BodyType<AdminLoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, {
    data: BodyType<AdminLoginInput>;
}, TContext>;
export type AdminLoginMutationResult = NonNullable<Awaited<ReturnType<typeof adminLogin>>>;
export type AdminLoginMutationBody = BodyType<AdminLoginInput>;
export type AdminLoginMutationError = ErrorType<unknown>;
/**
* @summary Admin login
*/
export declare const useAdminLogin: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, {
        data: BodyType<AdminLoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminLogin>>, TError, {
    data: BodyType<AdminLoginInput>;
}, TContext>;
export declare const getAdminLogoutUrl: () => string;
/**
 * @summary Admin logout
 */
export declare const adminLogout: (options?: RequestInit) => Promise<OkResult>;
export declare const getAdminLogoutMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminLogout>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminLogout>>, TError, void, TContext>;
export type AdminLogoutMutationResult = NonNullable<Awaited<ReturnType<typeof adminLogout>>>;
export type AdminLogoutMutationError = ErrorType<unknown>;
/**
* @summary Admin logout
*/
export declare const useAdminLogout: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminLogout>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminLogout>>, TError, void, TContext>;
export declare const getAdminCheckUrl: () => string;
/**
 * @summary Check if admin is authenticated
 */
export declare const adminCheck: (options?: RequestInit) => Promise<OkResult>;
export declare const getAdminCheckQueryKey: () => readonly ["/api/admin/check"];
export declare const getAdminCheckQueryOptions: <TData = Awaited<ReturnType<typeof adminCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminCheckQueryResult = NonNullable<Awaited<ReturnType<typeof adminCheck>>>;
export type AdminCheckQueryError = ErrorType<unknown>;
/**
 * @summary Check if admin is authenticated
 */
export declare function useAdminCheck<TData = Awaited<ReturnType<typeof adminCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetKeysUrl: () => string;
/**
 * @summary Get all keys
 */
export declare const getKeys: (options?: RequestInit) => Promise<AdminKey[]>;
export declare const getGetKeysQueryKey: () => readonly ["/api/admin/keys"];
export declare const getGetKeysQueryOptions: <TData = Awaited<ReturnType<typeof getKeys>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getKeys>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getKeys>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetKeysQueryResult = NonNullable<Awaited<ReturnType<typeof getKeys>>>;
export type GetKeysQueryError = ErrorType<unknown>;
/**
 * @summary Get all keys
 */
export declare function useGetKeys<TData = Awaited<ReturnType<typeof getKeys>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getKeys>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateKeyUrl: () => string;
/**
 * @summary Create a new key
 */
export declare const createKey: (keyCreateInput: KeyCreateInput, options?: RequestInit) => Promise<KeyCreateResult>;
export declare const getCreateKeyMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createKey>>, TError, {
        data: BodyType<KeyCreateInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createKey>>, TError, {
    data: BodyType<KeyCreateInput>;
}, TContext>;
export type CreateKeyMutationResult = NonNullable<Awaited<ReturnType<typeof createKey>>>;
export type CreateKeyMutationBody = BodyType<KeyCreateInput>;
export type CreateKeyMutationError = ErrorType<unknown>;
/**
* @summary Create a new key
*/
export declare const useCreateKey: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createKey>>, TError, {
        data: BodyType<KeyCreateInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createKey>>, TError, {
    data: BodyType<KeyCreateInput>;
}, TContext>;
export declare const getSetKeyStatusUrl: (id: number) => string;
/**
 * @summary Set key status (active or revoked)
 */
export declare const setKeyStatus: (id: number, keyStatusInput: KeyStatusInput, options?: RequestInit) => Promise<OkResult>;
export declare const getSetKeyStatusMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof setKeyStatus>>, TError, {
        id: number;
        data: BodyType<KeyStatusInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof setKeyStatus>>, TError, {
    id: number;
    data: BodyType<KeyStatusInput>;
}, TContext>;
export type SetKeyStatusMutationResult = NonNullable<Awaited<ReturnType<typeof setKeyStatus>>>;
export type SetKeyStatusMutationBody = BodyType<KeyStatusInput>;
export type SetKeyStatusMutationError = ErrorType<unknown>;
/**
* @summary Set key status (active or revoked)
*/
export declare const useSetKeyStatus: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof setKeyStatus>>, TError, {
        id: number;
        data: BodyType<KeyStatusInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof setKeyStatus>>, TError, {
    id: number;
    data: BodyType<KeyStatusInput>;
}, TContext>;
export declare const getResetHwidUrl: (id: number) => string;
/**
 * @summary Reset device binding for a key
 */
export declare const resetHwid: (id: number, options?: RequestInit) => Promise<OkResult>;
export declare const getResetHwidMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof resetHwid>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof resetHwid>>, TError, {
    id: number;
}, TContext>;
export type ResetHwidMutationResult = NonNullable<Awaited<ReturnType<typeof resetHwid>>>;
export type ResetHwidMutationError = ErrorType<unknown>;
/**
* @summary Reset device binding for a key
*/
export declare const useResetHwid: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof resetHwid>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof resetHwid>>, TError, {
    id: number;
}, TContext>;
export declare const getDeleteKeyUrl: (id: number) => string;
/**
 * @summary Delete a key
 */
export declare const deleteKey: (id: number, options?: RequestInit) => Promise<OkResult>;
export declare const getDeleteKeyMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteKey>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteKey>>, TError, {
    id: number;
}, TContext>;
export type DeleteKeyMutationResult = NonNullable<Awaited<ReturnType<typeof deleteKey>>>;
export type DeleteKeyMutationError = ErrorType<unknown>;
/**
* @summary Delete a key
*/
export declare const useDeleteKey: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteKey>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteKey>>, TError, {
    id: number;
}, TContext>;
export declare const getGetKeyDetailUrl: (key: string) => string;
/**
 * @summary Get key detail with activity log
 */
export declare const getKeyDetail: (key: string, options?: RequestInit) => Promise<KeyDetail>;
export declare const getGetKeyDetailQueryKey: (key: string) => readonly [`/api/admin/keys/${string}/detail`];
export declare const getGetKeyDetailQueryOptions: <TData = Awaited<ReturnType<typeof getKeyDetail>>, TError = ErrorType<unknown>>(key: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getKeyDetail>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getKeyDetail>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetKeyDetailQueryResult = NonNullable<Awaited<ReturnType<typeof getKeyDetail>>>;
export type GetKeyDetailQueryError = ErrorType<unknown>;
/**
 * @summary Get key detail with activity log
 */
export declare function useGetKeyDetail<TData = Awaited<ReturnType<typeof getKeyDetail>>, TError = ErrorType<unknown>>(key: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getKeyDetail>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map