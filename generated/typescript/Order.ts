import { An5, TableClient } from './base';
import { User, UserWhereInput, UserFindManyArgs, UserCreateInput, UserUpdateInput } from './User';

export interface Order {
  id: string;
  userId: string;
  total: number;
  status: string | null;
  createdAt: Date;
  user?: User;
  _count?: { user: number };
}

export type OrderWhereInput = {
  AND?: OrderWhereInput | OrderWhereInput[];
  OR?: OrderWhereInput[];
  NOT?: OrderWhereInput | OrderWhereInput[];
  id?: string | An5.StringFilter;
  userId?: string | An5.StringFilter;
  total?: number | An5.NumberFilter;
  status?: string | An5.StringNullableFilter | null;
  createdAt?: Date | string | An5.DateTimeFilter;
  user?: An5.RelationFilter<UserWhereInput>;
};

export type OrderSelect = { id?: boolean; userId?: boolean; total?: boolean; status?: boolean; createdAt?: boolean; user?: boolean | UserFindManyArgs; _count?: boolean | { select?: { user?: boolean | { where?: UserWhereInput } } } | { user?: boolean | { where?: UserWhereInput } }; };
export type OrderInclude = { user?: boolean | UserFindManyArgs; _count?: boolean | { select?: { user?: boolean | { where?: UserWhereInput } } } | { user?: boolean | { where?: UserWhereInput } }; };
export type OrderCreateInput = { id?: string; userId: string; total?: number; status?: string | null; createdAt?: Date | string; user?: { create?: UserCreateInput | UserCreateInput[]; connect?: UserWhereInput | UserWhereInput[]; connectOrCreate?: { where: UserWhereInput; create: UserCreateInput; } | { where: UserWhereInput; create: UserCreateInput; }[]; } };
export type OrderUpdateInput = { userId?: string; total?: number | An5.IntFieldUpdateOperationsInput; status?: string | null; createdAt?: Date | string; user?: { create?: UserCreateInput | UserCreateInput[]; connect?: UserWhereInput | UserWhereInput[]; connectOrCreate?: { where: UserWhereInput; create: UserCreateInput; } | { where: UserWhereInput; create: UserCreateInput; }[]; set?: UserWhereInput | UserWhereInput[] | null; disconnect?: boolean | UserWhereInput | UserWhereInput[]; delete?: boolean | UserWhereInput | UserWhereInput[]; deleteMany?: UserWhereInput | UserWhereInput[]; update?: UserUpdateInput | { where?: UserWhereInput; data: UserUpdateInput; }; updateMany?: { where?: UserWhereInput; data: UserUpdateInput; } | { where?: UserWhereInput; data: UserUpdateInput; }[]; upsert?: { where?: UserWhereInput; create: UserCreateInput; update: UserUpdateInput; }; } };
export type OrderScalarFieldEnum = 'id' | 'userId' | 'total' | 'status' | 'createdAt';
export type OrderOmit = { id?: boolean; userId?: boolean; total?: boolean; status?: boolean; createdAt?: boolean; };
export type OrderOrderByInput = { id?: An5.SortOrder; userId?: An5.SortOrder; total?: An5.SortOrder; status?: An5.SortOrder | An5.SortOrderInput; createdAt?: An5.SortOrder };
export type OrderOrderByWithAggregationInput = OrderOrderByInput & { _count?: An5.SortOrder | An5.SortOrderInput | { _all?: An5.SortOrder | An5.SortOrderInput; id?: An5.SortOrder | An5.SortOrderInput; userId?: An5.SortOrder | An5.SortOrderInput; total?: An5.SortOrder | An5.SortOrderInput; status?: An5.SortOrder | An5.SortOrderInput; createdAt?: An5.SortOrder | An5.SortOrderInput }; _sum?: { total?: An5.SortOrder | An5.SortOrderInput }; _avg?: { total?: An5.SortOrder | An5.SortOrderInput }; _min?: { id?: An5.SortOrder | An5.SortOrderInput; userId?: An5.SortOrder | An5.SortOrderInput; total?: An5.SortOrder | An5.SortOrderInput; status?: An5.SortOrder | An5.SortOrderInput; createdAt?: An5.SortOrder | An5.SortOrderInput }; _max?: { id?: An5.SortOrder | An5.SortOrderInput; userId?: An5.SortOrder | An5.SortOrderInput; total?: An5.SortOrder | An5.SortOrderInput; status?: An5.SortOrder | An5.SortOrderInput; createdAt?: An5.SortOrder | An5.SortOrderInput }; };
export type OrderFindManyArgs = { where?: OrderWhereInput; orderBy?: OrderOrderByInput | OrderOrderByInput[]; cursor?: OrderWhereInput; take?: number; skip?: number; distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]; include?: OrderInclude; select?: OrderSelect; omit?: OrderOmit; };
export type OrderFindFirstArgs = { where?: OrderWhereInput; orderBy?: OrderOrderByInput | OrderOrderByInput[]; cursor?: OrderWhereInput; skip?: number; distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]; include?: OrderInclude; select?: OrderSelect; omit?: OrderOmit; };
export type OrderFindUniqueArgs = { where?: OrderWhereInput; include?: OrderInclude; select?: OrderSelect; omit?: OrderOmit; };
export type OrderCreateArgs = { data: OrderCreateInput; include?: OrderInclude; select?: OrderSelect; omit?: OrderOmit; };
export type OrderCreateManyArgs = { data: OrderCreateInput[]; skipDuplicates?: boolean; };
export type OrderCreateManyAndReturnArgs = { data: OrderCreateInput[]; skipDuplicates?: boolean; include?: OrderInclude; select?: OrderSelect; omit?: OrderOmit; };
export type OrderUpdateArgs = { where: OrderWhereInput; data: OrderUpdateInput; include?: OrderInclude; select?: OrderSelect; omit?: OrderOmit; };
export type OrderUpdateManyArgs = { where?: OrderWhereInput; data: OrderUpdateInput; };
export type OrderUpdateManyAndReturnArgs = { where?: OrderWhereInput; data: OrderUpdateInput; include?: OrderInclude; select?: OrderSelect; omit?: OrderOmit; };
export type OrderUpsertArgs = { where: OrderWhereInput; create: OrderCreateInput; update: OrderUpdateInput; include?: OrderInclude; select?: OrderSelect; omit?: OrderOmit; };
export type OrderDeleteArgs = { where: OrderWhereInput; include?: OrderInclude; select?: OrderSelect; omit?: OrderOmit; };
export type OrderAggregateArgs = { where?: OrderWhereInput; _count?: true | '_all' | { _all?: true; id?: true; userId?: true; total?: true; status?: true; createdAt?: true } | OrderScalarFieldEnum | ('_all' | OrderScalarFieldEnum)[]; _sum?: { total?: true } | 'total' | ('total')[]; _avg?: { total?: true } | 'total' | ('total')[]; _min?: { id?: true; userId?: true; total?: true; status?: true; createdAt?: true } | OrderScalarFieldEnum | OrderScalarFieldEnum[]; _max?: { id?: true; userId?: true; total?: true; status?: true; createdAt?: true } | OrderScalarFieldEnum | OrderScalarFieldEnum[]; };
export type OrderAggregateHavingInput = { AND?: OrderAggregateHavingInput | OrderAggregateHavingInput[]; OR?: OrderAggregateHavingInput[]; NOT?: OrderAggregateHavingInput | OrderAggregateHavingInput[]; id?: string | An5.StringFilter; userId?: string | An5.StringFilter; total?: number | An5.NumberFilter; status?: string | An5.StringNullableFilter | null; createdAt?: Date | string | An5.DateTimeFilter; _count?: { _all?: An5.NumberFilter | number; id?: An5.NumberFilter | number; userId?: An5.NumberFilter | number; total?: An5.NumberFilter | number; status?: An5.NumberFilter | number; createdAt?: An5.NumberFilter | number }; _sum?: { total?: An5.NumberFilter | number }; _avg?: { total?: An5.NumberFilter | number }; _min?: { id?: any; userId?: any; total?: any; status?: any; createdAt?: any }; _max?: { id?: any; userId?: any; total?: any; status?: any; createdAt?: any }; };
export type OrderGroupByArgs = { by: OrderScalarFieldEnum | OrderScalarFieldEnum[]; where?: OrderWhereInput; having?: OrderAggregateHavingInput; orderBy?: OrderOrderByWithAggregationInput | OrderOrderByWithAggregationInput[]; skip?: number; take?: number; _count?: true | '_all' | { _all?: true; id?: true; userId?: true; total?: true; status?: true; createdAt?: true } | OrderScalarFieldEnum | ('_all' | OrderScalarFieldEnum)[]; _sum?: { total?: true } | 'total' | ('total')[]; _avg?: { total?: true } | 'total' | ('total')[]; _min?: { id?: true; userId?: true; total?: true; status?: true; createdAt?: true } | OrderScalarFieldEnum | OrderScalarFieldEnum[]; _max?: { id?: true; userId?: true; total?: true; status?: true; createdAt?: true } | OrderScalarFieldEnum | OrderScalarFieldEnum[]; };
export type OrderTableClient = TableClient<
  Order,
  OrderWhereInput,
  OrderSelect,
  OrderInclude,
  OrderCreateInput,
  OrderUpdateInput,
  OrderFindManyArgs,
  OrderFindFirstArgs,
  OrderFindUniqueArgs,
  OrderCreateArgs,
  OrderUpdateArgs,
  OrderUpsertArgs,
  OrderDeleteArgs,
  OrderAggregateArgs,
  OrderGroupByArgs,
  OrderCreateManyArgs,
  OrderCreateManyAndReturnArgs,
  OrderUpdateManyArgs,
  OrderUpdateManyAndReturnArgs
>;
