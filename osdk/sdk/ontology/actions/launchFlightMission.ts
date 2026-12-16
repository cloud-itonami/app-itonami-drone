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
    missionName: {
      displayName: 'MissionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    missionStartTimestamp: {
      displayName: 'MissionStartTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    missionType: {
      displayName: 'MissionType';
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
    plannedWaypointCount: {
      displayName: 'PlannedWaypointCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalDistanceMeters: {
      displayName: 'TotalDistanceMeters';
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
  };

  /**
   * Initiates a flight mission by validating the execution mode digest and assigning an available airframe, transitioning the mission to active state.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly missionName: ActionParam.PrimitiveType<'string'>;

    readonly missionStartTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly missionType: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly plannedWaypointCount: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalDistanceMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a flight mission by validating the execution mode digest and assigning an available airframe, transitioning the mission to active state.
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
 * Initiates a flight mission by validating the execution mode digest and assigning an available airframe, transitioning the mission to active state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} missionName
 * @param {ActionParam.PrimitiveType<"timestamp">} [missionStartTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} missionType
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} plannedWaypointCount
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [totalDistanceMeters]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface launchFlightMission extends ActionDefinition<launchFlightMission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'launchFlightMission';
    description: 'Initiates a flight mission by validating the execution mode digest and assigning an available airframe, transitioning the mission to active state.';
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
