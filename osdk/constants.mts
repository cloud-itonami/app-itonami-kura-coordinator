export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kura-coordinator" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-coordinator-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kuracoordinator" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKuraCoordinator" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kura Storage Network Coordinator" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kura-coordinator operator-facing surface: node registration, availability declaration, shard placement, and epoch settlement across a permissionless storage network." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "EpochSettlement": "entityId",
  "CollateralSchedule": "entityId",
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
  "update-collateral-schedule": {
    "objectType": "CollateralSchedule",
    "primaryKey": "entityId"
  },
  "sync-metadata-plane": {
    "objectType": "MetadataPlane",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
