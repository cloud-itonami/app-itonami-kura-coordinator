import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOperatorNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    availability: {
      displayName: 'Availability';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    domainOperator: {
      displayName: 'DomainOperator';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    domainSite: {
      displayName: 'DomainSite';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    physicalTb: {
      displayName: 'PhysicalTb';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Registers a new operator node with declared availability and physical capacity. Availability is required and cannot be defaulted.
   */
  export interface Params {
    readonly availability: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainOperator?: ActionParam.PrimitiveType<'string'> | null;

    readonly domainSite?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nodeId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly physicalTb: ActionParam.PrimitiveType<'double'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new operator node with declared availability and physical capacity. Availability is required and cannot be defaulted.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOperatorNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOperatorNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new operator node with declared availability and physical capacity. Availability is required and cannot be defaulted.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} availability
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [domainOperator]
 * @param {ActionParam.PrimitiveType<"string">} [domainSite]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} nodeId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} physicalTb
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOperatorNode extends ActionDefinition<registerOperatorNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOperatorNode';
    description: 'Registers a new operator node with declared availability and physical capacity. Availability is required and cannot be defaulted.';
    displayName: 'Register Operator Node';
    modifiedEntities: {
      OperatorNode: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOperatorNode.ParamsDefinition;
    rid: 'ri.action.register-operator-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-operator-node';

    signatures: registerOperatorNode.Signatures;
  };
  apiName: 'registerOperatorNode';
  type: 'action';
  unsanitizedApiName: 'register-operator-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOperatorNode: registerOperatorNode = {
  apiName: 'registerOperatorNode',
  type: 'action',
  unsanitizedApiName: 'register-operator-node',
  osdkMetadata: $osdkMetadata,
};
