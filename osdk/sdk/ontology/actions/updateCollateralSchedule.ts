import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateCollateralSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collateralAmount: {
      displayName: 'CollateralAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
      nullable: true;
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
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduleActive: {
      displayName: 'ScheduleActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    slashingThreshold: {
      displayName: 'SlashingThreshold';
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
   * Updates the collateral amount or slashing threshold for an operator node's schedule entry.
   */
  export interface Params {
    readonly collateralAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly epochNumber?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nodeId: ActionParam.PrimitiveType<'string'>;

    readonly scheduleActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly slashingThreshold: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the collateral amount or slashing threshold for an operator node's schedule entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCollateralSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCollateralSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the collateral amount or slashing threshold for an operator node's schedule entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} collateralAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [epochNumber]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} nodeId
 * @param {ActionParam.PrimitiveType<"boolean">} [scheduleActive]
 * @param {ActionParam.PrimitiveType<"double">} slashingThreshold
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCollateralSchedule extends ActionDefinition<updateCollateralSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCollateralSchedule';
    description: "Updates the collateral amount or slashing threshold for an operator node's schedule entry.";
    displayName: 'Update Collateral Schedule';
    modifiedEntities: {
      CollateralSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: updateCollateralSchedule.ParamsDefinition;
    rid: 'ri.action.update-collateral-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-collateral-schedule';

    signatures: updateCollateralSchedule.Signatures;
  };
  apiName: 'updateCollateralSchedule';
  type: 'action';
  unsanitizedApiName: 'update-collateral-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCollateralSchedule: updateCollateralSchedule = {
  apiName: 'updateCollateralSchedule',
  type: 'action',
  unsanitizedApiName: 'update-collateral-schedule',
  osdkMetadata: $osdkMetadata,
};
