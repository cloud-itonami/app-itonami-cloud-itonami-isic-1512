import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchFinishedShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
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
    destinationAddress: {
      displayName: 'DestinationAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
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
    isDispatched: {
      displayName: 'IsDispatched';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippingWeightKg: {
      displayName: 'ShippingWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalUnits: {
      displayName: 'TotalUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Coordinates the outbound shipment of finished luggage goods, setting destination, weight, and dispatch status. Requires Luggage Governor gate approval.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationAddress: ActionParam.PrimitiveType<'string'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDispatched?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shipmentId: ActionParam.PrimitiveType<'string'>;

    readonly shippingWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly totalUnits: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Coordinates the outbound shipment of finished luggage goods, setting destination, weight, and dispatch status. Requires Luggage Governor gate approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchFinishedShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchFinishedShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Coordinates the outbound shipment of finished luggage goods, setting destination, weight, and dispatch status. Requires Luggage Governor gate approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDispatched]
 * @param {ActionParam.PrimitiveType<"string">} shipmentId
 * @param {ActionParam.PrimitiveType<"double">} shippingWeightKg
 * @param {ActionParam.PrimitiveType<"integer">} totalUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchFinishedShipment extends ActionDefinition<dispatchFinishedShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchFinishedShipment';
    description: 'Coordinates the outbound shipment of finished luggage goods, setting destination, weight, and dispatch status. Requires Luggage Governor gate approval.';
    displayName: 'Dispatch Finished Shipment';
    modifiedEntities: {
      FinishedProductShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchFinishedShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-finished-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-finished-shipment';

    signatures: dispatchFinishedShipment.Signatures;
  };
  apiName: 'dispatchFinishedShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-finished-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchFinishedShipment: dispatchFinishedShipment = {
  apiName: 'dispatchFinishedShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-finished-shipment',
  osdkMetadata: $osdkMetadata,
};
