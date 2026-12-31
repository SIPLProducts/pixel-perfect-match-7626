import { a as numberType, c as stringType, i as literalType, l as unionType, o as objectType, r as enumType } from "../_libs/zod.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/service-request-schema-CiT-WDEU.js
var serviceStatuses = [
	"draft",
	"pending",
	"approved",
	"rejected",
	"completed",
	"cancelled"
];
var optionalDate = unionType([literalType(""), stringType().date()]);
var serviceRequestSchema = objectType({
	requestId: stringType().uuid(),
	expectedUpdatedAt: stringType().datetime({ offset: true }),
	title: stringType().trim().min(3, "Enter a title with at least 3 characters").max(160),
	status: enumType(serviceStatuses),
	remarks: stringType().trim().max(2e3),
	serviceProvider: stringType().trim().max(160),
	technician: stringType().trim().max(160),
	partsUsed: stringType().trim().max(2e3),
	cost: numberType().finite().min(0).max(999999999999),
	startDate: optionalDate,
	completionDate: optionalDate,
	nextMaintenanceDate: optionalDate
}).refine((v) => !v.startDate || !v.completionDate || v.completionDate >= v.startDate, {
	message: "Completion date cannot be before the start date",
	path: ["completionDate"]
});
function serviceRequestValues(input) {
	return {
		title: input.title,
		status: input.status,
		remarks: input.remarks || null,
		service_provider: input.serviceProvider || null,
		technician: input.technician || null,
		parts_used: input.partsUsed || null,
		cost: input.cost,
		start_date: input.startDate || null,
		completion_date: input.completionDate || null,
		next_maintenance_date: input.nextMaintenanceDate || null
	};
}
//#endregion
export { serviceRequestValues as n, serviceStatuses as r, serviceRequestSchema as t };
