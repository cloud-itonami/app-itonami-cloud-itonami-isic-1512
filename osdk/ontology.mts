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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1512 under ADR-2608130100 and ADR-0093.",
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

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single cutting/stitching/assembly batch that turns raw leather or synthetic material into finished luggage goods.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    batchName: str(),
    materialType: str(),
    quantityPlanned: int(),
    quantityCompleted: int(),
    status: str(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCuttingStitchingLine = defineObject({
  apiName: "CuttingStitchingLine",
  displayName: "Cutting/Stitching Line",
  pluralDisplayName: "Cutting/Stitching Lines",
  description: "A physical production line (cutting, skiving, stitching, assembling, finishing stations) used in luggage goods manufacturing.",
  primaryKeyPropertyApiName: "lineId",
  titlePropertyApiName: "lineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineId: str(),
    lineName: str(),
    plantLocation: str(),
    capacityPerHour: int(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspectionRecord = defineObject({
  apiName: "QualityInspectionRecord",
  displayName: "Quality Inspection Record",
  pluralDisplayName: "Quality Inspection Records",
  description: "An inspection record capturing output-quality data for a production batch, including defect counts and pass/fail determination.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    inspectorName: str(),
    defectCount: int(),
    passRate: dbl(),
    hasSafetyConcern: bool(),
    inspectedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishedProductShipment = defineObject({
  apiName: "FinishedProductShipment",
  displayName: "Finished Product Shipment",
  pluralDisplayName: "Finished Product Shipments",
  description: "An outbound shipment record coordinating the dispatch of finished luggage goods from the manufacturing plant.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destinationAddress: str(),
    totalUnits: int(),
    shippingWeightKg: dbl(),
    isDispatched: bool(),
    dispatchedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A scheduled maintenance event for a cutting/stitching-line equipment, tracked by the Luggage Governor.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    maintenanceType: str(),
    scheduledDate: ts(),
    estimatedDurationHours: dbl(),
    isCompleted: bool(),
    completedAt: ts(),
    lineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialSourceRecord = defineObject({
  apiName: "MaterialSourceRecord",
  displayName: "Material Source Record",
  pluralDisplayName: "Material Source Records",
  description: "A record tracking the provenance and sourcing transparency of raw leather or synthetic material used in production.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    supplierName: str(),
    originCountry: str(),
    certificationLevel: str(),
    fairLaborVerified: bool(),
    sourcedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProducedOnLine = defineLink({
  apiName: "batchProducedOnLine",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "producedBatches",
      displayName: "producedBatches",
      pluralDisplayName: "producedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCuttingStitchingLine,
    metadata: {
      apiName: "productionLine",
      displayName: "productionLine",
      pluralDisplayName: "productionLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchInspectedBy = defineLink({
  apiName: "batchInspectedBy",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspectionRecord,
    metadata: {
      apiName: "inspectedBatch",
      displayName: "inspectedBatch",
      pluralDisplayName: "inspectedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchShippedAs = defineLink({
  apiName: "batchShippedAs",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedProductShipment,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkLineMaintainedBy = defineLink({
  apiName: "lineMaintainedBy",
  one: {
    object: objCuttingStitchingLine,
    metadata: {
      apiName: "maintenanceSchedules",
      displayName: "maintenanceSchedules",
      pluralDisplayName: "maintenanceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "maintainedLine",
      displayName: "maintainedLine",
      pluralDisplayName: "maintainedLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lineId",
});

export const linkBatchSourcedFrom = defineLink({
  apiName: "batchSourcedFrom",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "sourceRecords",
      displayName: "sourceRecords",
      pluralDisplayName: "sourceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialSourceRecord,
    metadata: {
      apiName: "usedInBatch",
      displayName: "usedInBatch",
      pluralDisplayName: "usedInBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const actionCreateProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "create-production-batch",
  displayName: "Create Production Batch",
  description: "Drafts a new production batch for cutting/stitching/assembly, specifying material type, planned quantity, and target line. Requires Luggage Governor approval before execution.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    batchName: reqStr(),
    materialType: reqStr(),
    quantityPlanned: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleLineMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-line-maintenance",
  displayName: "Schedule Line Maintenance",
  description: "Creates a maintenance schedule entry for a cutting/stitching line, specifying maintenance type, scheduled date, and estimated duration. Gated by the Luggage Governor.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    maintenanceType: reqStr(),
    scheduledDate: reqTs(),
    estimatedDurationHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityInspection = defineCreateObjectAction({
  objectType: objQualityInspectionRecord,
  apiName: "record-quality-inspection",
  displayName: "Record Quality Inspection",
  description: "Logs output-quality data for a production batch including defect counts, pass rate, and any safety/quality-concern flags.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    inspectorName: reqStr(),
    defectCount: reqInt(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchFinishedShipment = defineCreateObjectAction({
  objectType: objFinishedProductShipment,
  apiName: "dispatch-finished-shipment",
  displayName: "Dispatch Finished Shipment",
  description: "Coordinates the outbound shipment of finished luggage goods, setting destination, weight, and dispatch status. Requires Luggage Governor gate approval.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destinationAddress: reqStr(),
    totalUnits: reqInt(),
    shippingWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMaterialSource = defineCreateObjectAction({
  objectType: objMaterialSourceRecord,
  apiName: "register-material-source",
  displayName: "Register Material Source",
  description: "Records the provenance and sourcing transparency of a raw material batch, including supplier, origin country, and fair labor verification status.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    supplierName: reqStr(),
    originCountry: reqStr(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMaintenanceEvent = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "complete-maintenance-event",
  displayName: "Complete Maintenance Event",
  description: "Marks a scheduled maintenance event as completed, recording the actual completion timestamp and updating the line's operational status.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    maintenanceType: reqStr(),
    scheduledDate: reqTs(),
    estimatedDurationHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
