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
    airframeModel: {
      displayName: 'AirframeModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batteryCapacityMah: {
      displayName: 'BatteryCapacityMah';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    lastMaintenanceTimestamp: {
      displayName: 'LastMaintenanceTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxFlightAltitudeMeters: {
      displayName: 'MaxFlightAltitudeMeters';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Registers a new drone airframe into the fleet registry, assigning a serial number and setting initial registration status to ACTIVE.
   */
  export interface Params {
    readonly airframeModel: ActionParam.PrimitiveType<'string'>;

    readonly batteryCapacityMah?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastMaintenanceTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxFlightAltitudeMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly serialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new drone airframe into the fleet registry, assigning a serial number and setting initial registration status to ACTIVE.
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
 * Registers a new drone airframe into the fleet registry, assigning a serial number and setting initial registration status to ACTIVE.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} airframeModel
 * @param {ActionParam.PrimitiveType<"integer">} [batteryCapacityMah]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenanceTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [maxFlightAltitudeMeters]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} serialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAirframe extends ActionDefinition<registerAirframe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAirframe';
    description: 'Registers a new drone airframe into the fleet registry, assigning a serial number and setting initial registration status to ACTIVE.';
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
