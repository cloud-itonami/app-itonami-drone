import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace launchFlightMission {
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
    missionCode: {
      displayName: 'MissionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    missionStatus: {
      displayName: 'MissionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    plannedEndAt: {
      displayName: 'PlannedEndAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    plannedStartAt: {
      displayName: 'PlannedStartAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalDistanceKm: {
      displayName: 'TotalDistanceKm';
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
    waypointCount: {
      displayName: 'WaypointCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Transitions a planned mission to active status, assigning an airframe and initiating a flight session.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly missionCode: ActionParam.PrimitiveType<'string'>;

    readonly missionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly plannedEndAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly plannedStartAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalDistanceKm?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waypointCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a planned mission to active status, assigning an airframe and initiating a flight session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: launchFlightMission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<launchFlightMission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a planned mission to active status, assigning an airframe and initiating a flight session.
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
 * @param {ActionParam.PrimitiveType<"string">} missionCode
 * @param {ActionParam.PrimitiveType<"string">} [missionStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedEndAt
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedStartAt
 * @param {ActionParam.PrimitiveType<"double">} [totalDistanceKm]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [waypointCount]
 */
export interface launchFlightMission extends ActionDefinition<launchFlightMission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'launchFlightMission';
    description: 'Transitions a planned mission to active status, assigning an airframe and initiating a flight session.';
    displayName: 'Launch Flight Mission';
    modifiedEntities: {
      FlightMission: {
        created: true;
        modified: false;
      };
    };
    parameters: launchFlightMission.ParamsDefinition;
    rid: 'ri.action.launch-flight-mission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'launch-flight-mission';

    signatures: launchFlightMission.Signatures;
  };
  apiName: 'launchFlightMission';
  type: 'action';
  unsanitizedApiName: 'launch-flight-mission';
  osdkMetadata: typeof $osdkMetadata;
}

export const launchFlightMission: launchFlightMission = {
  apiName: 'launchFlightMission',
  type: 'action',
  unsanitizedApiName: 'launch-flight-mission',
  osdkMetadata: $osdkMetadata,
};
