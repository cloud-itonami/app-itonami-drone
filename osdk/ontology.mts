import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDroneAirframe = defineObject({
  apiName: "DroneAirframe",
  displayName: "Drone Airframe",
  pluralDisplayName: "Drone Airframes",
  description: "A registered physical drone unit in the fleet, tracked from registration through maintenance cycles to decommission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    airframeModel: str(),
    serialNumber: str(),
    registrationStatus: str(),
    maxFlightAltitudeMeters: dbl(),
    batteryCapacityMah: int(),
    lastMaintenanceTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlightMission = defineObject({
  apiName: "FlightMission",
  displayName: "Flight Mission",
  pluralDisplayName: "Flight Missions",
  description: "A planned autonomous flight mission with waypoints, payload specifications, and execution mode governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionName: str(),
    missionType: str(),
    plannedWaypointCount: int(),
    totalDistanceMeters: dbl(),
    missionStartTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlightSession = defineObject({
  apiName: "FlightSession",
  displayName: "Flight Session",
  pluralDisplayName: "Flight Sessions",
  description: "An active or completed flight session linking a mission to a specific airframe, capturing real-time operational state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionStatus: str(),
    currentAltitudeMeters: dbl(),
    currentSpeedMetersPerSecond: dbl(),
    batteryRemainingPercent: dbl(),
    sessionStartTimestamp: ts(),
    sessionEndTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeofenceZone = defineObject({
  apiName: "GeofenceZone",
  displayName: "Geofence Zone",
  pluralDisplayName: "Geofence Zones",
  description: "A defined geographic boundary that restricts or permits drone flight operations within a specified airspace volume.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneName: str(),
    zoneType: str(),
    centerLatitude: dbl(),
    centerLongitude: dbl(),
    radiusMeters: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorStation = defineObject({
  apiName: "OperatorStation",
  displayName: "Operator Station",
  pluralDisplayName: "Operator Stations",
  description: "A certified ground control station from which drone operations are monitored and commanded.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationName: str(),
    certificationLevel: str(),
    locationLatitude: dbl(),
    locationLongitude: dbl(),
    isCertified: bool(),
    certificationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryFrame = defineObject({
  apiName: "TelemetryFrame",
  displayName: "Telemetry Frame",
  pluralDisplayName: "Telemetry Frames",
  description: "A single ingested telemetry data frame from a drone airframe, containing sensor readings and flight state snapshots.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameSequenceNumber: int(),
    ingestionTimestamp: ts(),
    altitudeMeters: dbl(),
    headingDegrees: dbl(),
    velocityMetersPerSecond: dbl(),
    isFrameValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedAirframe = defineLink({
  apiName: "assignedAirframe",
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
      apiName: "assignedMission",
      displayName: "assignedMission",
      pluralDisplayName: "assignedMission",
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
      apiName: "managedSessions",
      displayName: "managedSessions",
      pluralDisplayName: "managedSessions",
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

export const linkMonitoredByGeofence = defineLink({
  apiName: "monitoredByGeofence",
  one: {
    object: objFlightSession,
    metadata: {
      apiName: "monitoredSessions",
      displayName: "monitoredSessions",
      pluralDisplayName: "monitoredSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeofenceZone,
    metadata: {
      apiName: "monitoringZone",
      displayName: "monitoringZone",
      pluralDisplayName: "monitoringZone",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "droneOperationsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "droneOperationsGovernedRecords",
      displayName: "droneOperationsGovernedRecords",
      pluralDisplayName: "droneOperationsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDroneAirframe,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "droneOperationsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "droneOperationsDomainItems",
      displayName: "droneOperationsDomainItems",
      pluralDisplayName: "droneOperationsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDroneAirframe,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAirframe = defineCreateObjectAction({
  objectType: objDroneAirframe,
  apiName: "register-airframe",
  displayName: "Register Airframe",
  description: "Registers a new drone airframe into the fleet registry, assigning a serial number and setting initial registration status to ACTIVE.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    airframeModel: reqStr(),
    serialNumber: reqStr(),
    registrationStatus: reqStr(),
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
  description: "Initiates a flight mission by validating the execution mode digest and assigning an available airframe, transitioning the mission to active state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionName: reqStr(),
    missionType: reqStr(),
    plannedWaypointCount: reqInt(),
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
  description: "Ingests a single telemetry frame from an airframe, validating frame integrity and associating it with the source airframe record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameSequenceNumber: reqInt(),
    ingestionTimestamp: reqTs(),
    altitudeMeters: reqDbl(),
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
  description: "Activates a geofence zone, enforcing flight restrictions within the defined airspace volume for all sessions in the monitored area.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneName: reqStr(),
    zoneType: reqStr(),
    centerLatitude: reqDbl(),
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
  description: "Certifies an operator station at the specified certification level, updating the isCertified flag and recording the certification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stationName: reqStr(),
    certificationLevel: reqStr(),
    locationLatitude: reqDbl(),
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
  description: "Closes an active flight session, recording the end timestamp, final battery state, and transitioning the session status to COMPLETED.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionStatus: reqStr(),
    currentAltitudeMeters: reqDbl(),
    currentSpeedMetersPerSecond: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
