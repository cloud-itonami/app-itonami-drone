import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DroneAirframe } from './DroneAirframe.js';
import type { GeofenceZone } from './GeofenceZone.js';
import type { FlightSession } from './FlightSession.js';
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

export namespace FlightMission {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'missionCode'
    | 'missionStatus'
    | 'plannedEndAt'
    | 'plannedStartAt'
    | 'totalDistanceKm'
    | 'updatedAt'
    | 'validationDigest'
    | 'waypointCount';

  export interface Links {
    readonly assignedMissions: DroneAirframe.ObjectSet;
    readonly constrainingGeofences: GeofenceZone.ObjectSet;
    readonly parentMission: $SingleLinkAccessor<FlightSession>;
  }

  export interface Props {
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MissionCode'
     */
    readonly missionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MissionStatus'
     */
    readonly missionStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedEndAt'
     */
    readonly plannedEndAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedStartAt'
     */
    readonly plannedStartAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalDistanceKm'
     */
    readonly totalDistanceKm: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WaypointCount'
     */
    readonly waypointCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FlightMission, FlightMission.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlightMission.Props = keyof FlightMission.Props,
  > = $Osdk.Instance<FlightMission, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlightMission.Props = keyof FlightMission.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlightMission extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlightMission';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlightMission.ObjectSet;
    props: FlightMission.Props;
    linksType: FlightMission.Links;
    strictProps: FlightMission.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FlightMission';
    description: 'A planned or executed flight mission assigned to one or more airframes, containing waypoints and operational constraints.';
    displayName: 'Flight Mission';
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
      assignedMissions: $ObjectMetadata.Link<DroneAirframe, true>;
      constrainingGeofences: $ObjectMetadata.Link<GeofenceZone, true>;
      parentMission: $ObjectMetadata.Link<FlightSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MissionCode'
       */
      missionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MissionStatus'
       */
      missionStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedEndAt'
       */
      plannedEndAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedStartAt'
       */
      plannedStartAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalDistanceKm'
       */
      totalDistanceKm: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WaypointCount'
       */
      waypointCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.FlightMission';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlightMission = {
  type: 'object',
  apiName: 'FlightMission',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlightMission',
  },
} satisfies FlightMission & { internalDoNotUseMetadata: { rid: string } } as FlightMission;
