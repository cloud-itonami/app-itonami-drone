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
    geofenceBreachCount: {
      displayName: 'GeofenceBreachCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    landedAt: {
      displayName: 'LandedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    launchedAt: {
      displayName: 'LaunchedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionCode: {
      displayName: 'SessionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    telemetryFrameCount: {
      displayName: 'TelemetryFrameCount';
      multiplicity: false;
      nullable: true;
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
   * Marks a flight session as landed, computes outcome, and aggregates telemetry and breach counts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geofenceBreachCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly landedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly launchedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly outcome?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionCode: ActionParam.PrimitiveType<'string'>;

    readonly telemetryFrameCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a flight session as landed, computes outcome, and aggregates telemetry and breach counts.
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
 * Marks a flight session as landed, computes outcome, and aggregates telemetry and breach counts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [geofenceBreachCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} landedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} launchedAt
 * @param {ActionParam.PrimitiveType<"string">} [outcome]
 * @param {ActionParam.PrimitiveType<"string">} sessionCode
 * @param {ActionParam.PrimitiveType<"integer">} [telemetryFrameCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeFlightSession extends ActionDefinition<closeFlightSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeFlightSession';
    description: 'Marks a flight session as landed, computes outcome, and aggregates telemetry and breach counts.';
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
