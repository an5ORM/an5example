export * from './base';
export * from './Order';
export * from './User';

import { An5 as BaseAn5 } from './base';
import * as OrderTypes from './Order';
import * as UserTypes from './User';

export namespace An5 {
  export type SortOrder = BaseAn5.SortOrder;
  export type NullsOrder = BaseAn5.NullsOrder;
  export type SortOrderInput = BaseAn5.SortOrderInput;
  export type QueryMode = BaseAn5.QueryMode;
  export type StringFilter = BaseAn5.StringFilter;
  export type StringNullableFilter = BaseAn5.StringNullableFilter;
  export type ListRelationFilter<T> = BaseAn5.ListRelationFilter<T>;
  export type RelationFilter<T> = BaseAn5.RelationFilter<T>;
  export type NumberFilter = BaseAn5.NumberFilter;
  export type NumberNullableFilter = BaseAn5.NumberNullableFilter;
  export type BooleanFilter = BaseAn5.BooleanFilter;
  export type BooleanNullableFilter = BaseAn5.BooleanNullableFilter;
  export type DateTimeFilter = BaseAn5.DateTimeFilter;
  export type DateTimeNullableFilter = BaseAn5.DateTimeNullableFilter;
  export type IntFieldUpdateOperationsInput = BaseAn5.IntFieldUpdateOperationsInput;
  export type FloatFieldUpdateOperationsInput = BaseAn5.FloatFieldUpdateOperationsInput;
  export type TransactionIsolationLevel = BaseAn5.TransactionIsolationLevel;
  export type TransactionOptions = BaseAn5.TransactionOptions;
  export type An5MiddlewareParams = BaseAn5.An5MiddlewareParams;
  export type An5Middleware = BaseAn5.An5Middleware;
  export type An5QueryEvent = BaseAn5.An5QueryEvent;
  export type An5ErrorEvent = BaseAn5.An5ErrorEvent;
  export const An5ClientKnownRequestError = BaseAn5.An5ClientKnownRequestError;
  export type Order = OrderTypes.Order;
  export type OrderWhereInput = OrderTypes.OrderWhereInput;
  export type OrderSelect = OrderTypes.OrderSelect;
  export type OrderOmit = OrderTypes.OrderOmit;
  export type OrderInclude = OrderTypes.OrderInclude;
  export type OrderCreateInput = OrderTypes.OrderCreateInput;
  export type OrderUpdateInput = OrderTypes.OrderUpdateInput;
  export type OrderOrderByInput = OrderTypes.OrderOrderByInput;
  export type OrderOrderByWithAggregationInput = OrderTypes.OrderOrderByWithAggregationInput;
  export type OrderFindManyArgs = OrderTypes.OrderFindManyArgs;
  export type OrderFindFirstArgs = OrderTypes.OrderFindFirstArgs;
  export type OrderFindUniqueArgs = OrderTypes.OrderFindUniqueArgs;
  export type OrderCreateArgs = OrderTypes.OrderCreateArgs;
  export type OrderCreateManyArgs = OrderTypes.OrderCreateManyArgs;
  export type OrderCreateManyAndReturnArgs = OrderTypes.OrderCreateManyAndReturnArgs;
  export type OrderUpdateArgs = OrderTypes.OrderUpdateArgs;
  export type OrderUpdateManyArgs = OrderTypes.OrderUpdateManyArgs;
  export type OrderUpdateManyAndReturnArgs = OrderTypes.OrderUpdateManyAndReturnArgs;
  export type OrderUpsertArgs = OrderTypes.OrderUpsertArgs;
  export type OrderDeleteArgs = OrderTypes.OrderDeleteArgs;
  export type OrderTableClient = OrderTypes.OrderTableClient;
  export type OrderScalarFieldEnum = OrderTypes.OrderScalarFieldEnum;
  export type OrderAggregateArgs = OrderTypes.OrderAggregateArgs;
  export type OrderGroupByArgs = OrderTypes.OrderGroupByArgs;
  export type User = UserTypes.User;
  export type UserWhereInput = UserTypes.UserWhereInput;
  export type UserSelect = UserTypes.UserSelect;
  export type UserOmit = UserTypes.UserOmit;
  export type UserInclude = UserTypes.UserInclude;
  export type UserCreateInput = UserTypes.UserCreateInput;
  export type UserUpdateInput = UserTypes.UserUpdateInput;
  export type UserOrderByInput = UserTypes.UserOrderByInput;
  export type UserOrderByWithAggregationInput = UserTypes.UserOrderByWithAggregationInput;
  export type UserFindManyArgs = UserTypes.UserFindManyArgs;
  export type UserFindFirstArgs = UserTypes.UserFindFirstArgs;
  export type UserFindUniqueArgs = UserTypes.UserFindUniqueArgs;
  export type UserCreateArgs = UserTypes.UserCreateArgs;
  export type UserCreateManyArgs = UserTypes.UserCreateManyArgs;
  export type UserCreateManyAndReturnArgs = UserTypes.UserCreateManyAndReturnArgs;
  export type UserUpdateArgs = UserTypes.UserUpdateArgs;
  export type UserUpdateManyArgs = UserTypes.UserUpdateManyArgs;
  export type UserUpdateManyAndReturnArgs = UserTypes.UserUpdateManyAndReturnArgs;
  export type UserUpsertArgs = UserTypes.UserUpsertArgs;
  export type UserDeleteArgs = UserTypes.UserDeleteArgs;
  export type UserTableClient = UserTypes.UserTableClient;
  export type UserScalarFieldEnum = UserTypes.UserScalarFieldEnum;
  export type UserAggregateArgs = UserTypes.UserAggregateArgs;
  export type UserGroupByArgs = UserTypes.UserGroupByArgs;
}

export class An5Client {
  $connect(): Promise<void> { return Promise.resolve(); }
  $disconnect(): Promise<void> { return Promise.resolve(); }
  $on(event: 'query', callback: (event: An5.An5QueryEvent) => void): this;
  $on(event: 'error', callback: (event: An5.An5ErrorEvent) => void): this;
  $on(event: 'warn' | 'info' | (string & {}), callback: (...args: any[]) => void): this;
  $on(_event: string, _callback: (...args: any[]) => void): this { return this; }
  $off(event: 'query', callback: (event: An5.An5QueryEvent) => void): this;
  $off(event: 'error', callback: (event: An5.An5ErrorEvent) => void): this;
  $off(event: 'warn' | 'info' | (string & {}), callback: (...args: any[]) => void): this;
  $off(_event: string, _callback: (...args: any[]) => void): this { return this; }
  $emit(_event: string, ..._args: any[]): void {}
  $use(_middleware: An5.An5Middleware): this { return this; }
  $transaction<R>(fn: (tx: An5Client) => Promise<R>, options?: An5.TransactionOptions): Promise<R>;
  $transaction<R>(list: Promise<R>[], options?: An5.TransactionOptions): Promise<R[]>;
  $transaction(fn: any, _options?: any): Promise<any> { return typeof fn === 'function' ? fn(this) : Promise.all(fn); }
  $begin(_options?: An5.TransactionOptions): Promise<An5Client> { return Promise.resolve(this); }
  $commit(): Promise<void> { return Promise.resolve(); }
  $rollback(): Promise<void> { return Promise.resolve(); }
  $queryRaw<T = any>(_queryParts: TemplateStringsArray | string, ..._values: any[]): Promise<T> { return Promise.resolve([] as any); }
  $queryRawUnsafe<R = any>(_query: string, ..._values: any[]): Promise<R> { return Promise.resolve([] as any); }
  $executeRaw<_T = any>(_queryParts: TemplateStringsArray | string, ..._values: any[]): Promise<any> { return Promise.resolve(0 as any); }
  $executeRawUnsafe(_query: string, ..._values: any[]): Promise<number> { return Promise.resolve(0); }
  $vectorHealth(): Promise<{ ok: boolean; provider?: string; endpoint?: string; error?: string; [key: string]: any }> { return Promise.resolve({ ok: false, error: 'No vector store configured.' }); }
  $listVectorCollections(): Promise<string[]> { return Promise.resolve([]); }
  Order!: OrderTypes.OrderTableClient;
  order!: OrderTypes.OrderTableClient;
  Orders!: OrderTypes.OrderTableClient;
  orders!: OrderTypes.OrderTableClient;
  User!: UserTypes.UserTableClient;
  user!: UserTypes.UserTableClient;
  Users!: UserTypes.UserTableClient;
  users!: UserTypes.UserTableClient;
}
