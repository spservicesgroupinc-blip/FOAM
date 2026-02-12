import { CreateUserData, CreateUserVariables, GetEstimateData, GetEstimateVariables, UpdateSettingsData, UpdateSettingsVariables, CreateSectionData, CreateSectionVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateUser(options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, CreateUserVariables>): UseDataConnectMutationResult<CreateUserData, CreateUserVariables>;
export function useCreateUser(dc: DataConnect, options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, CreateUserVariables>): UseDataConnectMutationResult<CreateUserData, CreateUserVariables>;

export function useGetEstimate(vars: GetEstimateVariables, options?: useDataConnectQueryOptions<GetEstimateData>): UseDataConnectQueryResult<GetEstimateData, GetEstimateVariables>;
export function useGetEstimate(dc: DataConnect, vars: GetEstimateVariables, options?: useDataConnectQueryOptions<GetEstimateData>): UseDataConnectQueryResult<GetEstimateData, GetEstimateVariables>;

export function useUpdateSettings(options?: useDataConnectMutationOptions<UpdateSettingsData, FirebaseError, UpdateSettingsVariables>): UseDataConnectMutationResult<UpdateSettingsData, UpdateSettingsVariables>;
export function useUpdateSettings(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateSettingsData, FirebaseError, UpdateSettingsVariables>): UseDataConnectMutationResult<UpdateSettingsData, UpdateSettingsVariables>;

export function useCreateSection(options?: useDataConnectMutationOptions<CreateSectionData, FirebaseError, CreateSectionVariables>): UseDataConnectMutationResult<CreateSectionData, CreateSectionVariables>;
export function useCreateSection(dc: DataConnect, options?: useDataConnectMutationOptions<CreateSectionData, FirebaseError, CreateSectionVariables>): UseDataConnectMutationResult<CreateSectionData, CreateSectionVariables>;
