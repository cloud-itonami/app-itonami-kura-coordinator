import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleEpoch {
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
    epochNumber: {
      displayName: 'EpochNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    settlementComplete: {
      displayName: 'SettlementComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    totalSlashed: {
      displayName: 'TotalSlashed';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Finalizes settlement for a given epoch, computing slashing outcomes and collateral adjustments.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly epochNumber: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly settledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly settlementComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly totalSlashed: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes settlement for a given epoch, computing slashing outcomes and collateral adjustments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleEpoch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleEpoch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes settlement for a given epoch, computing slashing outcomes and collateral adjustments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} epochNumber
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} settledAt
 * @param {ActionParam.PrimitiveType<"boolean">} [settlementComplete]
 * @param {ActionParam.PrimitiveType<"double">} totalSlashed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleEpoch extends ActionDefinition<settleEpoch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleEpoch';
    description: 'Finalizes settlement for a given epoch, computing slashing outcomes and collateral adjustments.';
    displayName: 'Settle Epoch';
    modifiedEntities: {
      EpochSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: settleEpoch.ParamsDefinition;
    rid: 'ri.action.settle-epoch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-epoch';

    signatures: settleEpoch.Signatures;
  };
  apiName: 'settleEpoch';
  type: 'action';
  unsanitizedApiName: 'settle-epoch';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleEpoch: settleEpoch = {
  apiName: 'settleEpoch',
  type: 'action',
  unsanitizedApiName: 'settle-epoch',
  osdkMetadata: $osdkMetadata,
};
