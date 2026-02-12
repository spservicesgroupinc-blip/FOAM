import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateSectionData {
  section_insert: Section_Key;
}

export interface CreateSectionVariables {
  estimateId: UUIDString;
  name: string;
  length: number;
  width: number;
  height?: number | null;
  depth: number;
  type: string;
  foamType: string;
  isCorrugatedMetal?: boolean | null;
  pitch?: number | null;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateUserVariables {
  displayName?: string | null;
  email?: string | null;
  uid: string;
}

export interface Estimate_Key {
  id: UUIDString;
  __typename?: 'Estimate_Key';
}

export interface GetEstimateData {
  estimate?: {
    id: UUIDString;
    name: string;
    lastUpdated: TimestampString;
    sections_on_estimate: ({
      id: UUIDString;
      name: string;
      length: number;
      width?: number | null;
      height?: number | null;
      depth: number;
    } & Section_Key)[];
  } & Estimate_Key;
}

export interface GetEstimateVariables {
  id: UUIDString;
}

export interface Section_Key {
  id: UUIDString;
  __typename?: 'Section_Key';
}

export interface Settings_Key {
  id: UUIDString;
  __typename?: 'Settings_Key';
}

export interface UpdateSettingsData {
  settings_update?: Settings_Key | null;
}

export interface UpdateSettingsVariables {
  id: UUIDString;
  openCellCostPerSet: number;
  openCellYield: number;
  closedCellCostPerSet: number;
  closedCellYield: number;
  currencySymbol: string;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;
export function createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface GetEstimateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetEstimateVariables): QueryRef<GetEstimateData, GetEstimateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetEstimateVariables): QueryRef<GetEstimateData, GetEstimateVariables>;
  operationName: string;
}
export const getEstimateRef: GetEstimateRef;

export function getEstimate(vars: GetEstimateVariables): QueryPromise<GetEstimateData, GetEstimateVariables>;
export function getEstimate(dc: DataConnect, vars: GetEstimateVariables): QueryPromise<GetEstimateData, GetEstimateVariables>;

interface UpdateSettingsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSettingsVariables): MutationRef<UpdateSettingsData, UpdateSettingsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateSettingsVariables): MutationRef<UpdateSettingsData, UpdateSettingsVariables>;
  operationName: string;
}
export const updateSettingsRef: UpdateSettingsRef;

export function updateSettings(vars: UpdateSettingsVariables): MutationPromise<UpdateSettingsData, UpdateSettingsVariables>;
export function updateSettings(dc: DataConnect, vars: UpdateSettingsVariables): MutationPromise<UpdateSettingsData, UpdateSettingsVariables>;

interface CreateSectionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSectionVariables): MutationRef<CreateSectionData, CreateSectionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateSectionVariables): MutationRef<CreateSectionData, CreateSectionVariables>;
  operationName: string;
}
export const createSectionRef: CreateSectionRef;

export function createSection(vars: CreateSectionVariables): MutationPromise<CreateSectionData, CreateSectionVariables>;
export function createSection(dc: DataConnect, vars: CreateSectionVariables): MutationPromise<CreateSectionData, CreateSectionVariables>;

