import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createProductionBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchName: {
      displayName: 'BatchName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityCompleted: {
      displayName: 'QuantityCompleted';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    quantityPlanned: {
      displayName: 'QuantityPlanned';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Drafts a new production batch for cutting/stitching/assembly, specifying material type, planned quantity, and target line. Requires Luggage Governor approval before execution.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly batchName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly quantityCompleted?: ActionParam.PrimitiveType<'integer'> | null;

    readonly quantityPlanned: ActionParam.PrimitiveType<'integer'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Drafts a new production batch for cutting/stitching/assembly, specifying material type, planned quantity, and target line. Requires Luggage Governor approval before execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createProductionBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createProductionBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Drafts a new production batch for cutting/stitching/assembly, specifying material type, planned quantity, and target line. Requires Luggage Governor approval before execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"string">} batchName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"integer">} [quantityCompleted]
 * @param {ActionParam.PrimitiveType<"integer">} quantityPlanned
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createProductionBatch extends ActionDefinition<createProductionBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createProductionBatch';
    description: 'Drafts a new production batch for cutting/stitching/assembly, specifying material type, planned quantity, and target line. Requires Luggage Governor approval before execution.';
    displayName: 'Create Production Batch';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: createProductionBatch.ParamsDefinition;
    rid: 'ri.action.create-production-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-production-batch';

    signatures: createProductionBatch.Signatures;
  };
  apiName: 'createProductionBatch';
  type: 'action';
  unsanitizedApiName: 'create-production-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const createProductionBatch: createProductionBatch = {
  apiName: 'createProductionBatch',
  type: 'action',
  unsanitizedApiName: 'create-production-batch',
  osdkMetadata: $osdkMetadata,
};
