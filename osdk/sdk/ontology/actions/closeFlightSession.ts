import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeFlightSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryRemainingPercent: {
      displayName: 'BatteryRemainingPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    currentAltitudeMeters: {
      displayName: 'CurrentAltitudeMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    currentSpeedMetersPerSecond: {
      displayName: 'CurrentSpeedMetersPerSecond';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionEndTimestamp: {
      displayName: 'SessionEndTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionStartTimestamp: {
      displayName: 'SessionStartTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionStatus: {
      displayName: 'SessionStatus';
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
   * Closes an active flight session, recording the end timestamp, final battery state, and transitioning the session status to COMPLETED.
   */
  export interface Params {
    readonly batteryRemainingPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentAltitudeMeters: ActionParam.PrimitiveType<'double'>;

    readonly currentSpeedMetersPerSecond: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionEndTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionStartTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Closes an active flight session, recording the end timestamp, final battery state, and transitioning the session status to COMPLETED.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeFlightSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeFlightSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Closes an active flight session, recording the end timestamp, final battery state, and transitioning the session status to COMPLETED.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [batteryRemainingPercent]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentAltitudeMeters
 * @param {ActionParam.PrimitiveType<"double">} currentSpeedMetersPerSecond
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sessionEndTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sessionStartTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} sessionStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeFlightSession extends ActionDefinition<closeFlightSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeFlightSession';
    description: 'Closes an active flight session, recording the end timestamp, final battery state, and transitioning the session status to COMPLETED.';
    displayName: 'Close Flight Session';
    modifiedEntities: {
      FlightSession: {
        created: true;
        modified: false;
      };
    };
    parameters: closeFlightSession.ParamsDefinition;
    rid: 'ri.action.close-flight-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-flight-session';

    signatures: closeFlightSession.Signatures;
  };
  apiName: 'closeFlightSession';
  type: 'action';
  unsanitizedApiName: 'close-flight-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeFlightSession: closeFlightSession = {
  apiName: 'closeFlightSession',
  type: 'action',
  unsanitizedApiName: 'close-flight-session',
  osdkMetadata: $osdkMetadata,
};
