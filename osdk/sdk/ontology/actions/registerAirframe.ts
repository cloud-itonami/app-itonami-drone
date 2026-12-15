import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAirframe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    airframeClass: {
      displayName: 'AirframeClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batteryCycleCount: {
      displayName: 'BatteryCycleCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isAirworthy: {
      displayName: 'IsAirworthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectionAt: {
      displayName: 'LastInspectionAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxPayloadKg: {
      displayName: 'MaxPayloadKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    serialNumber: {
      displayName: 'SerialNumber';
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
   * Registers a new drone airframe into the fleet with serial number, airframe class, and initial airworthiness status.
   */
  export interface Params {
    readonly airframeClass: ActionParam.PrimitiveType<'string'>;

    readonly batteryCycleCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAirworthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxPayloadKg: ActionParam.PrimitiveType<'double'>;

    readonly serialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new drone airframe into the fleet with serial number, airframe class, and initial airworthiness status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAirframe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAirframe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new drone airframe into the fleet with serial number, airframe class, and initial airworthiness status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} airframeClass
 * @param {ActionParam.PrimitiveType<"integer">} [batteryCycleCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAirworthy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionAt]
 * @param {ActionParam.PrimitiveType<"double">} maxPayloadKg
 * @param {ActionParam.PrimitiveType<"string">} serialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAirframe extends ActionDefinition<registerAirframe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAirframe';
    description: 'Registers a new drone airframe into the fleet with serial number, airframe class, and initial airworthiness status.';
    displayName: 'Register Airframe';
    modifiedEntities: {
      DroneAirframe: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAirframe.ParamsDefinition;
    rid: 'ri.action.register-airframe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-airframe';

    signatures: registerAirframe.Signatures;
  };
  apiName: 'registerAirframe';
  type: 'action';
  unsanitizedApiName: 'register-airframe';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAirframe: registerAirframe = {
  apiName: 'registerAirframe',
  type: 'action',
  unsanitizedApiName: 'register-airframe',
  osdkMetadata: $osdkMetadata,
};
