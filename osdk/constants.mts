export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kura-coordinator" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-coordinator-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kuracoordinator" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKuraCoordinator" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kura Storage Network Coordinator" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kura-coordinator service that governs operator node registration, shard placement, collateral scheduling, epoch settlement, and metadata plane synchronization across a permissionless" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kuraCoordinatorToRepositoryAnchor",
    "fromObject": "OperatorNode",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kuraCoordinatorToCanonicalParent",
    "fromObject": "OperatorNode",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/kura-coordinator-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorNode": "entityId",
  "ShardPlacement": "entityId",
  "CollateralSchedule": "entityId",
  "EpochSettlement": "entityId",
  "MetadataPlane": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-node": {
    "objectType": "OperatorNode",
    "primaryKey": "entityId"
  },
  "place-shard": {
    "objectType": "ShardPlacement",
    "primaryKey": "entityId"
  },
  "settle-epoch": {
    "objectType": "EpochSettlement",
    "primaryKey": "entityId"
  },
  "sync-metadata-plane": {
    "objectType": "MetadataPlane",
    "primaryKey": "entityId"
  },
  "update-collateral-schedule": {
    "objectType": "CollateralSchedule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
