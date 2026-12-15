import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMaterialSource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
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
    fairLaborVerified: {
      displayName: 'FairLaborVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originCountry: {
      displayName: 'OriginCountry';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcedAt: {
      displayName: 'SourcedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplierName: {
      displayName: 'SupplierName';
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
   * Records the provenance and sourcing transparency of a raw material batch, including supplier, origin country, and fair labor verification status.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fairLaborVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originCountry: ActionParam.PrimitiveType<'string'>;

    readonly sourcedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceId: ActionParam.PrimitiveType<'string'>;

    readonly supplierName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the provenance and sourcing transparency of a raw material batch, including supplier, origin country, and fair labor verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMaterialSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMaterialSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the provenance and sourcing transparency of a raw material batch, including supplier, origin country, and fair labor verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [fairLaborVerified]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originCountry
 * @param {ActionParam.PrimitiveType<"timestamp">} [sourcedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceId
 * @param {ActionParam.PrimitiveType<"string">} supplierName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMaterialSource extends ActionDefinition<registerMaterialSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMaterialSource';
    description: 'Records the provenance and sourcing transparency of a raw material batch, including supplier, origin country, and fair labor verification status.';
    displayName: 'Register Material Source';
    modifiedEntities: {
      MaterialSourceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMaterialSource.ParamsDefinition;
    rid: 'ri.action.register-material-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-material-source';

    signatures: registerMaterialSource.Signatures;
  };
  apiName: 'registerMaterialSource';
  type: 'action';
  unsanitizedApiName: 'register-material-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMaterialSource: registerMaterialSource = {
  apiName: 'registerMaterialSource',
  type: 'action',
  unsanitizedApiName: 'register-material-source',
  osdkMetadata: $osdkMetadata,
};
