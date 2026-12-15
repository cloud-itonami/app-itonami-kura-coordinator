import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kura-coordinator under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOperatorNode = defineObject({
  apiName: "OperatorNode",
  displayName: "Operator Node",
  pluralDisplayName: "Operator Nodes",
  description: "A registered physical or virtual node that participates in the kura storage network by declaring availability and accepting shard placements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeId: str(),
    physicalTb: dbl(),
    availability: str(),
    operatorDomain: str(),
    siteLabel: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShardPlacement = defineObject({
  apiName: "ShardPlacement",
  displayName: "Shard Placement",
  pluralDisplayName: "Shard Placements",
  description: "A record of a data shard assigned to a specific operator node, tracking placement decisions and durability guarantees.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shardId: str(),
    targetNodeId: str(),
    replicationFactor: int(),
    placedAt: ts(),
    placementActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEpochSettlement = defineObject({
  apiName: "EpochSettlement",
  displayName: "Epoch Settlement",
  pluralDisplayName: "Epoch Settlements",
  description: "A settlement record for a given epoch, capturing collateral status, slashing events, and final accounting for the storage period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    epochNumber: int(),
    settledAt: ts(),
    totalSlashed: dbl(),
    settlementComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollateralSchedule = defineObject({
  apiName: "CollateralSchedule",
  displayName: "Collateral Schedule",
  pluralDisplayName: "Collateral Schedules",
  description: "A schedule entry defining the collateral requirements and slashing conditions for an operator node within a given epoch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeId: str(),
    collateralAmount: dbl(),
    slashingThreshold: dbl(),
    epochNumber: int(),
    scheduleActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMetadataPlane = defineObject({
  apiName: "MetadataPlane",
  displayName: "Metadata Plane",
  pluralDisplayName: "Metadata Planes",
  description: "A record in the metadata plane that tracks object metadata, indexing state, and consistency for the storage network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    objectKey: str(),
    metadataVersion: int(),
    lastSyncedAt: ts(),
    syncConsistent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNodeHasShardPlacements = defineLink({
  apiName: "nodeHasShardPlacements",
  one: {
    object: objOperatorNode,
    metadata: {
      apiName: "shardPlacements",
      displayName: "shardPlacements",
      pluralDisplayName: "shardPlacements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShardPlacement,
    metadata: {
      apiName: "hostingNode",
      displayName: "hostingNode",
      pluralDisplayName: "hostingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShardPlacementInEpoch = defineLink({
  apiName: "shardPlacementInEpoch",
  one: {
    object: objShardPlacement,
    metadata: {
      apiName: "epochSettlements",
      displayName: "epochSettlements",
      pluralDisplayName: "epochSettlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEpochSettlement,
    metadata: {
      apiName: "sourcePlacement",
      displayName: "sourcePlacement",
      pluralDisplayName: "sourcePlacement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeHasCollateralSchedule = defineLink({
  apiName: "nodeHasCollateralSchedule",
  one: {
    object: objOperatorNode,
    metadata: {
      apiName: "collateralSchedules",
      displayName: "collateralSchedules",
      pluralDisplayName: "collateralSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollateralSchedule,
    metadata: {
      apiName: "governingNode",
      displayName: "governingNode",
      pluralDisplayName: "governingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMetadataPlaneTracksShard = defineLink({
  apiName: "metadataPlaneTracksShard",
  one: {
    object: objMetadataPlane,
    metadata: {
      apiName: "trackedPlacements",
      displayName: "trackedPlacements",
      pluralDisplayName: "trackedPlacements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShardPlacement,
    metadata: {
      apiName: "metadataSource",
      displayName: "metadataSource",
      pluralDisplayName: "metadataSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterOperatorNode = defineCreateObjectAction({
  objectType: objOperatorNode,
  apiName: "register-operator-node",
  displayName: "Register Operator Node",
  description: "Registers a new operator node with required availability declaration. Refuses registration if availability is omitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeId: reqStr(),
    physicalTb: reqDbl(),
    availability: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceShard = defineCreateObjectAction({
  objectType: objShardPlacement,
  apiName: "place-shard",
  displayName: "Place Shard",
  description: "Assigns a data shard to an operator node, respecting availability constraints and replication requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shardId: reqStr(),
    targetNodeId: reqStr(),
    replicationFactor: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleEpoch = defineCreateObjectAction({
  objectType: objEpochSettlement,
  apiName: "settle-epoch",
  displayName: "Settle Epoch",
  description: "Finalizes settlement for a given epoch, computing slashing outcomes and collateral adjustments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    epochNumber: reqInt(),
    settledAt: reqTs(),
    totalSlashed: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCollateralSchedule = defineCreateObjectAction({
  objectType: objCollateralSchedule,
  apiName: "update-collateral-schedule",
  displayName: "Update Collateral Schedule",
  description: "Updates the collateral amount or slashing threshold for an operator node's schedule entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeId: reqStr(),
    collateralAmount: reqDbl(),
    slashingThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncMetadataPlane = defineCreateObjectAction({
  objectType: objMetadataPlane,
  apiName: "sync-metadata-plane",
  displayName: "Sync Metadata Plane",
  description: "Triggers a metadata synchronization pass for a tracked object, updating version and consistency state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    objectKey: reqStr(),
    metadataVersion: reqInt(),
    lastSyncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
