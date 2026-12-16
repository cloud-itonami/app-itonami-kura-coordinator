<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kura-coordinator — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-coordinator-v1`
- **Display Name**: Kura Storage Network Coordinator
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kuraCoordinatorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kuraCoordinatorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `OperatorNode` (PK: `entityId`) — A registered storage node that declares availability and physical capacity to the coordinator network.
- `ShardPlacement` (PK: `entityId`) — A record of a data shard assigned to a specific operator node within the storage network.
- `CollateralSchedule` (PK: `entityId`) — A schedule defining collateral requirements and slashing conditions for operator nodes.
- `EpochSettlement` (PK: `entityId`) — A settlement record for a network epoch, capturing rewards, penalties, and state transitions.
- `MetadataPlane` (PK: `entityId`) — The authoritative metadata state for the storage network, synchronized across the coordinator.
