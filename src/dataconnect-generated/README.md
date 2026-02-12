# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `default`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetEstimate*](#getestimate)
- [**Mutations**](#mutations)
  - [*CreateUser*](#createuser)
  - [*UpdateSettings*](#updatesettings)
  - [*CreateSection*](#createsection)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `default`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `default` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetEstimate
You can execute the `GetEstimate` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getEstimate(vars: GetEstimateVariables): QueryPromise<GetEstimateData, GetEstimateVariables>;

interface GetEstimateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetEstimateVariables): QueryRef<GetEstimateData, GetEstimateVariables>;
}
export const getEstimateRef: GetEstimateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getEstimate(dc: DataConnect, vars: GetEstimateVariables): QueryPromise<GetEstimateData, GetEstimateVariables>;

interface GetEstimateRef {
  ...
  (dc: DataConnect, vars: GetEstimateVariables): QueryRef<GetEstimateData, GetEstimateVariables>;
}
export const getEstimateRef: GetEstimateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getEstimateRef:
```typescript
const name = getEstimateRef.operationName;
console.log(name);
```

### Variables
The `GetEstimate` query requires an argument of type `GetEstimateVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetEstimateVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetEstimate` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetEstimateData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetEstimate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getEstimate, GetEstimateVariables } from '@dataconnect/generated';

// The `GetEstimate` query requires an argument of type `GetEstimateVariables`:
const getEstimateVars: GetEstimateVariables = {
  id: ..., 
};

// Call the `getEstimate()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getEstimate(getEstimateVars);
// Variables can be defined inline as well.
const { data } = await getEstimate({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getEstimate(dataConnect, getEstimateVars);

console.log(data.estimate);

// Or, you can use the `Promise` API.
getEstimate(getEstimateVars).then((response) => {
  const data = response.data;
  console.log(data.estimate);
});
```

### Using `GetEstimate`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getEstimateRef, GetEstimateVariables } from '@dataconnect/generated';

// The `GetEstimate` query requires an argument of type `GetEstimateVariables`:
const getEstimateVars: GetEstimateVariables = {
  id: ..., 
};

// Call the `getEstimateRef()` function to get a reference to the query.
const ref = getEstimateRef(getEstimateVars);
// Variables can be defined inline as well.
const ref = getEstimateRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getEstimateRef(dataConnect, getEstimateVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.estimate);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.estimate);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `default` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation requires an argument of type `CreateUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateUserVariables {
  displayName?: string | null;
  email?: string | null;
  uid: string;
}
```
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser, CreateUserVariables } from '@dataconnect/generated';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  displayName: ..., // optional
  email: ..., // optional
  uid: ..., 
};

// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser(createUserVars);
// Variables can be defined inline as well.
const { data } = await createUser({ displayName: ..., email: ..., uid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect, createUserVars);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser(createUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef, CreateUserVariables } from '@dataconnect/generated';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  displayName: ..., // optional
  email: ..., // optional
  uid: ..., 
};

// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef(createUserVars);
// Variables can be defined inline as well.
const ref = createUserRef({ displayName: ..., email: ..., uid: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect, createUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## UpdateSettings
You can execute the `UpdateSettings` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateSettings(vars: UpdateSettingsVariables): MutationPromise<UpdateSettingsData, UpdateSettingsVariables>;

interface UpdateSettingsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSettingsVariables): MutationRef<UpdateSettingsData, UpdateSettingsVariables>;
}
export const updateSettingsRef: UpdateSettingsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateSettings(dc: DataConnect, vars: UpdateSettingsVariables): MutationPromise<UpdateSettingsData, UpdateSettingsVariables>;

interface UpdateSettingsRef {
  ...
  (dc: DataConnect, vars: UpdateSettingsVariables): MutationRef<UpdateSettingsData, UpdateSettingsVariables>;
}
export const updateSettingsRef: UpdateSettingsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateSettingsRef:
```typescript
const name = updateSettingsRef.operationName;
console.log(name);
```

### Variables
The `UpdateSettings` mutation requires an argument of type `UpdateSettingsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateSettingsVariables {
  id: UUIDString;
  openCellCostPerSet: number;
  openCellYield: number;
  closedCellCostPerSet: number;
  closedCellYield: number;
  currencySymbol: string;
}
```
### Return Type
Recall that executing the `UpdateSettings` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateSettingsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateSettingsData {
  settings_update?: Settings_Key | null;
}
```
### Using `UpdateSettings`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateSettings, UpdateSettingsVariables } from '@dataconnect/generated';

// The `UpdateSettings` mutation requires an argument of type `UpdateSettingsVariables`:
const updateSettingsVars: UpdateSettingsVariables = {
  id: ..., 
  openCellCostPerSet: ..., 
  openCellYield: ..., 
  closedCellCostPerSet: ..., 
  closedCellYield: ..., 
  currencySymbol: ..., 
};

// Call the `updateSettings()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateSettings(updateSettingsVars);
// Variables can be defined inline as well.
const { data } = await updateSettings({ id: ..., openCellCostPerSet: ..., openCellYield: ..., closedCellCostPerSet: ..., closedCellYield: ..., currencySymbol: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateSettings(dataConnect, updateSettingsVars);

console.log(data.settings_update);

// Or, you can use the `Promise` API.
updateSettings(updateSettingsVars).then((response) => {
  const data = response.data;
  console.log(data.settings_update);
});
```

### Using `UpdateSettings`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateSettingsRef, UpdateSettingsVariables } from '@dataconnect/generated';

// The `UpdateSettings` mutation requires an argument of type `UpdateSettingsVariables`:
const updateSettingsVars: UpdateSettingsVariables = {
  id: ..., 
  openCellCostPerSet: ..., 
  openCellYield: ..., 
  closedCellCostPerSet: ..., 
  closedCellYield: ..., 
  currencySymbol: ..., 
};

// Call the `updateSettingsRef()` function to get a reference to the mutation.
const ref = updateSettingsRef(updateSettingsVars);
// Variables can be defined inline as well.
const ref = updateSettingsRef({ id: ..., openCellCostPerSet: ..., openCellYield: ..., closedCellCostPerSet: ..., closedCellYield: ..., currencySymbol: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateSettingsRef(dataConnect, updateSettingsVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.settings_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.settings_update);
});
```

## CreateSection
You can execute the `CreateSection` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createSection(vars: CreateSectionVariables): MutationPromise<CreateSectionData, CreateSectionVariables>;

interface CreateSectionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSectionVariables): MutationRef<CreateSectionData, CreateSectionVariables>;
}
export const createSectionRef: CreateSectionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createSection(dc: DataConnect, vars: CreateSectionVariables): MutationPromise<CreateSectionData, CreateSectionVariables>;

interface CreateSectionRef {
  ...
  (dc: DataConnect, vars: CreateSectionVariables): MutationRef<CreateSectionData, CreateSectionVariables>;
}
export const createSectionRef: CreateSectionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createSectionRef:
```typescript
const name = createSectionRef.operationName;
console.log(name);
```

### Variables
The `CreateSection` mutation requires an argument of type `CreateSectionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `CreateSection` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateSectionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateSectionData {
  section_insert: Section_Key;
}
```
### Using `CreateSection`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createSection, CreateSectionVariables } from '@dataconnect/generated';

// The `CreateSection` mutation requires an argument of type `CreateSectionVariables`:
const createSectionVars: CreateSectionVariables = {
  estimateId: ..., 
  name: ..., 
  length: ..., 
  width: ..., 
  height: ..., // optional
  depth: ..., 
  type: ..., 
  foamType: ..., 
  isCorrugatedMetal: ..., // optional
  pitch: ..., // optional
};

// Call the `createSection()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createSection(createSectionVars);
// Variables can be defined inline as well.
const { data } = await createSection({ estimateId: ..., name: ..., length: ..., width: ..., height: ..., depth: ..., type: ..., foamType: ..., isCorrugatedMetal: ..., pitch: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createSection(dataConnect, createSectionVars);

console.log(data.section_insert);

// Or, you can use the `Promise` API.
createSection(createSectionVars).then((response) => {
  const data = response.data;
  console.log(data.section_insert);
});
```

### Using `CreateSection`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createSectionRef, CreateSectionVariables } from '@dataconnect/generated';

// The `CreateSection` mutation requires an argument of type `CreateSectionVariables`:
const createSectionVars: CreateSectionVariables = {
  estimateId: ..., 
  name: ..., 
  length: ..., 
  width: ..., 
  height: ..., // optional
  depth: ..., 
  type: ..., 
  foamType: ..., 
  isCorrugatedMetal: ..., // optional
  pitch: ..., // optional
};

// Call the `createSectionRef()` function to get a reference to the mutation.
const ref = createSectionRef(createSectionVars);
// Variables can be defined inline as well.
const ref = createSectionRef({ estimateId: ..., name: ..., length: ..., width: ..., height: ..., depth: ..., type: ..., foamType: ..., isCorrugatedMetal: ..., pitch: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createSectionRef(dataConnect, createSectionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.section_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.section_insert);
});
```

