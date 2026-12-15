import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeShard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    placedAt: {
      displayName: 'PlacedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    placementActive: {
      displayName: 'PlacementActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    replicationFactor: {
      displayName: 'ReplicationFactor';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shardId: {
      displayName: 'ShardId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetNodeId: {
      displayName: 'TargetNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assigns a data shard to an operator node, respecting availability constraints and replication requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly placedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly placementActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly replicationFactor: ActionParam.PrimitiveType<'integer'>;

    readonly shardId: ActionParam.PrimitiveType<'string'>;

    readonly targetNodeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a data shard to an operator node, respecting availability constraints and replication requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeShard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeShard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a data shard to an operator node, respecting availability constraints and replication requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [placedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [placementActive]
 * @param {ActionParam.PrimitiveType<"integer">} replicationFactor
 * @param {ActionParam.PrimitiveType<"string">} shardId
 * @param {ActionParam.PrimitiveType<"string">} targetNodeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeShard extends ActionDefinition<placeShard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeShard';
    description: 'Assigns a data shard to an operator node, respecting availability constraints and replication requirements.';
    displayName: 'Place Shard';
    modifiedEntities: {
      ShardPlacement: {
        created: true;
        modified: false;
      };
    };
    parameters: placeShard.ParamsDefinition;
    rid: 'ri.action.place-shard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-shard';

    signatures: placeShard.Signatures;
  };
  apiName: 'placeShard';
  type: 'action';
  unsanitizedApiName: 'place-shard';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeShard: placeShard = {
  apiName: 'placeShard',
  type: 'action',
  unsanitizedApiName: 'place-shard',
  osdkMetadata: $osdkMetadata,
};
