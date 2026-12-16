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
      nullable: false;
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
    frameSequenceNumber: {
      displayName: 'FrameSequenceNumber';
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
    headingDegrees: {
      displayName: 'HeadingDegrees';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ingestionTimestamp: {
      displayName: 'IngestionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isFrameValid: {
      displayName: 'IsFrameValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    velocityMetersPerSecond: {
      displayName: 'VelocityMetersPerSecond';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Ingests a single telemetry frame from an airframe, validating frame integrity and associating it with the source airframe record.
   */
  export interface Params {
    readonly altitudeMeters: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameSequenceNumber: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headingDegrees?: ActionParam.PrimitiveType<'double'> | null;

    readonly ingestionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isFrameValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly velocityMetersPerSecond?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a single telemetry frame from an airframe, validating frame integrity and associating it with the source airframe record.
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
 * Ingests a single telemetry frame from an airframe, validating frame integrity and associating it with the source airframe record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} altitudeMeters
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} frameSequenceNumber
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [headingDegrees]
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestionTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isFrameValid]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [velocityMetersPerSecond]
 */
export interface ingestTelemetryFrame extends ActionDefinition<ingestTelemetryFrame.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestTelemetryFrame';
    description: 'Ingests a single telemetry frame from an airframe, validating frame integrity and associating it with the source airframe record.';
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
