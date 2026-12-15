import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DroneAirframe } from './DroneAirframe.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TelemetryFrame {
  export type PropertyKeys =
    | 'altitudeMeters'
    | 'batteryVoltageV'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'frameSequence'
    | 'governanceStatus'
    | 'headingDeg'
    | 'latitudeDeg'
    | 'longitudeDeg'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly telemetryFrames: DroneAirframe.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AltitudeMeters'
     */
    readonly altitudeMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatteryVoltageV'
     */
    readonly batteryVoltageV: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FrameSequence'
     */
    readonly frameSequence: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HeadingDeg'
     */
    readonly headingDeg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LatitudeDeg'
     */
    readonly latitudeDeg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LongitudeDeg'
     */
    readonly longitudeDeg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TelemetryFrame, TelemetryFrame.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TelemetryFrame.Props = keyof TelemetryFrame.Props,
  > = $Osdk.Instance<TelemetryFrame, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TelemetryFrame.Props = keyof TelemetryFrame.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TelemetryFrame extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TelemetryFrame';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TelemetryFrame.ObjectSet;
    props: TelemetryFrame.Props;
    linksType: TelemetryFrame.Links;
    strictProps: TelemetryFrame.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TelemetryFrame';
    description: 'A single MAVLink telemetry frame ingested from an airframe during flight, carrying position, attitude, and system state.';
    displayName: 'Telemetry Frame';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      telemetryFrames: $ObjectMetadata.Link<DroneAirframe, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AltitudeMeters'
       */
      altitudeMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatteryVoltageV'
       */
      batteryVoltageV: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrameSequence'
       */
      frameSequence: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HeadingDeg'
       */
      headingDeg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LatitudeDeg'
       */
      latitudeDeg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LongitudeDeg'
       */
      longitudeDeg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TelemetryFrame';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TelemetryFrame = {
  type: 'object',
  apiName: 'TelemetryFrame',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TelemetryFrame',
  },
} satisfies TelemetryFrame & { internalDoNotUseMetadata: { rid: string } } as TelemetryFrame;
