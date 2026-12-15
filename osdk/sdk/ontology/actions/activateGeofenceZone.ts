import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateGeofenceZone {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    centerLatDeg: {
      displayName: 'CenterLatDeg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    centerLonDeg: {
      displayName: 'CenterLonDeg';
      multiplicity: false;
      nullable: true;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    radiusMeters: {
      displayName: 'RadiusMeters';
      multiplicity: false;
      nullable: true;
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
    zoneName: {
      displayName: 'ZoneName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    zoneType: {
      displayName: 'ZoneType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Activates a geofence zone, enforcing it against all currently active missions and airframes.
   */
  export interface Params {
    readonly centerLatDeg: ActionParam.PrimitiveType<'double'>;

    readonly centerLonDeg?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly radiusMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneName: ActionParam.PrimitiveType<'string'>;

    readonly zoneType: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a geofence zone, enforcing it against all currently active missions and airframes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateGeofenceZone.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateGeofenceZone.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a geofence zone, enforcing it against all currently active missions and airframes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} centerLatDeg
 * @param {ActionParam.PrimitiveType<"double">} [centerLonDeg]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} [radiusMeters]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} zoneName
 * @param {ActionParam.PrimitiveType<"string">} zoneType
 */
export interface activateGeofenceZone extends ActionDefinition<activateGeofenceZone.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateGeofenceZone';
    description: 'Activates a geofence zone, enforcing it against all currently active missions and airframes.';
    displayName: 'Activate Geofence Zone';
    modifiedEntities: {
      GeofenceZone: {
        created: true;
        modified: false;
      };
    };
    parameters: activateGeofenceZone.ParamsDefinition;
    rid: 'ri.action.activate-geofence-zone';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-geofence-zone';

    signatures: activateGeofenceZone.Signatures;
  };
  apiName: 'activateGeofenceZone';
  type: 'action';
  unsanitizedApiName: 'activate-geofence-zone';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateGeofenceZone: activateGeofenceZone = {
  apiName: 'activateGeofenceZone',
  type: 'action',
  unsanitizedApiName: 'activate-geofence-zone',
  osdkMetadata: $osdkMetadata,
};
