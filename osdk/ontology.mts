import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOperatorNode = defineObject({
  apiName: "OperatorNode",
  displayName: "Operator Node",
  pluralDisplayName: "Operator Nodes",
  description: "A registered storage node that declares availability and physical capacity to the coordinator network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeId: str(),
    physicalTb: dbl(),
    availability: str(),
    domainOperator: str(),
    domainSite: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShardPlacement = defineObject({
  apiName: "ShardPlacement",
  displayName: "Shard Placement",
  pluralDisplayName: "Shard Placements",
  description: "A record of a data shard assigned to a specific operator node within the storage network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shardId: str(),
    targetNodeId: str(),
    shardSizeGb: dbl(),
    replicationFactor: int(),
    placedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollateralSchedule = defineObject({
  apiName: "CollateralSchedule",
  displayName: "Collateral Schedule",
  pluralDisplayName: "Collateral Schedules",
  description: "A schedule defining collateral requirements and slashing conditions for operator nodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleVersion: int(),
    baseCollateralTb: dbl(),
    slashingPenaltyRate: dbl(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEpochSettlement = defineObject({
  apiName: "EpochSettlement",
  displayName: "Epoch Settlement",
  pluralDisplayName: "Epoch Settlements",
  description: "A settlement record for a network epoch, capturing rewards, penalties, and state transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    epochNumber: int(),
    settledAt: ts(),
    totalRewardsDistributed: dbl(),
    totalPenaltiesApplied: dbl(),
    participatingNodeCount: int(),
    isFinalized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMetadataPlane = defineObject({
  apiName: "MetadataPlane",
  displayName: "Metadata Plane",
  pluralDisplayName: "Metadata Planes",
  description: "The authoritative metadata state for the storage network, synchronized across the coordinator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    syncVersion: int(),
    lastSyncedAt: ts(),
    totalShardsTracked: int(),
    totalNodesTracked: int(),
    isConsistent: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNodeHasShardPlacement = defineLink({
  apiName: "nodeHasShardPlacement",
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

export const linkNodeCoveredByCollateralSchedule = defineLink({
  apiName: "nodeCoveredByCollateralSchedule",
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
      apiName: "governingSchedule",
      displayName: "governingSchedule",
      pluralDisplayName: "governingSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEpochSettlementCoversNode = defineLink({
  apiName: "epochSettlementCoversNode",
  one: {
    object: objEpochSettlement,
    metadata: {
      apiName: "settledNodes",
      displayName: "settledNodes",
      pluralDisplayName: "settledNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorNode,
    metadata: {
      apiName: "settlementEpoch",
      displayName: "settlementEpoch",
      pluralDisplayName: "settlementEpoch",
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
      apiName: "trackedShards",
      displayName: "trackedShards",
      pluralDisplayName: "trackedShards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShardPlacement,
    metadata: {
      apiName: "trackingPlane",
      displayName: "trackingPlane",
      pluralDisplayName: "trackingPlane",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMetadataPlaneTracksNode = defineLink({
  apiName: "metadataPlaneTracksNode",
  one: {
    object: objMetadataPlane,
    metadata: {
      apiName: "trackedNodes",
      displayName: "trackedNodes",
      pluralDisplayName: "trackedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorNode,
    metadata: {
      apiName: "trackingPlane",
      displayName: "trackingPlane",
      pluralDisplayName: "trackingPlane",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kuraCoordinatorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kuraCoordinatorGovernedRecords",
      displayName: "kuraCoordinatorGovernedRecords",
      pluralDisplayName: "kuraCoordinatorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kuraCoordinatorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kuraCoordinatorDomainItems",
      displayName: "kuraCoordinatorDomainItems",
      pluralDisplayName: "kuraCoordinatorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterOperatorNode = defineCreateObjectAction({
  objectType: objOperatorNode,
  apiName: "register-operator-node",
  displayName: "Register Operator Node",
  description: "Registers a new operator node with declared availability and physical capacity. Availability is required and cannot be defaulted.",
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
  description: "Assigns a data shard to an operator node based on capacity, availability, and collateral schedule constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shardId: reqStr(),
    targetNodeId: reqStr(),
    shardSizeGb: reqDbl(),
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
  description: "Finalizes an epoch settlement by computing rewards and penalties across all participating operator nodes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    epochNumber: reqInt(),
    settledAt: reqTs(),
    totalRewardsDistributed: reqDbl(),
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
  description: "Synchronizes the metadata plane state with the current network state, updating shard and node counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    syncVersion: reqInt(),
    lastSyncedAt: reqTs(),
    totalShardsTracked: reqInt(),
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
  description: "Creates or updates a collateral schedule version with new base requirements and slashing parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleVersion: reqInt(),
    baseCollateralTb: reqDbl(),
    slashingPenaltyRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
