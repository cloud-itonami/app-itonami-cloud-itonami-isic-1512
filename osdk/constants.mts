export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1512" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-151-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.luggagemanufacturingisic1512" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1512" as const;
export const ONTOLOGY_DISPLAY_NAME = "Luggage Goods Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 1512 — the downstream manufacture of luggage, handbags, saddlery and harness goods, covering production batches, cutting/stitching/assembly lines, quality inspection, and finis" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/luggage-manufacturing-isic-1512-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "CuttingStitchingLine": "lineId",
  "QualityInspectionRecord": "inspectionId",
  "FinishedProductShipment": "shipmentId",
  "MaintenanceSchedule": "scheduleId",
  "MaterialSourceRecord": "sourceId"
} as const;
export const ACTION_BINDINGS = {
  "create-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-line-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "record-quality-inspection": {
    "objectType": "QualityInspectionRecord",
    "primaryKey": "inspectionId"
  },
  "dispatch-finished-shipment": {
    "objectType": "FinishedProductShipment",
    "primaryKey": "shipmentId"
  },
  "register-material-source": {
    "objectType": "MaterialSourceRecord",
    "primaryKey": "sourceId"
  },
  "complete-maintenance-event": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
