import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShardPlacement } from './ShardPlacement.js';
import type { CollateralSchedule } from './CollateralSchedule.js';
import type { EpochSettlement } from './EpochSettlement.js';
import type { MetadataPlane } from './MetadataPlane.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace OperatorNode {
  export type PropertyKeys =
    | 'availability'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'domainOperator'
    | 'domainSite'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'nodeId'
    | 'ontologyVerificationState'
    | 'physicalTb'
    | 'registeredAt'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly collateralSchedules: CollateralSchedule.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly settlementEpoch: $SingleLinkAccessor<EpochSettlement>;
    readonly shardPlacements: ShardPlacement.ObjectSet;
    readonly trackingPlane: $SingleLinkAccessor<MetadataPlane>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Availability'
     */
    readonly availability: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainOperator'
     */
    readonly domainOperator: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainSite'
     */
    readonly domainSite: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeId'
     */
    readonly nodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhysicalTb'
     */
    readonly physicalTb: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OperatorNode, OperatorNode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OperatorNode.Props = keyof OperatorNode.Props,
  > = $Osdk.Instance<OperatorNode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OperatorNode.Props = keyof OperatorNode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OperatorNode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OperatorNode';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OperatorNode.ObjectSet;
    props: OperatorNode.Props;
    linksType: OperatorNode.Links;
    strictProps: OperatorNode.StrictProps;
    requiredProps: 'entityId';
    apiName: 'OperatorNode';
    description: 'A registered storage node that declares availability and physical capacity to the coordinator network.';
    displayName: 'Operator Node';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      collateralSchedules: $ObjectMetadata.Link<CollateralSchedule, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      settlementEpoch: $ObjectMetadata.Link<EpochSettlement, false>;
      shardPlacements: $ObjectMetadata.Link<ShardPlacement, true>;
      trackingPlane: $ObjectMetadata.Link<MetadataPlane, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Availability'
       */
      availability: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainOperator'
       */
      domainOperator: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainSite'
       */
      domainSite: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeId'
       */
      nodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhysicalTb'
       */
      physicalTb: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OperatorNode';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const OperatorNode = {
  type: 'object',
  apiName: 'OperatorNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OperatorNode',
  },
} satisfies OperatorNode & { internalDoNotUseMetadata: { rid: string } } as OperatorNode;
