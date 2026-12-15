import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestTelemetryFrame {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    altitudeMeters: {
      displayName: 'AltitudeMeters';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    batteryVoltageV: {
      displayName: 'BatteryVoltageV';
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
    frameSequence: {
      displayName: 'FrameSequence';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    headingDeg: {
      displayName: 'HeadingDeg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    latitudeDeg: {
      displayName: 'LatitudeDeg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    longitudeDeg: {
      displayName: 'LongitudeDeg';
      multiplicity: false;
      nullable: false;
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
   * Records a single MAVLink telemetry frame from an airframe, validating sequence continuity and geofence containment.
   */
  export interface Params {
    readonly altitudeMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly batteryVoltageV?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameSequence: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headingDeg?: ActionParam.PrimitiveType<'double'> | null;

    readonly latitudeDeg: ActionParam.PrimitiveType<'double'>;

    readonly longitudeDeg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a single MAVLink telemetry frame from an airframe, validating sequence continuity and geofence containment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestTelemetryFrame.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestTelemetryFrame.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a single MAVLink telemetry frame from an airframe, validating sequence continuity and geofence containment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [altitudeMeters]
 * @param {ActionParam.PrimitiveType<"double">} [batteryVoltageV]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} frameSequence
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [headingDeg]
 * @param {ActionParam.PrimitiveType<"double">} latitudeDeg
 * @param {ActionParam.PrimitiveType<"double">} longitudeDeg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestTelemetryFrame extends ActionDefinition<ingestTelemetryFrame.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestTelemetryFrame';
    description: 'Records a single MAVLink telemetry frame from an airframe, validating sequence continuity and geofence containment.';
    displayName: 'Ingest Telemetry Frame';
    modifiedEntities: {
      TelemetryFrame: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestTelemetryFrame.ParamsDefinition;
    rid: 'ri.action.ingest-telemetry-frame';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-telemetry-frame';

    signatures: ingestTelemetryFrame.Signatures;
  };
  apiName: 'ingestTelemetryFrame';
  type: 'action';
  unsanitizedApiName: 'ingest-telemetry-frame';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestTelemetryFrame: ingestTelemetryFrame = {
  apiName: 'ingestTelemetryFrame',
  type: 'action',
  unsanitizedApiName: 'ingest-telemetry-frame',
  osdkMetadata: $osdkMetadata,
};
