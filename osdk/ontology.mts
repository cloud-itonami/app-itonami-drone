import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-drone under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDroneAirframe = defineObject({
  apiName: "DroneAirframe",
  displayName: "Drone Airframe",
  pluralDisplayName: "Drone Airframes",
  description: "A registered physical drone unit in the fleet, identified by serial and airframe class.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serialNumber: str(),
    airframeClass: str(),
    maxPayloadKg: dbl(),
    batteryCycleCount: int(),
    isAirworthy: bool(),
    lastInspectionAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlightMission = defineObject({
  apiName: "FlightMission",
  displayName: "Flight Mission",
  pluralDisplayName: "Flight Missions",
  description: "A planned or executed flight mission assigned to one or more airframes, containing waypoints and operational constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionCode: str(),
    plannedStartAt: ts(),
    plannedEndAt: ts(),
    waypointCount: int(),
    totalDistanceKm: dbl(),
    missionStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryFrame = defineObject({
  apiName: "TelemetryFrame",
  displayName: "Telemetry Frame",
  pluralDisplayName: "Telemetry Frames",
  description: "A single MAVLink telemetry frame ingested from an airframe during flight, carrying position, attitude, and system state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameSequence: int(),
    latitudeDeg: dbl(),
    longitudeDeg: dbl(),
    altitudeMeters: dbl(),
    headingDeg: dbl(),
    batteryVoltageV: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeofenceZone = defineObject({
  apiName: "GeofenceZone",
  displayName: "Geofence Zone",
  pluralDisplayName: "Geofence Zones",
  description: "A polygonal or circular no-fly zone that constrains mission planning and triggers automatic abort if breached.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneName: str(),
    zoneType: str(),
    centerLatDeg: dbl(),
    centerLonDeg: dbl(),
    radiusMeters: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorStation = defineObject({
  apiName: "OperatorStation",
  displayName: "Operator Station",
  pluralDisplayName: "Operator Stations",
  description: "A ground control station or operator profile responsible for monitoring and commanding one or more airframes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    stationName: str(),
    certificationLevel: str(),
    activeHours: int(),
    isOnDuty: bool(),
    lastHeartbeatAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlightSession = defineObject({
  apiName: "FlightSession",
  displayName: "Flight Session",
  pluralDisplayName: "Flight Sessions",
  description: "A runtime session binding an airframe to a mission, aggregating telemetry frames and recording session outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionCode: str(),
    launchedAt: ts(),
    landedAt: ts(),
    telemetryFrameCount: int(),
    geofenceBreachCount: int(),
    outcome: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToAirframe = defineLink({
  apiName: "assignedToAirframe",
  one: {
    object: objFlightMission,
    metadata: {
      apiName: "assignedMissions",
      displayName: "assignedMissions",
      pluralDisplayName: "assignedMissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDroneAirframe,
    metadata: {
      apiName: "assignedMissionRecords",
      displayName: "assignedMissionRecords",
      pluralDisplayName: "assignedMissionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTelemetryFromAirframe = defineLink({
  apiName: "telemetryFromAirframe",
  one: {
    object: objTelemetryFrame,
    metadata: {
      apiName: "telemetryFrames",
      displayName: "telemetryFrames",
      pluralDisplayName: "telemetryFrames",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDroneAirframe,
    metadata: {
      apiName: "sourceAirframe",
      displayName: "sourceAirframe",
      pluralDisplayName: "sourceAirframe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstrainedByGeofence = defineLink({
  apiName: "constrainedByGeofence",
  one: {
    object: objFlightMission,
    metadata: {
      apiName: "constrainingGeofences",
      displayName: "constrainingGeofences",
      pluralDisplayName: "constrainingGeofences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeofenceZone,
    metadata: {
      apiName: "constrainedMissionRecords",
      displayName: "constrainedMissionRecords",
      pluralDisplayName: "constrainedMissionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatedByStation = defineLink({
  apiName: "operatedByStation",
  one: {
    object: objFlightSession,
    metadata: {
      apiName: "operatedSessions",
      displayName: "operatedSessions",
      pluralDisplayName: "operatedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorStation,
    metadata: {
      apiName: "operatingStation",
      displayName: "operatingStation",
      pluralDisplayName: "operatingStation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionForMission = defineLink({
  apiName: "sessionForMission",
  one: {
    object: objFlightSession,
    metadata: {
      apiName: "flightSessions",
      displayName: "flightSessions",
      pluralDisplayName: "flightSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightMission,
    metadata: {
      apiName: "parentMission",
      displayName: "parentMission",
      pluralDisplayName: "parentMission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAirframe = defineCreateObjectAction({
  objectType: objDroneAirframe,
  apiName: "register-airframe",
  displayName: "Register Airframe",
  description: "Registers a new drone airframe into the fleet with serial number, airframe class, and initial airworthiness status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serialNumber: reqStr(),
    airframeClass: reqStr(),
    maxPayloadKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchFlightMission = defineCreateObjectAction({
  objectType: objFlightMission,
  apiName: "launch-flight-mission",
  displayName: "Launch Flight Mission",
  description: "Transitions a planned mission to active status, assigning an airframe and initiating a flight session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionCode: reqStr(),
    plannedStartAt: reqTs(),
    plannedEndAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestTelemetryFrame = defineCreateObjectAction({
  objectType: objTelemetryFrame,
  apiName: "ingest-telemetry-frame",
  displayName: "Ingest Telemetry Frame",
  description: "Records a single MAVLink telemetry frame from an airframe, validating sequence continuity and geofence containment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameSequence: reqInt(),
    latitudeDeg: reqDbl(),
    longitudeDeg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGeofenceZone = defineCreateObjectAction({
  objectType: objGeofenceZone,
  apiName: "activate-geofence-zone",
  displayName: "Activate Geofence Zone",
  description: "Activates a geofence zone, enforcing it against all currently active missions and airframes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneName: reqStr(),
    zoneType: reqStr(),
    centerLatDeg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseFlightSession = defineCreateObjectAction({
  objectType: objFlightSession,
  apiName: "close-flight-session",
  displayName: "Close Flight Session",
  description: "Marks a flight session as landed, computes outcome, and aggregates telemetry and breach counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionCode: reqStr(),
    launchedAt: reqTs(),
    landedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyOperatorStation = defineCreateObjectAction({
  objectType: objOperatorStation,
  apiName: "certify-operator-station",
  displayName: "Certify Operator Station",
  description: "Updates an operator station's certification level and resets the on-duty flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    stationName: reqStr(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
