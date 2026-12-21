import type { components } from "./schema";

type Schemas = components["schemas"];

export type User = Schemas["User"];
export type Target = Schemas["Target"];
export type TargetVerification = Schemas["TargetVerification"];
export type ScanSummary = Schemas["ScanSummary"];
export type ScanDetail = Schemas["ScanDetail"];
export type Report = Schemas["Report"];
export type CategoryScore = Schemas["CategoryScore"];
export type ReportSummary = Schemas["ReportSummary"];
export type IncompleteCheck = Schemas["IncompleteCheck"];
export type ScanQuota = Schemas["ScanQuota"];
export type Finding = Schemas["Finding"];
export type CheckItem = Schemas["CheckItem"];
export type CheckUpdate = Schemas["CheckUpdate"];
export type ImportResult = Schemas["ImportResult"];
export type ErrorResponse = Schemas["ErrorResponse"];
