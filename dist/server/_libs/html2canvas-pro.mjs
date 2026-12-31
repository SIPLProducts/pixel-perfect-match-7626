import { r as __exportAll } from "../_runtime.mjs";
//#region ../persist/node_modules/html2canvas-pro/dist/html2canvas-pro.esm.js
var html2canvas_pro_esm_exports = /* @__PURE__ */ __exportAll({
	Html2CanvasConfig: () => Html2CanvasConfig,
	PerformanceMonitor: () => PerformanceMonitor,
	Validator: () => Validator,
	createDefaultValidator: () => createDefaultValidator,
	createStrictValidator: () => createStrictValidator,
	default: () => html2canvas,
	html2canvas: () => html2canvas
});
/*!
* html2canvas-pro 2.7.0 <https://yorickshan.github.io/html2canvas-pro/>
* Copyright (c) 2024-present yorickshan and html2canvas-pro contributors
* Released under MIT License
*/
/**
* Html2Canvas Configuration
*
* Manages configuration state for html2canvas rendering.
* Eliminates the need for global static variables.
*/
var Html2CanvasConfig = class Html2CanvasConfig {
	window;
	cspNonce;
	cache;
	constructor(options = {}) {
		const resolvedWindow = options.window || (typeof window !== "undefined" ? window : void 0);
		if (!resolvedWindow) throw new Error("Window object is required but not available");
		this.window = resolvedWindow;
		this.cspNonce = options.cspNonce;
		this.cache = options.cache;
	}
	/**
	* Create configuration from an element
	* Extracts window from element's owner document
	*/
	static fromElement(element, options = {}) {
		const ownerDocument = element?.ownerDocument;
		if (!ownerDocument) throw new Error("Element is not attached to a document");
		const defaultView = ownerDocument.defaultView;
		if (!defaultView) throw new Error("Document is not attached to a window");
		return new Html2CanvasConfig({
			window: defaultView,
			...options
		});
	}
	/**
	* Clone configuration with override options
	*/
	clone(options = {}) {
		return new Html2CanvasConfig({
			window: options.window || this.window,
			cspNonce: options.cspNonce ?? this.cspNonce,
			cache: options.cache ?? this.cache
		});
	}
};
/**
* Input Validator
*
* Check capture inputs and proxy URLs. Applications are responsible for
* trusted DOM content and server-side image destination checks.
*/
var MAX_DIMENSION = 32767;
var MAX_CANVAS_PIXELS = 268435456;
/** Guard the actual backing store, including default DPR and measured bounds. */
var canvasSizeError = (width, height, scale) => {
	const w = Math.floor(width * scale);
	const h = Math.floor(height * scale);
	if (!Number.isFinite(w) || !Number.isFinite(h) || w > MAX_DIMENSION || h > MAX_DIMENSION || w * h > MAX_CANVAS_PIXELS) return `Canvas size ${w}x${h} exceeds the limit of ${MAX_DIMENSION}px per side or ${MAX_CANVAS_PIXELS} pixels. Reduce scale or capture smaller regions.`;
};
/**
* Input Validator
*
* Validates and sanitizes user inputs for security and correctness.
*/
var Validator = class {
	config;
	constructor(config = {}) {
		this.config = {
			maxImageTimeout: 3e5,
			allowDataUrls: true,
			...config
		};
	}
	/**
	* Validate a URL
	*
	* @param url - URL to validate
	* @param context - Context for validation (e.g., 'proxy', 'image')
	* @returns Validation result
	*/
	validateUrl(url, context = "general") {
		if (!url || typeof url !== "string") return {
			valid: false,
			error: "URL must be a non-empty string"
		};
		try {
			const parsedUrl = new URL(url);
			if (context !== "proxy") {
				if (parsedUrl.protocol === "data:") {
					if (!this.config.allowDataUrls) return {
						valid: false,
						error: "Data URLs are not allowed"
					};
					return {
						valid: true,
						sanitized: url
					};
				}
				if (parsedUrl.protocol === "blob:") return {
					valid: true,
					sanitized: url
				};
			}
			if (!["http:", "https:"].includes(parsedUrl.protocol)) return {
				valid: false,
				error: `Protocol ${parsedUrl.protocol} is not allowed. Only http and https are permitted.`
			};
			if (context === "proxy") {
				const hostname = parsedUrl.hostname.toLowerCase().replace(/\.$/, "");
				const allowed = this.config.allowedProxyDomains;
				if (allowed?.length && !allowed.some((domain) => {
					const normalizedDomain = domain.toLowerCase().replace(/\.$/, "");
					return hostname === normalizedDomain || hostname.endsWith("." + normalizedDomain);
				})) return {
					valid: false,
					error: `Proxy domain ${parsedUrl.hostname} is not in the allowed list`
				};
				if (!this.config.allowLocalhostProxy) {
					if (hostname === "localhost" || hostname.endsWith(".localhost") || hostname === "127.0.0.1") return {
						valid: false,
						error: "Localhost is not allowed for proxy URLs"
					};
					if (this.isPrivateIP(hostname)) return {
						valid: false,
						error: "Private IP addresses are not allowed for proxy URLs"
					};
				}
			}
			return {
				valid: true,
				sanitized: url
			};
		} catch (e) {
			return {
				valid: false,
				error: `Invalid URL format: ${e instanceof Error ? e.message : "Unknown error"}`
			};
		}
	}
	/**
	* Check if a hostname is a private IP address
	*/
	isPrivateIP(hostname) {
		if (hostname.includes(":")) return this.isPrivateIPv6(hostname);
		if (!/^\d+\.\d+\.\d+\.\d+$/.test(hostname)) return false;
		return [
			/^0\./,
			/^10\./,
			/^100\.(6[4-9]|[7-9][0-9]|1[0-1][0-9]|12[0-7])\./,
			/^127\./,
			/^169\.254\./,
			/^172\.(1[6-9]|2[0-9]|3[0-1])\./,
			/^192\.0\.0\./,
			/^192\.0\.2\./,
			/^192\.168\./,
			/^198\.(1[8-9])\./,
			/^198\.51\.100\./,
			/^203\.0\.113\./,
			/^2(2[4-9]|3[0-9])\./,
			/^2(4[0-9]|5[0-5])\./
		].some((pattern) => pattern.test(hostname));
	}
	/**
	* Check if an IPv6 address is private or special
	* Handles compressed IPv6 addresses (e.g., ::1, fc00::1)
	*/
	isPrivateIPv6(hostname) {
		const addr = hostname.toLowerCase().trim().replace(/^\[|\]$/g, "");
		const addrWithoutZone = addr.split("%")[0] ?? addr;
		if (/^(0:){7}1$/.test(addrWithoutZone) || addrWithoutZone === "::1") return true;
		if (/^(0:){7}0$/.test(addrWithoutZone) || addrWithoutZone === "::") return true;
		const expandedAddr = this.expandIPv6(addrWithoutZone);
		if (!expandedAddr) return this.isPrivateIPv6Prefix(addrWithoutZone);
		const mapped = /^(?:0000:){5}ffff:([0-9a-f]{4}):([0-9a-f]{4})$/.exec(expandedAddr);
		if (mapped) {
			const high = parseInt(mapped[1], 16);
			const low = parseInt(mapped[2], 16);
			return this.isPrivateIP(`${high >> 8}.${high & 255}.${low >> 8}.${low & 255}`);
		}
		const firstByte = parseInt(expandedAddr.substring(0, 2), 16);
		if (firstByte >= 252 && firstByte <= 253) return true;
		if (firstByte === 254) {
			const secondByte = parseInt(expandedAddr.substring(2, 4), 16);
			if (secondByte >= 128 && secondByte <= 191) return true;
		}
		if (firstByte === 255) return true;
		return false;
	}
	/**
	* Expand compressed IPv6 address to full form
	* e.g., "::1" -> "0000:0000:0000:0000:0000:0000:0000:0001"
	*/
	expandIPv6(addr) {
		try {
			if (addr.includes("::")) {
				const parts = addr.split("::");
				if (parts.length > 2) return null;
				const leftParts = parts[0] ? parts[0].split(":") : [];
				const rightParts = parts[1] ? parts[1].split(":") : [];
				const missingParts = 8 - leftParts.length - rightParts.length;
				if (missingParts < 0) return null;
				const middleParts = Array(missingParts).fill("0000");
				return [
					...leftParts,
					...middleParts,
					...rightParts
				].map((p) => p.padStart(4, "0")).join(":");
			} else {
				const parts = addr.split(":");
				if (parts.length !== 8) return null;
				return parts.map((p) => p.padStart(4, "0")).join(":");
			}
		} catch {
			return null;
		}
	}
	/**
	* Fallback prefix matching for IPv6 when expansion fails
	*/
	isPrivateIPv6Prefix(addr) {
		if (/^fc[0-9a-f]{0,2}:?/i.test(addr) || /^fd[0-9a-f]{0,2}:?/i.test(addr)) return true;
		if (/^fe[89ab][0-9a-f]:?/i.test(addr)) return true;
		if (/^ff[0-9a-f]{0,2}:?/i.test(addr)) return true;
		return false;
	}
	/**
	* Validate CSP nonce
	*
	* @param nonce - CSP nonce to validate
	* @returns Validation result
	*/
	validateCspNonce(nonce) {
		if (!nonce || typeof nonce !== "string") return {
			valid: false,
			error: "CSP nonce must be a non-empty string"
		};
		if (nonce.length < 16) return {
			valid: false,
			error: "CSP nonce is too short (minimum 16 characters recommended)"
		};
		if (!/^[A-Za-z0-9+/=_-]+$/.test(nonce)) return {
			valid: false,
			error: "CSP nonce contains invalid characters"
		};
		return {
			valid: true,
			sanitized: nonce
		};
	}
	/**
	* Validate the backgroundColor option
	*
	* @param backgroundColor - CSS color string or null (transparent)
	* @returns Validation result
	*/
	validateBackgroundColor(backgroundColor) {
		if (backgroundColor === null) return {
			valid: true,
			sanitized: null
		};
		if (typeof backgroundColor !== "string" || backgroundColor.length === 0) return {
			valid: false,
			error: "backgroundColor must be a CSS color string or null"
		};
		if (/[^a-zA-Z0-9%(),.#\s/-]/.test(backgroundColor)) return {
			valid: false,
			error: `backgroundColor contains characters that cannot appear in a CSS color: ${backgroundColor}`
		};
		return {
			valid: true,
			sanitized: backgroundColor
		};
	}
	/**
	* Validate image timeout
	*
	* @param timeout - Timeout in milliseconds
	* @returns Validation result
	*/
	validateImageTimeout(timeout) {
		if (!Number.isFinite(timeout)) return {
			valid: false,
			error: "Image timeout must be a number"
		};
		if (timeout < 0) return {
			valid: false,
			error: "Image timeout cannot be negative"
		};
		if (this.config.maxImageTimeout && timeout > this.config.maxImageTimeout) return {
			valid: false,
			error: `Image timeout ${timeout}ms exceeds maximum allowed ${this.config.maxImageTimeout}ms`
		};
		return {
			valid: true,
			sanitized: timeout
		};
	}
	/**
	* Validate window dimensions
	*
	* @param width - Window width
	* @param height - Window height
	* @returns Validation result
	*/
	validateDimensions(width, height) {
		if (typeof width !== "number" || typeof height !== "number") return {
			valid: false,
			error: "Dimensions must be numbers"
		};
		if (isNaN(width) || isNaN(height)) return {
			valid: false,
			error: "Dimensions cannot be NaN"
		};
		if (width <= 0 || height <= 0) return {
			valid: false,
			error: "Dimensions must be positive"
		};
		if (width > MAX_DIMENSION || height > MAX_DIMENSION) return {
			valid: false,
			error: `Dimensions exceed maximum allowed (${MAX_DIMENSION}px)`
		};
		return {
			valid: true,
			sanitized: {
				width,
				height
			}
		};
	}
	/**
	* Validate scale factor
	*
	* @param scale - Scale factor
	* @returns Validation result
	*/
	validateScale(scale) {
		if (typeof scale !== "number" || isNaN(scale)) return {
			valid: false,
			error: "Scale must be a number"
		};
		if (scale <= 0) return {
			valid: false,
			error: "Scale must be positive"
		};
		if (scale > 10) return {
			valid: false,
			error: "Scale factor too large (maximum 10x)"
		};
		return {
			valid: true,
			sanitized: scale
		};
	}
	/**
	* Validate HTML element
	*
	* @param element - Element to validate
	* @returns Validation result
	*/
	validateElement(element) {
		if (!element) return {
			valid: false,
			error: "Element is required"
		};
		if (typeof element !== "object") return {
			valid: false,
			error: "Element must be an object"
		};
		const el = element;
		if (typeof HTMLElement !== "undefined" && element instanceof HTMLElement) {
			if (!element.ownerDocument) return {
				valid: false,
				error: "Element must be attached to a document"
			};
			return { valid: true };
		}
		if (!el.ownerDocument) return {
			valid: false,
			error: "Element must be attached to a document (ownerDocument required)"
		};
		if (!el.ownerDocument.defaultView) return {
			valid: false,
			error: "Document must be attached to a window (ownerDocument.defaultView required)"
		};
		return { valid: true };
	}
	/**
	* Validate entire options object
	*
	* @param options - Options to validate
	* @returns Validation result with all errors
	*/
	validateOptions(options) {
		const errors = [];
		const proxyUrl = options.proxy;
		if (proxyUrl !== void 0 && proxyUrl !== null && typeof proxyUrl === "string" && proxyUrl.length > 0) {
			const proxyResult = this.validateUrl(proxyUrl, "proxy");
			if (!proxyResult.valid) errors.push(`Proxy: ${proxyResult.error}`);
		}
		if (options.imageTimeout !== void 0) {
			const timeoutResult = this.validateImageTimeout(options.imageTimeout);
			if (!timeoutResult.valid) errors.push(`Image timeout: ${timeoutResult.error}`);
		}
		if (options.width !== void 0 || options.height !== void 0) {
			const width = options.width ?? 800;
			const height = options.height ?? 600;
			const dimensionsResult = this.validateDimensions(width, height);
			if (!dimensionsResult.valid) errors.push(`Dimensions: ${dimensionsResult.error}`);
		}
		for (const key of ["windowWidth", "windowHeight"]) {
			const value = options[key];
			if (value !== void 0 && (typeof value !== "number" || !Number.isFinite(value) || value <= 0)) errors.push(`${key} must be a positive finite number`);
		}
		for (const key of [
			"x",
			"y",
			"scrollX",
			"scrollY"
		]) if (options[key] !== void 0 && !Number.isFinite(options[key])) errors.push(`${key} must be a finite number`);
		const cacheSize = options.maxCacheSize;
		if (cacheSize !== void 0 && (typeof cacheSize !== "number" || !Number.isInteger(cacheSize) || cacheSize < 1)) errors.push("maxCacheSize must be a positive integer");
		if (options.scale !== void 0) {
			const scaleResult = this.validateScale(options.scale);
			if (!scaleResult.valid) errors.push(`Scale: ${scaleResult.error}`);
		}
		if (typeof options.width === "number" && typeof options.height === "number" && typeof options.scale === "number") {
			const sizeError = canvasSizeError(options.width, options.height, options.scale);
			if (sizeError) errors.push(sizeError);
		}
		if (options.cspNonce !== void 0) {
			const nonceResult = this.validateCspNonce(options.cspNonce);
			if (!nonceResult.valid) errors.push(`CSP nonce: ${nonceResult.error}`);
		}
		if (options.backgroundColor !== void 0) {
			const colorResult = this.validateBackgroundColor(options.backgroundColor);
			if (!colorResult.valid) errors.push(`backgroundColor: ${colorResult.error}`);
		}
		if (this.config.customValidator) {
			const customResult = this.config.customValidator(options, "options");
			if (!customResult.valid) errors.push(`Custom validation: ${customResult.error}`);
		}
		if (errors.length > 0) return {
			valid: false,
			error: errors.join("; ")
		};
		return { valid: true };
	}
};
/**
* Create a default validator instance
*/
function createDefaultValidator(config = {}) {
	return new Validator({
		allowDataUrls: true,
		maxImageTimeout: 3e5,
		...config
	});
}
/**
* Create a strict validator with security-focused settings
*/
function createStrictValidator(allowedProxyDomains) {
	return new Validator({
		allowedProxyDomains,
		allowDataUrls: false,
		maxImageTimeout: 6e4
	});
}
/**
* Performance Monitor
*
* Tracks performance metrics throughout the rendering pipeline.
* Provides insights into where time is spent during rendering.
*
* Usage:
* ```typescript
* // Standalone (logs disabled) or with the render pipeline's context.
* const monitor = new PerformanceMonitor(null);
*
* monitor.start('clone');
* await cloneDocument();
* monitor.end('clone');
*
* const summary = monitor.getSummary();
* ```
*/
var PerformanceMonitor = class {
	logger;
	activeMetrics = /* @__PURE__ */ new Map();
	completedMetrics = [];
	enabled;
	getTime;
	constructor(logger, enabled = true) {
		this.logger = logger;
		this.enabled = enabled;
		this.getTime = typeof performance !== "undefined" && typeof performance.now === "function" ? () => performance.now() : () => Date.now();
	}
	/**
	* Start measuring a performance metric
	*
	* @param name - Unique name for this metric
	* @param metadata - Optional metadata to attach
	*/
	start(name, metadata) {
		if (!this.enabled) return;
		if (this.activeMetrics.has(name)) this.logger?.warn(`Performance metric '${name}' already started. Overwriting.`);
		this.activeMetrics.set(name, {
			name,
			startTime: this.getTime(),
			metadata
		});
	}
	/**
	* End measuring a performance metric
	*
	* @param name - Name of the metric to end
	* @returns The completed metric, or undefined if not found
	*/
	end(name) {
		if (!this.enabled) return;
		const metric = this.activeMetrics.get(name);
		if (!metric) {
			this.logger?.warn(`Performance metric '${name}' not found. Was start() called?`);
			return;
		}
		metric.endTime = this.getTime();
		metric.duration = metric.endTime - metric.startTime;
		this.completedMetrics.push(metric);
		this.activeMetrics.delete(name);
		this.logger?.debug(`⏱️  ${name}: ${metric.duration.toFixed(2)}ms`, metric.metadata);
		return metric;
	}
	/**
	* Measure a synchronous function
	*
	* @param name - Name for this measurement
	* @param fn - Function to measure
	* @param metadata - Optional metadata
	* @returns The function's return value
	*/
	measure(name, fn, metadata) {
		this.start(name, metadata);
		try {
			return fn();
		} finally {
			this.end(name);
		}
	}
	/**
	* Measure an asynchronous function
	*
	* @param name - Name for this measurement
	* @param fn - Async function to measure
	* @param metadata - Optional metadata
	* @returns Promise resolving to the function's return value
	*/
	async measureAsync(name, fn, metadata) {
		this.start(name, metadata);
		try {
			return await fn();
		} finally {
			this.end(name);
		}
	}
	/**
	* Get all completed metrics
	*
	* @returns Array of completed performance metrics
	*/
	getMetrics() {
		return [...this.completedMetrics];
	}
	/**
	* Get a specific metric by name
	*
	* @param name - Metric name
	* @returns The metric, or undefined if not found
	*/
	getMetric(name) {
		return this.completedMetrics.find((m) => m.name === name);
	}
	/**
	* Get performance summary
	*
	* @returns Aggregated performance data
	*/
	getSummary() {
		const totals = this.completedMetrics.filter(({ name }) => name === "total");
		const phases = this.completedMetrics.filter(({ name }) => name !== "total");
		const totalDuration = (totals.length ? totals : phases).reduce((sum, metric) => sum + (metric.duration ?? 0), 0);
		const breakdown = phases.map((metric) => ({
			name: metric.name,
			duration: metric.duration || 0,
			percentage: totalDuration > 0 ? ((metric.duration || 0) / totalDuration * 100).toFixed(1) + "%" : "0%"
		}));
		return {
			totalDuration,
			metrics: this.getMetrics(),
			breakdown
		};
	}
	/**
	* Log performance summary to console
	*/
	logSummary() {
		if (!this.enabled || this.completedMetrics.length === 0 || !this.logger) return;
		const logger = this.logger;
		const summary = this.getSummary();
		logger.info(`\n📊 Performance Summary (Total: ${summary.totalDuration.toFixed(2)}ms):`);
		summary.breakdown.sort((a, b) => b.duration - a.duration).forEach((item) => {
			logger.info(`  ${item.name.padEnd(20)} ${item.duration.toFixed(2).padStart(8)}ms  ${item.percentage.padStart(6)}`);
		});
	}
	/**
	* Clear all metrics
	*/
	clear() {
		this.activeMetrics.clear();
		this.completedMetrics.splice(0);
	}
	/**
	* Check if monitoring is enabled
	*/
	isEnabled() {
		return this.enabled;
	}
	/**
	* Get active (uncompleted) metrics
	* Useful for debugging leaked measurements
	*/
	getActiveMetrics() {
		return Array.from(this.activeMetrics.keys());
	}
};
var Bounds = class Bounds {
	left;
	top;
	width;
	height;
	constructor(left, top, width, height) {
		this.left = left;
		this.top = top;
		this.width = width;
		this.height = height;
	}
	add(x, y, w, h) {
		return new Bounds(this.left + x, this.top + y, this.width + w, this.height + h);
	}
	static fromClientRect(context, clientRect) {
		return new Bounds(clientRect.left + context.windowBounds.left, clientRect.top + context.windowBounds.top, clientRect.width, clientRect.height);
	}
	static fromDOMRectList(context, domRectList) {
		let fallback;
		for (let i = 0; i < domRectList.length; i++) {
			const rect = domRectList[i];
			if (!rect) continue;
			if (rect.width !== 0) return Bounds.fromClientRect(context, rect);
			if (!fallback || fallback.height === 0 && rect.height !== 0) fallback = rect;
		}
		return fallback ? Bounds.fromClientRect(context, fallback) : Bounds.EMPTY;
	}
	static EMPTY = new Bounds(0, 0, 0, 0);
};
var parseBounds = (context, node) => {
	return Bounds.fromClientRect(context, node.getBoundingClientRect());
};
var parseDocumentSize = (document) => {
	const body = document.body;
	const documentElement = document.documentElement;
	if (!body || !documentElement) throw new Error(`Unable to get document size`);
	return new Bounds(0, 0, Math.max(Math.max(body.scrollWidth, documentElement.scrollWidth), Math.max(body.offsetWidth, documentElement.offsetWidth), Math.max(body.clientWidth, documentElement.clientWidth)), Math.max(Math.max(body.scrollHeight, documentElement.scrollHeight), Math.max(body.offsetHeight, documentElement.offsetHeight), Math.max(body.clientHeight, documentElement.clientHeight)));
};
/**
* Indexed access where the shape/arity is guaranteed by construction (the CSS
* grammar or a preceding length check). Throws on the impossible case instead
* of silently propagating `undefined`.
*/
var at = (items, index) => {
	const value = items[index];
	if (value === void 0) throw new Error(`Missing element at index ${index}`);
	return value;
};
var REPLACEMENT_CHARACTER = 65533;
var isDigit = (codePoint) => codePoint >= 48 && codePoint <= 57;
var isSurrogateCodePoint = (codePoint) => codePoint >= 55296 && codePoint <= 57343;
var isHex = (codePoint) => isDigit(codePoint) || codePoint >= 65 && codePoint <= 70 || codePoint >= 97 && codePoint <= 102;
var isLowerCaseLetter = (codePoint) => codePoint >= 97 && codePoint <= 122;
var isUpperCaseLetter = (codePoint) => codePoint >= 65 && codePoint <= 90;
var isLetter = (codePoint) => isLowerCaseLetter(codePoint) || isUpperCaseLetter(codePoint);
var isNonASCIICodePoint = (codePoint) => codePoint >= 128;
var isWhiteSpace = (codePoint) => codePoint === 10 || codePoint === 9 || codePoint === 32;
var isNameStartCodePoint = (codePoint) => isLetter(codePoint) || isNonASCIICodePoint(codePoint) || codePoint === 95;
var isNameCodePoint = (codePoint) => isNameStartCodePoint(codePoint) || isDigit(codePoint) || codePoint === 45;
var isNonPrintableCodePoint = (codePoint) => {
	return codePoint >= 0 && codePoint <= 8 || codePoint === 11 || codePoint >= 14 && codePoint <= 31 || codePoint === 127;
};
var isValidEscape = (c1, c2) => {
	if (c1 !== 92) return false;
	return c2 !== 10;
};
var isIdentifierStart = (c1, c2, c3) => {
	if (c1 === 45) return isNameStartCodePoint(c2) || isValidEscape(c2, c3);
	else if (isNameStartCodePoint(c1)) return true;
	else if (c1 === 92 && isValidEscape(c1, c2)) return true;
	return false;
};
var isNumberStart = (c1, c2, c3) => {
	if (c1 === 43 || c1 === 45) {
		if (isDigit(c2)) return true;
		return c2 === 46 && isDigit(c3);
	}
	if (c1 === 46) return isDigit(c2);
	return isDigit(c1);
};
var stringToNumber = (codePoints) => {
	let c = 0;
	let sign = 1;
	if (codePoints[c] === 43 || codePoints[c] === 45) {
		if (codePoints[c] === 45) sign = -1;
		c++;
	}
	const integers = [];
	while (isDigit(codePoints[c] ?? NaN)) {
		integers.push(at(codePoints, c));
		c++;
	}
	const int = integers.length ? parseInt(String.fromCodePoint(...integers), 10) : 0;
	if (codePoints[c] === 46) c++;
	const fraction = [];
	while (isDigit(codePoints[c] ?? NaN)) {
		fraction.push(at(codePoints, c));
		c++;
	}
	const fracd = fraction.length;
	const frac = fracd ? parseInt(String.fromCodePoint(...fraction), 10) : 0;
	if (codePoints[c] === 69 || codePoints[c] === 101) c++;
	let expsign = 1;
	if (codePoints[c] === 43 || codePoints[c] === 45) {
		if (codePoints[c] === 45) expsign = -1;
		c++;
	}
	const exponent = [];
	while (isDigit(codePoints[c] ?? NaN)) {
		exponent.push(at(codePoints, c));
		c++;
	}
	const exp = exponent.length ? parseInt(String.fromCodePoint(...exponent), 10) : 0;
	return sign * (int + frac * Math.pow(10, -fracd)) * Math.pow(10, expsign * exp);
};
var LEFT_PARENTHESIS_TOKEN = { type: 2 };
var RIGHT_PARENTHESIS_TOKEN = { type: 3 };
var COMMA_TOKEN = { type: 4 };
var SUFFIX_MATCH_TOKEN = { type: 13 };
var PREFIX_MATCH_TOKEN = { type: 8 };
var COLUMN_TOKEN = { type: 21 };
var DASH_MATCH_TOKEN = { type: 9 };
var INCLUDE_MATCH_TOKEN = { type: 10 };
var LEFT_CURLY_BRACKET_TOKEN = { type: 11 };
var RIGHT_CURLY_BRACKET_TOKEN = { type: 12 };
var SUBSTRING_MATCH_TOKEN = { type: 14 };
var BAD_URL_TOKEN = { type: 23 };
var BAD_STRING_TOKEN = { type: 1 };
var CDO_TOKEN = { type: 25 };
var CDC_TOKEN = { type: 24 };
var COLON_TOKEN = { type: 26 };
var SEMICOLON_TOKEN = { type: 27 };
var LEFT_SQUARE_BRACKET_TOKEN = { type: 28 };
var RIGHT_SQUARE_BRACKET_TOKEN = { type: 29 };
var WHITESPACE_TOKEN = { type: 31 };
var EOF_TOKEN = { type: 32 };
var Tokenizer = class Tokenizer {
	static _pool = [];
	static MAX_POOL_SIZE = 40;
	static get() {
		return Tokenizer._pool.pop() || new Tokenizer();
	}
	static release(tokenizer) {
		if (Tokenizer._pool.length < Tokenizer.MAX_POOL_SIZE) {
			tokenizer._reset();
			Tokenizer._pool.push(tokenizer);
		}
	}
	_value = "";
	_cursor = 0;
	_reset() {
		this._value = "";
		this._cursor = 0;
	}
	write(chunk) {
		this._value = this._value.slice(this._cursor) + chunk;
		this._cursor = 0;
	}
	read() {
		const tokens = [];
		while (this._cursor < this._value.length) {
			if (this._value.startsWith("/*", this._cursor)) {
				const end = this._value.indexOf("*/", this._cursor + 2);
				this._cursor = end < 0 ? this._value.length : end + 2;
				continue;
			}
			const token = this.consumeToken();
			if (token === EOF_TOKEN) break;
			tokens.push(token);
		}
		return tokens;
	}
	consumeToken() {
		const codePoint = this.consumeCodePoint();
		switch (codePoint) {
			case 34: return this.consumeStringToken(34);
			case 35: {
				const c1 = this.peekCodePoint(0);
				const c2 = this.peekCodePoint(1);
				const c3 = this.peekCodePoint(2);
				if (isNameCodePoint(c1) || isValidEscape(c2, c3)) {
					const flags = isIdentifierStart(c1, c2, c3) ? 2 : 1;
					return {
						type: 5,
						value: this.consumeName(),
						flags
					};
				}
				break;
			}
			case 36:
				if (this.peekCodePoint(0) === 61) {
					this.consumeCodePoint();
					return SUFFIX_MATCH_TOKEN;
				}
				break;
			case 39: return this.consumeStringToken(39);
			case 40: return LEFT_PARENTHESIS_TOKEN;
			case 41: return RIGHT_PARENTHESIS_TOKEN;
			case 42:
				if (this.peekCodePoint(0) === 61) {
					this.consumeCodePoint();
					return SUBSTRING_MATCH_TOKEN;
				}
				break;
			case 43:
				if (isNumberStart(codePoint, this.peekCodePoint(0), this.peekCodePoint(1))) {
					this.reconsumeCodePoint(codePoint);
					return this.consumeNumericToken();
				}
				break;
			case 44: return COMMA_TOKEN;
			case 45: {
				const e1 = codePoint;
				const e2 = this.peekCodePoint(0);
				const e3 = this.peekCodePoint(1);
				if (isNumberStart(e1, e2, e3)) {
					this.reconsumeCodePoint(codePoint);
					return this.consumeNumericToken();
				}
				if (isIdentifierStart(e1, e2, e3)) {
					this.reconsumeCodePoint(codePoint);
					return this.consumeIdentLikeToken();
				}
				if (e2 === 45 && e3 === 62) {
					this.consumeCodePoint();
					this.consumeCodePoint();
					return CDC_TOKEN;
				}
				break;
			}
			case 46:
				if (isNumberStart(codePoint, this.peekCodePoint(0), this.peekCodePoint(1))) {
					this.reconsumeCodePoint(codePoint);
					return this.consumeNumericToken();
				}
				break;
			case 58: return COLON_TOKEN;
			case 59: return SEMICOLON_TOKEN;
			case 60:
				if (this.peekCodePoint(0) === 33 && this.peekCodePoint(1) === 45 && this.peekCodePoint(2) === 45) {
					this.consumeCodePoint();
					this.consumeCodePoint();
					this.consumeCodePoint();
					return CDO_TOKEN;
				}
				break;
			case 64:
				if (isIdentifierStart(this.peekCodePoint(0), this.peekCodePoint(1), this.peekCodePoint(2))) return {
					type: 7,
					value: this.consumeName()
				};
				break;
			case 91: return LEFT_SQUARE_BRACKET_TOKEN;
			case 92:
				if (isValidEscape(codePoint, this.peekCodePoint(0))) {
					this.reconsumeCodePoint(codePoint);
					return this.consumeIdentLikeToken();
				}
				break;
			case 93: return RIGHT_SQUARE_BRACKET_TOKEN;
			case 94:
				if (this.peekCodePoint(0) === 61) {
					this.consumeCodePoint();
					return PREFIX_MATCH_TOKEN;
				}
				break;
			case 123: return LEFT_CURLY_BRACKET_TOKEN;
			case 125: return RIGHT_CURLY_BRACKET_TOKEN;
			case 117:
			case 85: {
				const u1 = this.peekCodePoint(0);
				const u2 = this.peekCodePoint(1);
				if (u1 === 43 && (isHex(u2) || u2 === 63)) {
					this.consumeCodePoint();
					return this.consumeUnicodeRangeToken();
				}
				this.reconsumeCodePoint(codePoint);
				return this.consumeIdentLikeToken();
			}
			case 124:
				if (this.peekCodePoint(0) === 61) {
					this.consumeCodePoint();
					return DASH_MATCH_TOKEN;
				}
				if (this.peekCodePoint(0) === 124) {
					this.consumeCodePoint();
					return COLUMN_TOKEN;
				}
				break;
			case 126:
				if (this.peekCodePoint(0) === 61) {
					this.consumeCodePoint();
					return INCLUDE_MATCH_TOKEN;
				}
				break;
			case -1: return EOF_TOKEN;
		}
		if (isWhiteSpace(codePoint)) {
			this.consumeWhiteSpace();
			return WHITESPACE_TOKEN;
		}
		if (isDigit(codePoint)) {
			this.reconsumeCodePoint(codePoint);
			return this.consumeNumericToken();
		}
		if (isNameStartCodePoint(codePoint)) {
			this.reconsumeCodePoint(codePoint);
			return this.consumeIdentLikeToken();
		}
		return {
			type: 6,
			value: String.fromCodePoint(codePoint)
		};
	}
	consumeCodePoint() {
		const point = this._value.codePointAt(this._cursor);
		if (point === void 0) return -1;
		this._cursor += point > 65535 ? 2 : 1;
		return point;
	}
	reconsumeCodePoint(point) {
		if (point !== -1) this._cursor -= point > 65535 ? 2 : 1;
	}
	peekCodePoint(delta) {
		let index = this._cursor;
		for (let i = 0; i < delta; i++) index += (this._value.codePointAt(index) ?? -1) > 65535 ? 2 : 1;
		return this._value.codePointAt(index) ?? -1;
	}
	consumeUnicodeRangeToken() {
		const digits = [];
		let codePoint = this.consumeCodePoint();
		while (isHex(codePoint) && digits.length < 6) {
			digits.push(codePoint);
			codePoint = this.consumeCodePoint();
		}
		let questionMarks = false;
		while (codePoint === 63 && digits.length < 6) {
			digits.push(codePoint);
			codePoint = this.consumeCodePoint();
			questionMarks = true;
		}
		if (questionMarks) {
			this.reconsumeCodePoint(codePoint);
			return {
				type: 30,
				start: parseInt(String.fromCodePoint(...digits.map((digit) => digit === 63 ? 48 : digit)), 16),
				end: parseInt(String.fromCodePoint(...digits.map((digit) => digit === 63 ? 70 : digit)), 16)
			};
		}
		const start = parseInt(String.fromCodePoint(...digits), 16);
		if (codePoint === 45 && isHex(this.peekCodePoint(0))) {
			codePoint = this.consumeCodePoint();
			const endDigits = [];
			while (isHex(codePoint) && endDigits.length < 6) {
				endDigits.push(codePoint);
				codePoint = this.consumeCodePoint();
			}
			this.reconsumeCodePoint(codePoint);
			return {
				type: 30,
				start,
				end: parseInt(String.fromCodePoint(...endDigits), 16)
			};
		} else {
			this.reconsumeCodePoint(codePoint);
			return {
				type: 30,
				start,
				end: start
			};
		}
	}
	consumeIdentLikeToken() {
		const value = this.consumeName();
		if (value.toLowerCase() === "url" && this.peekCodePoint(0) === 40) {
			this.consumeCodePoint();
			return this.consumeUrlToken();
		} else if (this.peekCodePoint(0) === 40) {
			this.consumeCodePoint();
			return {
				type: 19,
				value
			};
		}
		return {
			type: 20,
			value
		};
	}
	consumeUrlToken() {
		this.consumeWhiteSpace();
		if (this.peekCodePoint(0) === -1) return {
			type: 22,
			value: ""
		};
		const next = this.peekCodePoint(0);
		if (next === 39 || next === 34) {
			const stringToken = this.consumeStringToken(this.consumeCodePoint());
			if (stringToken.type === 0) {
				this.consumeWhiteSpace();
				if (this.peekCodePoint(0) === -1 || this.peekCodePoint(0) === 41) {
					this.consumeCodePoint();
					return {
						type: 22,
						value: stringToken.value
					};
				}
			}
			this.consumeBadUrlRemnants();
			return BAD_URL_TOKEN;
		}
		let value = "";
		let start = this._cursor;
		while (true) {
			const end = this._cursor;
			const codePoint = this.consumeCodePoint();
			if (codePoint === -1 || codePoint === 41 || isWhiteSpace(codePoint)) {
				if (isWhiteSpace(codePoint)) {
					this.consumeWhiteSpace();
					if (this.peekCodePoint(0) !== -1 && this.peekCodePoint(0) !== 41) {
						this.consumeBadUrlRemnants();
						return BAD_URL_TOKEN;
					}
					this.consumeCodePoint();
				}
				return {
					type: 22,
					value: value + this._value.slice(start, end)
				};
			}
			if (codePoint === 34 || codePoint === 39 || codePoint === 40 || isNonPrintableCodePoint(codePoint) || codePoint === 92 && !isValidEscape(codePoint, this.peekCodePoint(0))) {
				this.consumeBadUrlRemnants();
				return BAD_URL_TOKEN;
			}
			if (codePoint === 92) {
				value += this._value.slice(start, end) + String.fromCodePoint(this.consumeEscapedCodePoint());
				start = this._cursor;
			}
		}
	}
	consumeWhiteSpace() {
		while (isWhiteSpace(this.peekCodePoint(0))) this.consumeCodePoint();
	}
	consumeBadUrlRemnants() {
		while (true) {
			const codePoint = this.consumeCodePoint();
			if (codePoint === 41 || codePoint === -1) return;
			if (isValidEscape(codePoint, this.peekCodePoint(0))) this.consumeEscapedCodePoint();
		}
	}
	consumeStringToken(endingCodePoint) {
		let value = "";
		let start = this._cursor;
		while (true) {
			const end = this._cursor;
			const point = this.consumeCodePoint();
			if (point === -1 || point === endingCodePoint) return {
				type: 0,
				value: value + this._value.slice(start, end)
			};
			if (point === 10) {
				this.reconsumeCodePoint(point);
				return BAD_STRING_TOKEN;
			}
			if (point === 92 && this.peekCodePoint(0) !== -1) {
				value += this._value.slice(start, end);
				if (this.peekCodePoint(0) === 10) this.consumeCodePoint();
				else value += String.fromCodePoint(this.consumeEscapedCodePoint());
				start = this._cursor;
			}
		}
	}
	consumeNumber() {
		const repr = [];
		let type = 4;
		let c1 = this.peekCodePoint(0);
		if (c1 === 43 || c1 === 45) repr.push(this.consumeCodePoint());
		while (isDigit(this.peekCodePoint(0))) repr.push(this.consumeCodePoint());
		c1 = this.peekCodePoint(0);
		let c2 = this.peekCodePoint(1);
		if (c1 === 46 && isDigit(c2)) {
			repr.push(this.consumeCodePoint(), this.consumeCodePoint());
			type = 8;
			while (isDigit(this.peekCodePoint(0))) repr.push(this.consumeCodePoint());
		}
		c1 = this.peekCodePoint(0);
		c2 = this.peekCodePoint(1);
		const c3 = this.peekCodePoint(2);
		if ((c1 === 69 || c1 === 101) && ((c2 === 43 || c2 === 45) && isDigit(c3) || isDigit(c2))) {
			repr.push(this.consumeCodePoint(), this.consumeCodePoint());
			type = 8;
			while (isDigit(this.peekCodePoint(0))) repr.push(this.consumeCodePoint());
		}
		return [stringToNumber(repr), type];
	}
	consumeNumericToken() {
		const [number, flags] = this.consumeNumber();
		const c1 = this.peekCodePoint(0);
		if (isIdentifierStart(c1, this.peekCodePoint(1), this.peekCodePoint(2))) return {
			type: 15,
			number,
			flags,
			unit: this.consumeName()
		};
		if (c1 === 37) {
			this.consumeCodePoint();
			return {
				type: 16,
				number,
				flags
			};
		}
		return {
			type: 17,
			number,
			flags
		};
	}
	consumeEscapedCodePoint() {
		const codePoint = this.consumeCodePoint();
		if (isHex(codePoint)) {
			let hex = String.fromCodePoint(codePoint);
			while (isHex(this.peekCodePoint(0)) && hex.length < 6) hex += String.fromCodePoint(this.consumeCodePoint());
			if (isWhiteSpace(this.peekCodePoint(0))) this.consumeCodePoint();
			const hexCodePoint = parseInt(hex, 16);
			if (hexCodePoint === 0 || isSurrogateCodePoint(hexCodePoint) || hexCodePoint > 1114111) return REPLACEMENT_CHARACTER;
			return hexCodePoint;
		}
		if (codePoint === -1) return REPLACEMENT_CHARACTER;
		return codePoint;
	}
	consumeName() {
		let result = "";
		let start = this._cursor;
		while (true) {
			const end = this._cursor;
			const codePoint = this.consumeCodePoint();
			if (isNameCodePoint(codePoint)) continue;
			if (isValidEscape(codePoint, this.peekCodePoint(0))) {
				result += this._value.slice(start, end) + String.fromCodePoint(this.consumeEscapedCodePoint());
				start = this._cursor;
			} else {
				this.reconsumeCodePoint(codePoint);
				return result + this._value.slice(start, end);
			}
		}
	}
};
var Parser = class Parser {
	tokens;
	cursor = 0;
	constructor(tokens) {
		this.tokens = tokens;
	}
	static create(value) {
		const tokenizer = Tokenizer.get();
		try {
			tokenizer.write(value);
			return new Parser(tokenizer.read());
		} finally {
			Tokenizer.release(tokenizer);
		}
	}
	static parseValue(value) {
		return Parser.create(value).parseComponentValue();
	}
	static parseValues(value) {
		return Parser.create(value).parseComponentValues();
	}
	parseComponentValue() {
		let token = this.consumeToken();
		while (token.type === 31) token = this.consumeToken();
		if (token.type === 32) throw new SyntaxError(`Error parsing CSS component value, unexpected EOF`);
		const value = this.consumeComponentValue(token);
		do
			token = this.consumeToken();
		while (token.type === 31);
		if (token.type === 32) return value;
		throw new SyntaxError(`Error parsing CSS component value, multiple values found when expecting only one`);
	}
	parseComponentValues() {
		const values = [];
		while (true) {
			const value = this.consumeComponentValue();
			if (value.type === 32) return values;
			values.push(value);
		}
	}
	consumeComponentValue(token = this.consumeToken()) {
		switch (token.type) {
			case 11:
			case 28:
			case 2: return this.consumeSimpleBlock(token.type);
			case 19: return this.consumeFunction(token);
		}
		return token;
	}
	consumeSimpleBlock(type) {
		const block = {
			type,
			values: []
		};
		let token = this.consumeToken();
		while (true) {
			if (token.type === 32 || isEndingTokenFor(token, type)) return block;
			block.values.push(this.consumeComponentValue(token));
			token = this.consumeToken();
		}
	}
	consumeFunction(functionToken) {
		const cssFunction = {
			name: functionToken.value,
			values: [],
			type: 18
		};
		while (true) {
			const token = this.consumeToken();
			if (token.type === 32 || token.type === 3) return cssFunction;
			cssFunction.values.push(this.consumeComponentValue(token));
		}
	}
	consumeToken() {
		return this.tokens[this.cursor++] ?? EOF_TOKEN;
	}
};
var isDimensionToken = (token) => token.type === 15;
var isNumberToken = (token) => token.type === 17;
var isIdentToken = (token) => token.type === 20;
var isStringToken = (token) => token.type === 0;
var isIdentWithValue = (token, value) => isIdentToken(token) && token.value === value;
var nonWhiteSpace = (token) => token.type !== 31;
var nonFunctionArgSeparator = (token) => token.type !== 31 && token.type !== 4;
var parseFunctionArgs = (tokens) => {
	const args = [];
	let arg = [];
	tokens.forEach((token) => {
		if (token.type === 4) {
			if (arg.length) {
				args.push(arg);
				arg = [];
			}
			return;
		}
		if (token.type !== 31) arg.push(token);
	});
	if (arg.length) args.push(arg);
	return args;
};
var isEndingTokenFor = (token, type) => {
	if (type === 11 && token.type === 12) return true;
	if (type === 28 && token.type === 29) return true;
	return type === 2 && token.type === 3;
};
/**
* Safe arithmetic expression evaluator — replaces `new Function()`.
*
* Supports only: numbers, +, -, *, /, parentheses.
* Does NOT execute arbitrary code. Returns NaN on any illegal token.
*/
var ARITH_TOKEN_RE = /(\d+(?:\.\d+)?|[+\-*/()])/g;
var safeEvalArithmetic = (expr) => {
	const tokens = expr.match(ARITH_TOKEN_RE);
	if (!tokens) return NaN;
	const output = [];
	const ops = [];
	const precedence = {
		"+": 1,
		"-": 1,
		"*": 2,
		"/": 2
	};
	for (const tok of tokens) if (/^\d+(?:\.\d+)?$/.test(tok)) output.push(parseFloat(tok));
	else if (tok === "(") ops.push(tok);
	else if (tok === ")") {
		while (ops.length && ops[ops.length - 1] !== "(") output.push(ops.pop());
		if (!ops.length) return NaN;
		ops.pop();
	} else {
		while (ops.length && (precedence[at(ops, ops.length - 1)] ?? 0) >= (precedence[tok] ?? 0)) output.push(ops.pop());
		ops.push(tok);
	}
	while (ops.length) {
		const op = ops.pop();
		if (op === "(") return NaN;
		output.push(op);
	}
	const stack = [];
	for (const item of output) if (typeof item === "number") stack.push(item);
	else {
		const b = stack.pop();
		const a = stack.pop();
		if (a === void 0 || b === void 0) return NaN;
		switch (item) {
			case "+":
				stack.push(a + b);
				break;
			case "-":
				stack.push(a - b);
				break;
			case "*":
				stack.push(a * b);
				break;
			case "/":
				stack.push(b === 0 ? NaN : a / b);
				break;
			default: return NaN;
		}
	}
	return stack.length === 1 ? stack[0] ?? NaN : NaN;
};
/**
* Color mathematics utilities
* Extracted to break circular dependency between srgb.ts and color-utilities.ts
*/
/**
* Clamp a value between min and max
*/
var clamp = (value, min, max) => {
	return Math.min(Math.max(value, min), max);
};
/**
* Multiply two 3x3 matrices
*/
var multiplyMatrices = (A, B) => {
	return [
		A[0] * B[0] + A[1] * B[1] + A[2] * B[2],
		A[3] * B[0] + A[4] * B[1] + A[5] * B[2],
		A[6] * B[0] + A[7] * B[1] + A[8] * B[2]
	];
};
/**
* SRGB related functions
*/
/**
* Convert XYZ to linear-light sRGB
*
* @param xyz
*/
var xyz2rgbLinear = (xyz) => {
	return multiplyMatrices([
		3.2409699419045226,
		-1.537383177570094,
		-.4986107602930034,
		-.9692436362808796,
		1.8759675015077202,
		.04155505740717559,
		.05563007969699366,
		-.20397695888897652,
		1.0569715142428786
	], xyz);
};
/**
* Convert XYZ to linear-light sRGB
*
* @param xyz
*/
var rgbLinear2xyz = (xyz) => {
	return multiplyMatrices([
		.41239079926595934,
		.357584339383878,
		.1804807884018343,
		.21263900587151027,
		.715168678767756,
		.07219231536073371,
		.01933081871559182,
		.11919477979462598,
		.9505321522496607
	], xyz);
};
/**
* Convert sRGB to RGB
*
* @param rgb
*/
var srgbLinear2rgb = (rgb) => {
	const [r, g, b] = rgb;
	const transfer = (c) => {
		const sign = c < 0 ? -1 : 1, abs = Math.abs(c);
		return abs > .0031308 ? sign * (1.055 * abs ** (1 / 2.4) - .055) : 12.92 * c;
	};
	return [
		transfer(r),
		transfer(g),
		transfer(b)
	];
};
/**
* Convert RGB to sRGB
*
* @param rgb
*/
var rgb2rgbLinear = (rgb) => {
	const [r, g, b] = rgb;
	const transfer = (c) => {
		const sign = c < 0 ? -1 : 1, abs = Math.abs(c);
		return abs <= .04045 ? c / 12.92 : sign * ((abs + .055) / 1.055) ** 2.4;
	};
	return [
		transfer(r),
		transfer(g),
		transfer(b)
	];
};
/**
* XYZ to SRGB
*
* @param args
*/
var srgbFromXYZ = (args) => {
	const [r, g, b] = srgbLinear2rgb(xyz2rgbLinear([
		args[0],
		args[1],
		args[2]
	]));
	return [
		r,
		g,
		b,
		args[3]
	];
};
/**
* XYZ to SRGB-Linear
* @param args
*/
var srgbLinearFromXYZ = (args) => {
	const [r, g, b] = xyz2rgbLinear([
		args[0],
		args[1],
		args[2]
	]);
	return [
		clamp(Math.round(r * 255), 0, 255),
		clamp(Math.round(g * 255), 0, 255),
		clamp(Math.round(b * 255), 0, 255),
		args[3]
	];
};
var isLength = (token) => token.type === 17 || token.type === 15;
var isLengthPercentage = (token) => token.type === 16 || isLength(token) || isCalcWithPercentage(token);
/**
* Check if a token is a CalcWithPercentage deferred token.
* Accepts CSSValue (structural duck-type check) for use in type guards.
*/
var isCalcWithPercentage = (token) => token.type === 17 && token._calcPercentage !== void 0;
/**
* Check if a token is a calc() function
*/
var isCalcFunction = (token) => token.type === 18 && token.name === "calc";
/**
* Parse a calc() token and produce a LengthPercentage.
*
* Uses two-point evaluation to extract the percentage coefficient and pixel
* offset from a calc() expression so it can be resolved later at render time
* when the container size is known.
*
*   evaluate(0)   → pixelOffset
*   evaluate(100) → percentage + pixelOffset   →  percentage = evaluate(100) - pixelOffset
*
* If the expression has no percentage component, returns a plain NUMBER_TOKEN
* for backwards compatibility.
*/
var parseCalcForLengthPercentage = (calcToken) => {
	const withZero = evaluateCalcToLengthPercentage(calcToken, 0);
	if (!withZero) return null;
	const withHundred = evaluateCalcToLengthPercentage(calcToken, 100);
	if (!withHundred) return null;
	const pixelOffset = withZero.number;
	const percentage = withHundred.number - pixelOffset;
	if (percentage === 0) return withZero;
	return {
		type: 17,
		number: pixelOffset,
		flags: 4,
		_calcPercentage: percentage,
		_calcPixelOffset: pixelOffset
	};
};
/**
* Convenience helper for parsing an optional calc() or length-percentage value.
* Used by property descriptors that accept both calc() and regular length-percentage tokens.
* Returns null if the value is neither a calc() function nor a length-percentage token.
*/
var parseOptionalCalcOrLength = (value) => {
	if (isCalcFunction(value)) return parseCalcForLengthPercentage(value);
	return isLengthPercentage(value) ? value : null;
};
/**
* Evaluate a calc() expression and convert to LengthPercentage token
* Supports basic arithmetic: +, -, *, /
* Note: Percentages in calc() are converted based on a context value
*/
var evaluateCalcToLengthPercentage = (calcToken, contextValue = 0) => {
	const buildExpression = (values) => {
		let expression = "";
		for (const value of values) {
			if (value.type === 31) continue;
			if (value.type === 18) if (value.name === "calc") {
				const nested = buildExpression(value.values);
				if (nested === null) return null;
				expression += `(${nested})`;
			} else return null;
			else if (value.type === 17) expression += value.number.toString();
			else if (value.type === 15) if (value.unit === "px") expression += value.number.toString();
			else if (value.unit === "rem" || value.unit === "em") expression += (value.number * 16).toString();
			else expression += value.number.toString();
			else if (value.type === 16) expression += (value.number / 100 * contextValue).toString();
			else if (value.type === 6) {
				const op = value.value;
				if (op === "+" || op === "-" || op === "*" || op === "/") expression += ` ${op} `;
				else if (op === "(") expression += "(";
				else if (op === ")") expression += ")";
			}
		}
		return expression;
	};
	try {
		const expression = buildExpression(calcToken.values);
		if (expression === null || expression.trim() === "") return null;
		const result = safeEvalArithmetic(expression);
		if (typeof result === "number" && !isNaN(result)) return {
			type: 17,
			number: result,
			flags: 4
		};
	} catch (e) {
		return null;
	}
	return null;
};
var parseLengthPercentageTuple = (tokens) => tokens.length > 1 ? [at(tokens, 0), at(tokens, 1)] : [at(tokens, 0)];
var ZERO_LENGTH = {
	type: 17,
	number: 0,
	flags: 4
};
var FIFTY_PERCENT = {
	type: 16,
	number: 50,
	flags: 4
};
var HUNDRED_PERCENT = {
	type: 16,
	number: 100,
	flags: 4
};
var parsePosition = (tokens) => {
	let x;
	let y;
	for (const token of tokens) {
		if (x && y) break;
		if (isIdentToken(token)) switch (token.value) {
			case "left":
				x = ZERO_LENGTH;
				break;
			case "right":
				x = HUNDRED_PERCENT;
				break;
			case "top":
				y = ZERO_LENGTH;
				break;
			case "bottom":
				y = HUNDRED_PERCENT;
				break;
			case "center": if (!x) x = FIFTY_PERCENT;
			else y = FIFTY_PERCENT;
		}
		else {
			const length = parseOptionalCalcOrLength(token);
			if (!length) continue;
			if (!x) x = length;
			else y = length;
		}
	}
	return [x ?? FIFTY_PERCENT, y ?? FIFTY_PERCENT];
};
var getAbsoluteValueForTuple = (tuple, width, height) => {
	const [x, y] = tuple;
	return [getAbsoluteValue(x, width), getAbsoluteValue(typeof y !== "undefined" ? y : x, height)];
};
var getAbsoluteValue = (token, parent) => {
	if (isCalcWithPercentage(token)) return token._calcPercentage / 100 * parent + token._calcPixelOffset;
	if (token.type === 16) return token.number / 100 * parent;
	if (isDimensionToken(token)) switch (token.unit) {
		case "rem":
		case "em": return 16 * token.number;
		case "px": return token.number;
		default: return token.number;
	}
	return token.number;
};
var DEG = "deg";
var GRAD = "grad";
var RAD = "rad";
var TURN = "turn";
var angle = {
	name: "angle",
	parse: (_context, value) => {
		if (value.type === 15) switch (value.unit) {
			case DEG: return Math.PI * value.number / 180;
			case GRAD: return Math.PI / 200 * value.number;
			case RAD: return value.number;
			case TURN: return Math.PI * 2 * value.number;
		}
		throw new Error(`Unsupported angle type`);
	}
};
var isAngle = (value) => {
	if (value.type === 15) {
		if (value.unit === DEG || value.unit === GRAD || value.unit === RAD || value.unit === TURN) return true;
	}
	return false;
};
var parseNamedSide = (tokens) => {
	switch (tokens.filter(isIdentToken).map((ident) => ident.value).join(" ")) {
		case "to bottom right":
		case "to right bottom":
		case "left top":
		case "top left": return [ZERO_LENGTH, ZERO_LENGTH];
		case "to top":
		case "bottom": return deg(0);
		case "to bottom left":
		case "to left bottom":
		case "right top":
		case "top right": return [ZERO_LENGTH, HUNDRED_PERCENT];
		case "to right":
		case "left": return deg(90);
		case "to top left":
		case "to left top":
		case "right bottom":
		case "bottom right": return [HUNDRED_PERCENT, HUNDRED_PERCENT];
		case "to bottom":
		case "top": return deg(180);
		case "to top right":
		case "to right top":
		case "left bottom":
		case "bottom left": return [HUNDRED_PERCENT, ZERO_LENGTH];
		case "to left":
		case "right": return deg(270);
	}
	return 0;
};
var deg = (deg) => Math.PI * deg / 180;
var isTransparent = (color) => (255 & color) === 0;
var asString = (color) => {
	const alpha = 255 & color;
	const blue = 255 & color >> 8;
	const green = 255 & color >> 16;
	const red = 255 & color >> 24;
	return alpha < 255 ? `rgba(${red},${green},${blue},${alpha / 255})` : `rgb(${red},${green},${blue})`;
};
var pack = (r, g, b, a) => (clamp(r, 0, 255) << 24 | clamp(g, 0, 255) << 16 | clamp(b, 0, 255) << 8 | Math.round(clamp(a, 0, 1) * 255) << 0) >>> 0;
var getTokenColorValue = (token, i) => {
	if (token.type === 17) return token.number;
	if (token.type === 16) {
		const max = i === 3 ? 1 : 255;
		return i === 3 ? token.number / 100 * max : Math.round(token.number / 100 * max);
	}
	return 0;
};
var isRelativeTransform = (tokens) => {
	const first = tokens[0];
	return (first && first.type === 20 ? first.value : "unknown") === "from";
};
var packSrgb = (args) => {
	return pack(clamp(Math.round(args[0] * 255), 0, 255), clamp(Math.round(args[1] * 255), 0, 255), clamp(Math.round(args[2] * 255), 0, 255), clamp(args[3], 0, 1));
};
var packSrgbLinear = (args) => {
	const [r, g, b, a] = args;
	const rgb = srgbLinear2rgb([
		r,
		g,
		b
	]);
	return pack(clamp(Math.round(rgb[0] * 255), 0, 255), clamp(Math.round(rgb[1] * 255), 0, 255), clamp(Math.round(rgb[2] * 255), 0, 255), a);
};
var packXYZ = (args) => {
	const srgb_linear = xyz2rgbLinear([
		args[0],
		args[1],
		args[2]
	]);
	return packSrgbLinear([
		srgb_linear[0],
		srgb_linear[1],
		srgb_linear[2],
		args[3]
	]);
};
var packLab = (_context, args) => {
	if (isRelativeTransform(args.filter(nonFunctionArgSeparator))) throw new Error("Relative color not supported for lab()");
	const [extractedL, a, b, alpha] = extractLabComponents(args), rgb = srgbLinear2rgb(xyz2rgbLinear(lab2xyz([
		isPercentageLightness(args) ? extractedL * 100 : extractedL,
		a,
		b
	])));
	return pack(clamp(Math.round(rgb[0] * 255), 0, 255), clamp(Math.round(rgb[1] * 255), 0, 255), clamp(Math.round(rgb[2] * 255), 0, 255), alpha);
};
var isPercentageLightness = (args) => {
	const t0 = args.filter(nonFunctionArgSeparator)[0];
	return t0 !== void 0 && t0.type === 16;
};
var packOkLab = (_context, args) => {
	if (isRelativeTransform(args.filter(nonFunctionArgSeparator))) throw new Error("Relative color not supported for oklab()");
	const [l, a, b, alpha] = extractLabComponents(args), rgb = srgbLinear2rgb(xyz2rgbLinear(oklab2xyz([
		l,
		a,
		b
	])));
	return pack(clamp(Math.round(rgb[0] * 255), 0, 255), clamp(Math.round(rgb[1] * 255), 0, 255), clamp(Math.round(rgb[2] * 255), 0, 255), alpha);
};
var packOkLch = (_context, args) => {
	if (isRelativeTransform(args.filter(nonFunctionArgSeparator))) throw new Error("Relative color not supported for oklch()");
	const [l, c, h, alpha] = extractOkLchComponents(args), rgb = srgbLinear2rgb(xyz2rgbLinear(oklab2xyz(lch2lab([
		l,
		c,
		h
	]))));
	return pack(clamp(Math.round(rgb[0] * 255), 0, 255), clamp(Math.round(rgb[1] * 255), 0, 255), clamp(Math.round(rgb[2] * 255), 0, 255), alpha);
};
var packLch = (_context, args) => {
	if (isRelativeTransform(args.filter(nonFunctionArgSeparator))) throw new Error("Relative color not supported for lch()");
	const [l, c, h, a] = extractLchComponents(args), rgb = srgbLinear2rgb(xyz2rgbLinear(lab2xyz(lch2lab([
		l,
		c,
		h
	]))));
	return pack(clamp(Math.round(rgb[0] * 255), 0, 255), clamp(Math.round(rgb[1] * 255), 0, 255), clamp(Math.round(rgb[2] * 255), 0, 255), a);
};
var extractHslComponents = (context, args) => {
	const tokens = args.filter(nonFunctionArgSeparator), hue = tokens[0], saturation = tokens[1], lightness = tokens[2], slash = tokens[3], alpha = slash !== void 0 && slash.type === 6 && slash.value === "/" ? tokens[4] : tokens[3];
	return [
		hue && !isIdentWithValue(hue, "none") ? (hue.type === 17 ? deg(hue.number) : angle.parse(context, hue)) / (Math.PI * 2) : 0,
		saturation !== void 0 && isLengthPercentage(saturation) ? saturation.number / 100 : 0,
		lightness !== void 0 && isLengthPercentage(lightness) ? lightness.number / 100 : 0,
		alpha !== void 0 && isLengthPercentage(alpha) ? getAbsoluteValue(alpha, 1) : 1
	];
};
var packHSL = (context, args) => {
	if (isRelativeTransform(args)) throw new Error("Relative color not supported for hsl()");
	const [h, s, l, a] = extractHslComponents(context, args), rgb = hsl2rgb([
		h,
		s,
		l
	]);
	return pack(rgb[0] * 255, rgb[1] * 255, rgb[2] * 255, a);
};
var extractLchComponents = (args) => {
	const tokens = args.filter(nonFunctionArgSeparator), t0 = tokens[0], t1 = tokens[1], t2 = tokens[2], t4 = tokens[4];
	return [
		t0 !== void 0 && isLengthPercentage(t0) ? t0.number : 0,
		t1 !== void 0 && isLengthPercentage(t1) ? t1.number : 0,
		t2 !== void 0 && (isNumberToken(t2) || isDimensionToken(t2)) ? t2.number : 0,
		t4 !== void 0 && isLengthPercentage(t4) ? getAbsoluteValue(t4, 1) : 1
	];
};
var extractLabComponents = (args) => {
	const tokens = args.filter(nonFunctionArgSeparator), t0 = tokens[0], t1 = tokens[1], t2 = tokens[2], t4 = tokens[4];
	return [
		t0 !== void 0 ? t0.type === 16 ? t0.number / 100 : isNumberToken(t0) ? t0.number : 0 : 0,
		t1 !== void 0 ? t1.type === 16 ? t1.number / 100 : isNumberToken(t1) ? t1.number : 0 : 0,
		t2 !== void 0 && (isNumberToken(t2) || isDimensionToken(t2)) ? t2.number : 0,
		t4 !== void 0 && isLengthPercentage(t4) ? getAbsoluteValue(t4, 1) : 1
	];
};
var extractOkLchComponents = (args) => {
	const tokens = args.filter(nonFunctionArgSeparator), t0 = tokens[0], t1 = tokens[1], t2 = tokens[2], t4 = tokens[4];
	return [
		t0 !== void 0 ? t0.type === 16 ? t0.number / 100 : isNumberToken(t0) ? t0.number : 0 : 0,
		t1 !== void 0 ? t1.type === 16 ? t1.number / 100 : isNumberToken(t1) ? t1.number : 0 : 0,
		t2 !== void 0 && (isNumberToken(t2) || isDimensionToken(t2)) ? t2.number : 0,
		t4 !== void 0 && isLengthPercentage(t4) ? getAbsoluteValue(t4, 1) : 1
	];
};
/**
* Convert D65 to D50
*
* @param xyz
*/
var d65toD50 = (xyz) => {
	return multiplyMatrices([
		1.0479297925449969,
		.022946870601609652,
		-.05019226628920524,
		.02962780877005599,
		.9904344267538799,
		-.017073799063418826,
		-.009243040646204504,
		.015055191490298152,
		.7518742814281371
	], xyz);
};
/**
* Convert D50 to D65
*
* @param xyz
*/
var d50toD65 = (xyz) => {
	return multiplyMatrices([
		.955473421488075,
		-.02309845494876471,
		.06325924320057072,
		-.0283697093338637,
		1.0099953980813041,
		.021041441191917323,
		.012314014864481998,
		-.020507649298898964,
		1.330365926242124
	], xyz);
};
var hue2rgb = (t1, t2, hue) => {
	if (hue < 0) hue += 1;
	if (hue >= 1) hue -= 1;
	if (hue < 1 / 6) return (t2 - t1) * hue * 6 + t1;
	else if (hue < .5) return t2;
	else if (hue < 2 / 3) return (t2 - t1) * 6 * (2 / 3 - hue) + t1;
	else return t1;
};
var hsl2rgb = ([h, s, l]) => {
	if (s === 0) return [
		l,
		l,
		l
	];
	const t2 = l <= .5 ? l * (s + 1) : l + s - l * s, t1 = l * 2 - t2;
	return [
		hue2rgb(t1, t2, h + 1 / 3),
		hue2rgb(t1, t2, h),
		hue2rgb(t1, t2, h - 1 / 3)
	];
};
/**
* Convert lch to OKLab
*
* @param l
* @param c
* @param h
*/
var lch2lab = ([l, c, h]) => {
	if (c < 0) c = 0;
	if (isNaN(h)) h = 0;
	return [
		l,
		c * Math.cos(h * Math.PI / 180),
		c * Math.sin(h * Math.PI / 180)
	];
};
/**
* Convert OKLab to XYZ relative to D65
*
* @param lab
*/
var oklab2xyz = (lab) => {
	const LMSg = multiplyMatrices([
		1,
		.3963377773761749,
		.2158037573099136,
		1,
		-.1055613458156586,
		-.0638541728258133,
		1,
		-.0894841775298119,
		-1.2914855480194092
	], lab);
	return multiplyMatrices([
		1.2268798758459243,
		-.5578149944602171,
		.2813910456659647,
		-.0405757452148008,
		1.112286803280317,
		-.0717110580655164,
		-.0763729366746601,
		-.4214933324022432,
		1.5869240198367816
	], [
		LMSg[0] ** 3,
		LMSg[1] ** 3,
		LMSg[2] ** 3
	]);
};
/**
* Convert Lab to D50-adapted XYZ
*
* @param lab
*/
var lab2xyz = (lab) => {
	const fy = (lab[0] + 16) / 116, fx = lab[1] / 500 + fy, fz = fy - lab[2] / 200, k = 24389 / 27, e = 24 / 116, xyz = [
		(fx > e ? fx ** 3 : (116 * fx - 16) / k) * .3457 / .3585,
		lab[0] > 8 ? fy ** 3 : lab[0] / k,
		(fz > e ? fz ** 3 : (116 * fz - 16) / k) * .2958 / .3585
	];
	return d50toD65([
		xyz[0],
		xyz[1],
		xyz[2]
	]);
};
/**
* Convert RGB to XYZ
*
* @param _context
* @param args
*/
var rgbToXyz = (_context, args) => {
	const tokens = args.filter(nonFunctionArgSeparator);
	if (tokens.length === 3 || tokens.length === 4) {
		const r = getTokenColorValue(at(tokens, 0), 0), g = getTokenColorValue(at(tokens, 1), 1), b = getTokenColorValue(at(tokens, 2), 2), a = tokens.length === 4 ? getTokenColorValue(at(tokens, 3), 3) : 1, rgb_linear = rgb2rgbLinear([
			r / 255,
			g / 255,
			b / 255
		]), [x, y, z] = rgbLinear2xyz([
			rgb_linear[0],
			rgb_linear[1],
			rgb_linear[2]
		]);
		return [
			x,
			y,
			z,
			a
		];
	}
	return [
		0,
		0,
		0,
		1
	];
};
/**
* HSL to XYZ
*
* @param context
* @param args
*/
var hslToXyz = (context, args) => {
	const [h, s, l, a] = extractHslComponents(context, args), rgb_linear = rgb2rgbLinear(hsl2rgb([
		h,
		s,
		l
	])), [x, y, z] = rgbLinear2xyz([
		rgb_linear[0],
		rgb_linear[1],
		rgb_linear[2]
	]);
	return [
		x,
		y,
		z,
		a
	];
};
/**
* LAB to XYZ
*
* @param _context
* @param args
*/
var labToXyz = (_context, args) => {
	const [l, a, b, alpha] = extractLabComponents(args), [x, y, z] = lab2xyz([
		l,
		a,
		b
	]);
	return [
		x,
		y,
		z,
		alpha
	];
};
/**
* LCH to XYZ
*
* @param _context
* @param args
*/
var lchToXyz = (_context, args) => {
	const [l, c, h, alpha] = extractLchComponents(args), [x, y, z] = lab2xyz(lch2lab([
		l,
		c,
		h
	]));
	return [
		x,
		y,
		z,
		alpha
	];
};
/**
* OKLch to XYZ
*
* @param _context
* @param args
*/
var oklchToXyz = (_context, args) => {
	const [l, c, h, alpha] = extractOkLchComponents(args), [x, y, z] = oklab2xyz(lch2lab([
		l,
		c,
		h
	]));
	return [
		x,
		y,
		z,
		alpha
	];
};
/**
* OKLab to XYZ
*
* @param _context
* @param args
*/
var oklabToXyz = (_context, args) => {
	const [l, c, h, alpha] = extractLabComponents(args), [x, y, z] = oklab2xyz([
		l,
		c,
		h
	]);
	return [
		x,
		y,
		z,
		alpha
	];
};
/**
* XYZ-50 to XYZ
*
* @param args
*/
var xyz50ToXYZ = (args) => {
	return d50toD65([
		args[0],
		args[1],
		args[2]
	]);
};
/**
* Does nothing, required for SUPPORTED_COLOR_SPACES_FROM_XYZ in the _color() function
*
* @param args
*/
var xyzFromXYZ = (args) => {
	return args;
};
/**
* XYZ-65 to XYZ-50
*
* @param args
*/
var xyz50FromXYZ = (args) => {
	const [x, y, z] = d65toD50([
		args[0],
		args[2],
		args[3]
	]);
	return [
		x,
		y,
		z,
		args[3]
	];
};
/**
* Convert XYZ to SRGB and Pack
*
* @param args
*/
var convertXyz = (args) => {
	return packXYZ([
		args[0],
		args[1],
		args[2],
		args[3]
	]);
};
/**
* Convert XYZ-50 to SRGB and Pack
*
* @param args
*/
var convertXyz50 = (args) => {
	const xyz = xyz50ToXYZ([
		args[0],
		args[1],
		args[2]
	]);
	return packXYZ([
		xyz[0],
		xyz[1],
		xyz[2],
		args[3]
	]);
};
/**
* Display-P3 related functions
*/
/**
* Convert P3 Linear to xyz
*
* @param p3l
*/
var p3LinearToXyz = (p3l) => {
	return multiplyMatrices([
		.4865709486482162,
		.26566769316909306,
		.1982172852343625,
		.2289745640697488,
		.6917385218365064,
		.079286914093745,
		0,
		.04511338185890264,
		1.043944368900976
	], p3l);
};
/**
* Convert XYZ to P3 Linear
*
* @param xyz
*/
var xyzToP3Linear = (xyz) => {
	return multiplyMatrices([
		2.493496911941425,
		-.9313836179191239,
		-.40271078445071684,
		-.8294889695615747,
		1.7626640603183463,
		.023624685841943577,
		.03584583024378447,
		-.07617238926804182,
		.9568845240076872
	], xyz);
};
/**
* Convert P3 to P3 linear
*
* @param p3
*/
var p32p3Linear = (p3) => {
	const transfer = (c) => {
		const sign = c < 0 ? -1 : 1;
		if (c * sign <= .04045) return c / 12.92;
		return sign * ((c + .055) / 1.055) ** 2.4 || 0;
	};
	return [
		transfer(p3[0]),
		transfer(p3[1]),
		transfer(p3[2])
	];
};
/**
* Convert P3 Linear to P3
*
* @param p3l
*/
var p3Linear2p3 = (p3l) => {
	return srgbLinear2rgb(p3l);
};
/**
* Convert P3 to XYZ
*
* @param args
*/
var p3ToXYZ = (args) => {
	const p3_linear = p32p3Linear([
		args[0],
		args[1],
		args[2]
	]);
	return p3LinearToXyz([
		p3_linear[0],
		p3_linear[1],
		p3_linear[2]
	]);
};
/**
* Convert XYZ to P3
*
* @param args
*/
var p3FromXYZ = (args) => {
	const [r, g, b] = p3Linear2p3(xyzToP3Linear([
		args[0],
		args[1],
		args[2]
	]));
	return [
		r,
		g,
		b,
		args[3]
	];
};
/**
* Convert P3 to SRGB and Pack
*
* @param args
*/
var convertP3 = (args) => {
	const xyz = p3ToXYZ([
		args[0],
		args[1],
		args[2]
	]);
	return packXYZ([
		xyz[0],
		xyz[1],
		xyz[2],
		args[3]
	]);
};
/**
* A98-RGB related functions
*/
/**
* Convert XYZ to a98 linear
*
* @param xyz
*/
var xyz2a98Linear = (xyz) => {
	return multiplyMatrices([
		2.0415879038107465,
		-.5650069742788596,
		-.34473135077832956,
		-.9692436362808795,
		1.8759675015077202,
		.04155505740717557,
		.013444280632031142,
		-.11836239223101838,
		1.0151749943912054
	], xyz);
};
/**
* Convert XYZ to a98 linear
*
* @param a98
*/
var a98Linear2xyz = (a98) => {
	return multiplyMatrices([
		.5766690429101305,
		.1855582379065463,
		.1882286462349947,
		.29734497525053605,
		.6273635662554661,
		.0752914584939978,
		.02703136138641234,
		.07068885253582723,
		.9913375368376388
	], a98);
};
/**
* Convert A98 RGB to rgb linear
*
* @param rgb
*/
var a982a98Linear = (rgb) => {
	const mapped = rgb.map((c) => {
		return (c < 0 ? -1 : 1) * Math.abs(c) ** (563 / 256);
	});
	return [
		mapped[0] ?? 0,
		mapped[1] ?? 0,
		mapped[2] ?? 0
	];
};
/**
* Convert A98 RGB Linear to A98
*
* @param rgb
*/
var a98Linear2a98 = (rgb) => {
	const mapped = rgb.map((c) => {
		return (c < 0 ? -1 : 1) * Math.abs(c) ** (256 / 563);
	});
	return [
		mapped[0] ?? 0,
		mapped[1] ?? 0,
		mapped[2] ?? 0
	];
};
/**
* Convert XYZ to A98
*
* @param args
*/
var a98FromXYZ = (args) => {
	const [r, g, b] = a98Linear2a98(xyz2a98Linear([
		args[0],
		args[1],
		args[2]
	]));
	return [
		r,
		g,
		b,
		args[3]
	];
};
/**
* Convert A98 to XYZ and Pack
*
* @param args
*/
var convertA98rgb = (args) => {
	const srgb_linear = xyz2rgbLinear(a98Linear2xyz(a982a98Linear([
		args[0],
		args[1],
		args[2]
	])));
	return packSrgbLinear([
		srgb_linear[0],
		srgb_linear[1],
		srgb_linear[2],
		args[3]
	]);
};
/**
* Pro Photo related functions
*/
/**
* Convert linear-light display-p3 to XYZ D65
*
* @param p3
*/
var proPhotoLinearToXyz = (p3) => {
	return multiplyMatrices([
		.7977666449006423,
		.13518129740053308,
		.0313477341283922,
		.2880748288194013,
		.711835234241873,
		8993693872564e-17,
		0,
		0,
		.8251046025104602
	], p3);
};
/**
* Convert XYZ D65 to linear-light display-p3
*
* @param xyz
*/
var xyzToProPhotoLinear = (xyz) => {
	return multiplyMatrices([
		1.3457868816471583,
		-.25557208737979464,
		-.05110186497554526,
		-.5446307051249019,
		1.5082477428451468,
		.02052744743642139,
		0,
		0,
		1.2119675456389452
	], xyz);
};
/**
* Convert Pro-Photo to Pro-Photo Linear
*
* @param p3
*/
var proPhotoToProPhotoLinear = (p3) => {
	const [p30, p31, p32] = p3;
	const transfer = (c) => {
		return c < .03125 ? c / 16 : c ** 1.8;
	};
	return [
		transfer(p30),
		transfer(p31),
		transfer(p32)
	];
};
/**
* Convert Pro-Photo Linear to Pro-Photo
*
* @param p3
*/
var proPhotoLinearToProPhoto = (p3) => {
	const [p30, p31, p32] = p3;
	const transfer = (c) => {
		return c > 1 / 512 ? c ** (1 / 1.8) : c * 16;
	};
	return [
		transfer(p30),
		transfer(p31),
		transfer(p32)
	];
};
/**
* Convert Pro-Photo to XYZ
*
* @param args
*/
var proPhotoToXYZ = (args) => {
	const prophoto_linear = proPhotoToProPhotoLinear([
		args[0],
		args[1],
		args[2]
	]);
	return d50toD65(proPhotoLinearToXyz([
		prophoto_linear[0],
		prophoto_linear[1],
		prophoto_linear[2]
	]));
};
/**
* Convert XYZ to Pro-Photo
*
* @param args
*/
var proPhotoFromXYZ = (args) => {
	const [r, g, b] = proPhotoLinearToProPhoto(xyzToProPhotoLinear(d65toD50([
		args[0],
		args[1],
		args[2]
	])));
	return [
		r,
		g,
		b,
		args[3]
	];
};
/**
* Convert Pro-Photo to XYZ and Pack
*
* @param args
*/
var convertProPhoto = (args) => {
	const xyz = proPhotoToXYZ([
		args[0],
		args[1],
		args[2]
	]);
	return packXYZ([
		xyz[0],
		xyz[1],
		xyz[2],
		args[3]
	]);
};
/**
* REC2020 related functions
*/
var _a = 1.09929682680944;
var _b = .018053968510807;
/**
* Convert rec2020 to rec2020 linear
*
* @param rgb
*/
var rec20202rec2020Linear = (rgb) => {
	const transfer = (c) => c < _b * 4.5 ? c / 4.5 : Math.pow((c + _a - 1) / _a, 1 / .45);
	return [
		transfer(rgb[0]),
		transfer(rgb[1]),
		transfer(rgb[2])
	];
};
/**
* Convert rec2020 linear to rec2020
*
* @param rgb
*/
var rec2020Linear2rec2020 = (rgb) => {
	const transfer = (c) => c >= _b ? _a * Math.pow(c, .45) - .09929682680944008 : 4.5 * c;
	return [
		transfer(rgb[0]),
		transfer(rgb[1]),
		transfer(rgb[2])
	];
};
/**
* Convert rec2020 linear to XYZ D65
*
* @param rec
*/
var rec2020LinearToXyz = (rec) => {
	return multiplyMatrices([
		.6369580483012914,
		.14461690358620832,
		.1688809751641721,
		.2627002120112671,
		.6779980715188708,
		.05930171646986196,
		0,
		.028072693049087428,
		1.060985057710791
	], rec);
};
/**
* Convert XYZ D65 to rec2020 linear
*
* @param xyz
*/
var xyzToRec2020Linear = (xyz) => {
	return multiplyMatrices([
		1.716651187971268,
		-.355670783776392,
		-.25336628137366,
		-.666684351832489,
		1.616481236634939,
		.0157685458139111,
		.017639857445311,
		-.042770613257809,
		.942103121235474
	], xyz);
};
/**
* Convert Rec2020 to XYZ
*
* @param args
*/
var rec2020ToXYZ = (args) => {
	const rec2020_linear = rec20202rec2020Linear([
		args[0],
		args[1],
		args[2]
	]);
	return rec2020LinearToXyz([
		rec2020_linear[0],
		rec2020_linear[1],
		rec2020_linear[2]
	]);
};
/**
* Convert XYZ to Rec2020
*
* @param args
*/
var rec2020FromXYZ = (args) => {
	const [r, g, b] = rec2020Linear2rec2020(xyzToRec2020Linear([
		args[0],
		args[1],
		args[2]
	]));
	return [
		r,
		g,
		b,
		args[3]
	];
};
/**
* Convert Rec2020 to SRGB and Pack
*
* @param args
*/
var convertRec2020 = (args) => {
	const xyz = rec2020ToXYZ([
		args[0],
		args[1],
		args[2]
	]);
	return packXYZ([
		xyz[0],
		xyz[1],
		xyz[2],
		args[3]
	]);
};
var HUE_DEG_INDEX = {
	lch: 2,
	oklch: 2,
	hsl: 0
};
var XYZ_FROM_LMS = [
	1.2268798758459243,
	-.5578149944602171,
	.2813910456659647,
	-.0405757452148008,
	1.112286803280317,
	-.0717110580655164,
	-.0763729366746601,
	-.4214933324022432,
	1.5869240198367816
];
var LMS_FROM_OKLAB = [
	1,
	.3963377773761749,
	.2158037573099136,
	1,
	-.1055613458156586,
	-.0638541728258133,
	1,
	-.0894841775298119,
	-1.2914855480194092
];
var matrix3Inverse = (m) => {
	const a = m[0], b = m[1], c = m[2], d = m[3], e = m[4], f = m[5], g = m[6], h = m[7], i = m[8];
	const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
	return [
		(e * i - f * h) / det,
		(c * h - b * i) / det,
		(b * f - c * e) / det,
		(f * g - d * i) / det,
		(a * i - c * g) / det,
		(c * d - a * f) / det,
		(d * h - e * g) / det,
		(b * g - a * h) / det,
		(a * e - b * d) / det
	];
};
var XYZ_TO_LMS = matrix3Inverse(XYZ_FROM_LMS);
var OKLAB_FROM_LMS = matrix3Inverse(LMS_FROM_OKLAB);
var LAB_K = 24389 / 27;
var LAB_E = 24 / 116;
var LAB_E3 = LAB_E * LAB_E * LAB_E;
var LAB_X_SCALE = .3457 / .3585;
var LAB_Z_SCALE = .2958 / .3585;
var unpackSrgb = (color) => [
	(255 & color >> 24) / 255,
	(255 & color >> 16) / 255,
	(255 & color >> 8) / 255
];
/** Inverse of color-utilities' lab2xyz: D65 XYZ → CIE Lab (0..100 scale). */
var xyzD65ToLab = (xyz) => {
	const [x50, y50, z50] = d65toD50([
		xyz[0],
		xyz[1],
		xyz[2]
	]);
	const xi = x50 / LAB_X_SCALE;
	const yi = y50;
	const zi = z50 / LAB_Z_SCALE;
	const fx = xi > LAB_E3 ? Math.cbrt(xi) : (LAB_K * xi + 16) / 116;
	const fy = yi > LAB_E3 ? Math.cbrt(yi) : (LAB_K * yi + 16) / 116;
	const fz = zi > LAB_E3 ? Math.cbrt(zi) : (LAB_K * zi + 16) / 116;
	return [
		116 * fy - 16,
		500 * (fx - fy),
		200 * (fy - fz)
	];
};
/** D65 XYZ → OKLab via the inverted forward matrices. */
var xyzD65ToOklab = (xyz) => {
	const lms = multiplyMatrices(XYZ_TO_LMS, xyz);
	return multiplyMatrices(OKLAB_FROM_LMS, [
		Math.cbrt(lms[0]),
		Math.cbrt(lms[1]),
		Math.cbrt(lms[2])
	]);
};
/** Lab/Oklab rectangular coordinates → polar LCH (hue in degrees). */
var labToLch = (lab) => {
	const c = Math.hypot(lab[1], lab[2]);
	const h = Math.atan2(lab[2], lab[1]) * 180 / Math.PI;
	return [
		lab[0],
		c,
		(h + 360) % 360
	];
};
/** Gamma sRGB (0..1) → HSL with hue in turns (0..1), matching hsl2rgb input. */
var rgbToHslTurns = (rgb) => {
	const r = rgb[0], g = rgb[1], b = rgb[2];
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const l = (max + min) / 2;
	if (max === min) return [
		0,
		0,
		l
	];
	const d = max - min;
	const s = l > .5 ? d / (2 - max - min) : d / (max + min);
	let h;
	if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
	else if (max === g) h = ((b - r) / d + 2) / 6;
	else h = ((r - g) / d + 4) / 6;
	return [
		h,
		s,
		l
	];
};
/** Packed color → coordinates in the given space, alpha kept on a 0..1 scale. */
var toCoords = (color, space) => {
	const a = (255 & color) / 255;
	const rgb = unpackSrgb(color);
	if (space === "srgb") return [
		rgb[0],
		rgb[1],
		rgb[2],
		a
	];
	if (space === "hsl") {
		const [h, s, l] = rgbToHslTurns(rgb);
		return [
			h * 360,
			s,
			l,
			a
		];
	}
	const linear = rgb2rgbLinear(rgb);
	if (space === "srgb-linear") return [
		linear[0],
		linear[1],
		linear[2],
		a
	];
	const xyz = rgbLinear2xyz(linear);
	let coords;
	switch (space) {
		case "xyz":
		case "xyz-d65":
			coords = xyz;
			break;
		case "xyz-d50":
			coords = d65toD50(xyz);
			break;
		case "lab":
			coords = xyzD65ToLab(xyz);
			break;
		case "oklab":
			coords = xyzD65ToOklab(xyz);
			break;
		case "lch":
			coords = labToLch(xyzD65ToLab(xyz));
			break;
		case "oklch": coords = labToLch(xyzD65ToOklab(xyz));
	}
	if ((space === "lch" || space === "oklch") && rgb[0] === rgb[1] && rgb[1] === rgb[2]) coords[1] = 0;
	return [
		coords[0],
		coords[1],
		coords[2],
		a
	];
};
/** Coordinates in the given space → packed color. */
var fromCoords = (coords, space) => {
	const c0 = coords[0], c1 = coords[1], c2 = coords[2], a = coords[3];
	switch (space) {
		case "srgb": return packSrgb([
			c0,
			c1,
			c2,
			a
		]);
		case "srgb-linear": return packSrgbLinear([
			c0,
			c1,
			c2,
			a
		]);
		case "xyz":
		case "xyz-d65": return packXYZ([
			c0,
			c1,
			c2,
			a
		]);
		case "xyz-d50": return packXYZ([...d50toD65([
			c0,
			c1,
			c2
		]), a]);
		case "lab": return packViaXyz(lab2xyz([
			c0,
			c1,
			c2
		]), a);
		case "oklab": return packViaXyz(oklab2xyz([
			c0,
			c1,
			c2
		]), a);
		case "lch": return packViaXyz(lab2xyz(lch2lab([
			c0,
			c1,
			c2
		])), a);
		case "oklch": return packViaXyz(oklab2xyz(lch2lab([
			c0,
			c1,
			c2
		])), a);
		case "hsl": {
			const rgb = hsl2rgb([
				(c0 % 360 + 360) % 360 / 360,
				c1,
				c2
			]);
			return packSrgb([
				rgb[0],
				rgb[1],
				rgb[2],
				a
			]);
		}
	}
};
var packViaXyz = (xyz, a) => {
	const rgb = srgbLinear2rgb(xyz2rgbLinear(xyz));
	return packSrgb([
		rgb[0],
		rgb[1],
		rgb[2],
		a
	]);
};
/**
* Interpolate a hue angle in degrees per css-color-4 §12.4. `weight1` and
* `weight2` are the (normalized) mix weights; the hue travels from h1 towards
* h2 by the shared fraction. Exported for unit tests.
*/
var interpolateHue = (h1, h2, weight1, weight2, method = "shorter") => {
	const wSum = weight1 + weight2;
	if (wSum === 0) return h1;
	let d = (h2 - h1) % 360;
	switch (method) {
		case "shorter":
			if (d > 180) d -= 360;
			else if (d < -180) d += 360;
			break;
		case "longer":
			if (d > 0 && d < 180) d -= 360;
			else if (d > -180 && d <= 0) d += 360;
			break;
		case "increasing":
			if (d < 0) d += 360;
			break;
		case "decreasing": if (d > 0) d -= 360;
	}
	return h1 + d * (weight2 / wSum);
};
var parseMixComponent = (context, tokens) => {
	let colorToken;
	let percentage = null;
	for (const token of tokens) {
		if (token.type === 31 || token.type === 4) continue;
		if (token.type === 16) percentage = token.number;
		else if (isIdentToken(token) && token.value === "none") {
			if (percentage === null) percentage = 0;
		} else if (colorToken === void 0) colorToken = token;
		else throw new Error(`Unexpected token in color-mix() component`);
	}
	if (colorToken === void 0) throw new Error("color-mix() component is missing a color");
	const token = colorToken;
	return {
		color: color$1.parse(context, token),
		percentage
	};
};
var SUPPORTED_SPACES = [
	"srgb",
	"srgb-linear",
	"lab",
	"oklab",
	"lch",
	"oklch",
	"hsl",
	"xyz",
	"xyz-d50",
	"xyz-d65"
];
var mixCoords = (c1, c2, w1, w2, space, hueMethod) => {
	const hueIdx = HUE_DEG_INDEX[space];
	const left = w1 * c1[3];
	const right = w2 * c2[3];
	const alpha = left + right;
	if (alpha <= 0) return [
		0,
		0,
		0,
		0
	];
	const out = [
		0,
		0,
		0,
		alpha
	];
	for (let i = 0; i < 3; i++) {
		if (i === hueIdx) continue;
		out[i] = (left * at(c1, i) + right * at(c2, i)) / alpha;
	}
	if (hueIdx !== void 0) {
		let h1 = at(c1, hueIdx);
		let h2 = at(c2, hueIdx);
		if (c1[1] === 0) h1 = h2;
		if (c2[1] === 0) h2 = h1;
		out[hueIdx] = interpolateHue(h1, h2, w1, w2, hueMethod);
	}
	return out;
};
var createColorInterpolator = (a, b, { space, hueMethod }) => {
	const first = space === "oklab" && a.oklab ? a.oklab : toCoords(a.color, space);
	const second = space === "oklab" && b.oklab ? b.oklab : toCoords(b.color, space);
	return (t) => fromCoords(mixCoords(first, second, 1 - t, t, space, hueMethod), space);
};
var parseColorInterpolation = (header) => {
	const [keyword, name, method, hue] = header;
	if (!keyword || !isIdentToken(keyword) || keyword.value !== "in" || !name || !isIdentToken(name)) return;
	const space = name.value;
	if (!SUPPORTED_SPACES.includes(space)) return;
	if (header.length === 2) return {
		space,
		hueMethod: "shorter"
	};
	if (header.length !== 4 || !method || !isIdentToken(method) || !hue || !isIdentToken(hue) || hue.value !== "hue") return;
	if (![
		"shorter",
		"longer",
		"increasing",
		"decreasing"
	].includes(method.value)) return;
	return {
		space,
		hueMethod: method.value
	};
};
var computeColorMix = (context, args) => {
	const groups = [[]];
	for (const token of args) if (token.type === 4) groups.push([]);
	else groups[groups.length - 1].push(token);
	const meaningful = groups.map((group) => group.filter((t) => t.type !== 31));
	if (meaningful.length !== 3) throw new Error("color-mix() requires exactly two color components");
	const header = meaningful[0];
	const interpolation = header && parseColorInterpolation(header);
	if (!interpolation) throw new Error("Invalid interpolation method in color-mix()");
	const { space, hueMethod } = interpolation;
	const group1 = meaningful[1];
	const group2 = meaningful[2];
	if (!group1 || !group2) throw new Error("color-mix() requires exactly two color components");
	const component1 = parseMixComponent(context, group1);
	const component2 = parseMixComponent(context, group2);
	const p1 = component1.percentage ?? 100 - (component2.percentage ?? 50);
	const p2 = component2.percentage ?? 100 - p1;
	const sum = p1 + p2;
	if (sum <= 0 || p1 < 0 || p2 < 0 || p1 > 100 || p2 > 100) return 0;
	const mixed = mixCoords(toCoords(component1.color, space), toCoords(component2.color, space), p1 / sum, p2 / sum, space, hueMethod);
	if (sum < 100) mixed[3] *= sum / 100;
	return fromCoords(mixed, space);
};
var colorMix = (context, args) => {
	try {
		return computeColorMix(context, args);
	} catch (e) {
		context.logger.warn(`Unsupported color-mix() value: ${e instanceof Error ? e.message : e}`);
		return 0;
	}
};
var color$1 = {
	name: "color",
	parse: (context, value) => {
		if (value.type === 18) {
			const colorFunction = SUPPORTED_COLOR_FUNCTIONS[value.name];
			if (typeof colorFunction === "undefined") throw new Error(`Attempting to parse an unsupported color function "${value.name}"`);
			return colorFunction(context, value.values);
		}
		if (value.type === 5) {
			const [r, g, b, a] = hash2rgb(value);
			return pack(r, g, b, a);
		}
		if (value.type === 20) {
			const namedColor = COLORS[value.value.toUpperCase()];
			if (typeof namedColor !== "undefined") return namedColor;
		}
		return 0;
	}
};
var hash2rgb = (token) => {
	if (token.value.length === 3) {
		const r = token.value.substring(0, 1);
		const g = token.value.substring(1, 2);
		const b = token.value.substring(2, 3);
		return [
			parseInt(r + r, 16),
			parseInt(g + g, 16),
			parseInt(b + b, 16),
			1
		];
	}
	if (token.value.length === 4) {
		const r = token.value.substring(0, 1);
		const g = token.value.substring(1, 2);
		const b = token.value.substring(2, 3);
		const a = token.value.substring(3, 4);
		return [
			parseInt(r + r, 16),
			parseInt(g + g, 16),
			parseInt(b + b, 16),
			parseInt(a + a, 16) / 255
		];
	}
	if (token.value.length === 6) {
		const r = token.value.substring(0, 2);
		const g = token.value.substring(2, 4);
		const b = token.value.substring(4, 6);
		return [
			parseInt(r, 16),
			parseInt(g, 16),
			parseInt(b, 16),
			1
		];
	}
	if (token.value.length === 8) {
		const r = token.value.substring(0, 2);
		const g = token.value.substring(2, 4);
		const b = token.value.substring(4, 6);
		const a = token.value.substring(6, 8);
		return [
			parseInt(r, 16),
			parseInt(g, 16),
			parseInt(b, 16),
			parseInt(a, 16) / 255
		];
	}
	return [
		0,
		0,
		0,
		1
	];
};
var rgb = (_context, args) => {
	const tokens = args.filter(nonFunctionArgSeparator);
	if (isRelativeTransform(tokens)) throw new Error("Relative color not supported for rgb()");
	if (tokens.length === 3 || tokens.length === 4) return pack(getTokenColorValue(at(tokens, 0), 0), getTokenColorValue(at(tokens, 1), 1), getTokenColorValue(at(tokens, 2), 2), tokens.length === 4 ? getTokenColorValue(at(tokens, 3), 3) : 1);
	if (tokens.length === 5) {
		const delim = at(tokens, 3);
		if (delim.type === 6 && delim.value === "/") return pack(getTokenColorValue(at(tokens, 0), 0), getTokenColorValue(at(tokens, 1), 1), getTokenColorValue(at(tokens, 2), 2), getTokenColorValue(at(tokens, 4), 3));
	}
	return 0;
};
/**
* Handle the CSS color() function
*
* @param context
* @param args
*/
var _color = (context, args) => {
	const tokens = args.filter(nonFunctionArgSeparator), token_1 = tokens[0], token_1_value = token_1 && token_1.type === 20 ? token_1.value : "unknown";
	if (!isRelativeTransform(tokens)) {
		const color_space = token_1_value, colorSpaceFunction = SUPPORTED_COLOR_SPACES_ABSOLUTE[color_space];
		if (typeof colorSpaceFunction === "undefined") throw new Error(`Attempting to parse an unsupported color space "${color_space}" for color() function`);
		const t1 = at(tokens, 1), t2 = at(tokens, 2), t3 = at(tokens, 3), t4 = tokens[4], t5 = tokens[5];
		return colorSpaceFunction([
			isNumberToken(t1) ? t1.number : 0,
			isNumberToken(t2) ? t2.number : 0,
			isNumberToken(t3) ? t3.number : 0,
			t4 !== void 0 && t4.type === 6 && t4.value === "/" && t5 !== void 0 && isNumberToken(t5) ? t5.number : 1
		]);
	} else {
		const extractComponent = (color, token) => {
			if (isNumberToken(token)) return token.number;
			const posFromVal = (value) => {
				return value === "r" || value === "x" ? 0 : value === "g" || value === "y" ? 1 : 2;
			};
			if (isIdentToken(token)) return at(color, posFromVal(token.value));
			const parseCalc = (args) => {
				const parts = args.filter(nonFunctionArgSeparator);
				let expression = "(";
				for (const part of parts) expression += part.type === 18 && part.name === "calc" ? parseCalc(part.values) : isNumberToken(part) ? part.number : part.type === 6 || isIdentToken(part) ? part.value : "";
				expression += ")";
				return expression;
			};
			if (token.type === 18) {
				const args = token.values.filter(nonFunctionArgSeparator);
				if (token.name === "calc") return safeEvalArithmetic(parseCalc(args).replace(/r|x/, color[0].toString()).replace(/g|y/, color[1].toString()).replace(/b|z/, color[2].toString()));
			}
			return null;
		};
		const from_token = at(tokens, 1), from_colorspace = from_token.type === 18 ? from_token.name : isIdentToken(from_token) || from_token.type === 5 ? "rgb" : "unknown", to_token = at(tokens, 2), to_colorspace = isIdentToken(to_token) ? to_token.value : "unknown";
		let from = from_token.type === 18 ? from_token.values : isIdentToken(from_token) ? [from_token] : [];
		if (isIdentToken(from_token)) if (typeof COLORS[from_token.value.toUpperCase()] === "undefined") throw new Error(`Attempting to use unknown color in relative color 'from'`);
		else {
			const _c = parseColor(context, from_token.value), alpha = 255 & _c, blue = 255 & _c >> 8, green = 255 & _c >> 16;
			from = [
				{
					type: 17,
					number: 255 & _c >> 24,
					flags: 1
				},
				{
					type: 17,
					number: green,
					flags: 1
				},
				{
					type: 17,
					number: blue,
					flags: 1
				},
				{
					type: 17,
					number: alpha > 1 ? alpha / 255 : alpha,
					flags: 1
				}
			];
		}
		else if (from_token.type === 5) {
			const [red, green, blue, alpha] = hash2rgb(from_token);
			from = [
				{
					type: 17,
					number: red,
					flags: 1
				},
				{
					type: 17,
					number: green,
					flags: 1
				},
				{
					type: 17,
					number: blue,
					flags: 1
				},
				{
					type: 17,
					number: alpha > 1 ? alpha / 255 : alpha,
					flags: 1
				}
			];
		}
		if (from.length === 0) throw new Error(`Attempting to use unknown color in relative color 'from'`);
		if (to_colorspace === "unknown") throw new Error(`Attempting to use unknown colorspace in relative color 'to'`);
		const fromColorToXyz = SUPPORTED_COLOR_SPACES_TO_XYZ[from_colorspace], toColorFromXyz = SUPPORTED_COLOR_SPACES_FROM_XYZ[to_colorspace], toColorPack = SUPPORTED_COLOR_SPACES_ABSOLUTE[to_colorspace];
		if (typeof fromColorToXyz === "undefined") throw new Error(`Attempting to parse an unsupported color space "${from_colorspace}" for color() function`);
		if (typeof toColorFromXyz === "undefined") throw new Error(`Attempting to parse an unsupported color space "${to_colorspace}" for color() function`);
		const from_final_colorspace = toColorFromXyz(fromColorToXyz(context, from)), c1 = extractComponent(from_final_colorspace, at(tokens, 3)), c2 = extractComponent(from_final_colorspace, at(tokens, 4)), c3 = extractComponent(from_final_colorspace, at(tokens, 5)), t6 = tokens[6], t7 = tokens[7], a = t6 !== void 0 && t6.type === 6 && t6.value === "/" && t7 !== void 0 && isNumberToken(t7) ? t7.number : 1;
		if (c1 === null || c2 === null || c3 === null) throw new Error(`Invalid relative color in color() function`);
		if (typeof toColorPack === "undefined") throw new Error(`Attempting to parse an unsupported color space "${to_colorspace}" for color() function`);
		return toColorPack([
			c1,
			c2,
			c3,
			a
		]);
	}
};
var SUPPORTED_COLOR_SPACES_ABSOLUTE = {
	srgb: packSrgb,
	"srgb-linear": packSrgbLinear,
	"display-p3": convertP3,
	"a98-rgb": convertA98rgb,
	"prophoto-rgb": convertProPhoto,
	xyz: convertXyz,
	"xyz-d50": convertXyz50,
	"xyz-d65": convertXyz,
	rec2020: convertRec2020
};
var SUPPORTED_COLOR_SPACES_TO_XYZ = {
	rgb: rgbToXyz,
	hsl: hslToXyz,
	lab: labToXyz,
	lch: lchToXyz,
	oklab: oklabToXyz,
	oklch: oklchToXyz
};
var SUPPORTED_COLOR_SPACES_FROM_XYZ = {
	srgb: srgbFromXYZ,
	"srgb-linear": srgbLinearFromXYZ,
	"display-p3": p3FromXYZ,
	"a98-rgb": a98FromXYZ,
	"prophoto-rgb": proPhotoFromXYZ,
	xyz: xyzFromXYZ,
	"xyz-d50": xyz50FromXYZ,
	"xyz-d65": xyzFromXYZ,
	rec2020: rec2020FromXYZ
};
var SUPPORTED_COLOR_FUNCTIONS = {
	hsl: packHSL,
	hsla: packHSL,
	rgb,
	rgba: rgb,
	lch: packLch,
	oklch: packOkLch,
	oklab: packOkLab,
	lab: packLab,
	color: _color,
	"color-mix": colorMix
};
var parseColor = (context, value) => color$1.parse(context, Parser.create(value).parseComponentValue());
var COLORS = {
	ALICEBLUE: 4042850303,
	ANTIQUEWHITE: 4209760255,
	AQUA: 16777215,
	AQUAMARINE: 2147472639,
	AZURE: 4043309055,
	BEIGE: 4126530815,
	BISQUE: 4293182719,
	BLACK: 255,
	BLANCHEDALMOND: 4293643775,
	BLUE: 65535,
	BLUEVIOLET: 2318131967,
	BROWN: 2771004159,
	BURLYWOOD: 3736635391,
	CADETBLUE: 1604231423,
	CHARTREUSE: 2147418367,
	CHOCOLATE: 3530104575,
	CORAL: 4286533887,
	CORNFLOWERBLUE: 1687547391,
	CORNSILK: 4294499583,
	CRIMSON: 3692313855,
	CYAN: 16777215,
	DARKBLUE: 35839,
	DARKCYAN: 9145343,
	DARKGOLDENROD: 3095792639,
	DARKGRAY: 2846468607,
	DARKGREEN: 6553855,
	DARKGREY: 2846468607,
	DARKKHAKI: 3182914559,
	DARKMAGENTA: 2332068863,
	DARKOLIVEGREEN: 1433087999,
	DARKORANGE: 4287365375,
	DARKORCHID: 2570243327,
	DARKRED: 2332033279,
	DARKSALMON: 3918953215,
	DARKSEAGREEN: 2411499519,
	DARKSLATEBLUE: 1211993087,
	DARKSLATEGRAY: 793726975,
	DARKSLATEGREY: 793726975,
	DARKTURQUOISE: 13554175,
	DARKVIOLET: 2483082239,
	DEEPPINK: 4279538687,
	DEEPSKYBLUE: 12582911,
	DIMGRAY: 1768516095,
	DIMGREY: 1768516095,
	DODGERBLUE: 512819199,
	FIREBRICK: 2988581631,
	FLORALWHITE: 4294635775,
	FORESTGREEN: 579543807,
	FUCHSIA: 4278255615,
	GAINSBORO: 3705462015,
	GHOSTWHITE: 4177068031,
	GOLD: 4292280575,
	GOLDENROD: 3668254975,
	GRAY: 2155905279,
	GREEN: 8388863,
	GREENYELLOW: 2919182335,
	GREY: 2155905279,
	HONEYDEW: 4043305215,
	HOTPINK: 4285117695,
	INDIANRED: 3445382399,
	INDIGO: 1258324735,
	IVORY: 4294963455,
	KHAKI: 4041641215,
	LAVENDER: 3873897215,
	LAVENDERBLUSH: 4293981695,
	LAWNGREEN: 2096890111,
	LEMONCHIFFON: 4294626815,
	LIGHTBLUE: 2916673279,
	LIGHTCORAL: 4034953471,
	LIGHTCYAN: 3774873599,
	LIGHTGOLDENRODYELLOW: 4210742015,
	LIGHTGRAY: 3553874943,
	LIGHTGREEN: 2431553791,
	LIGHTGREY: 3553874943,
	LIGHTPINK: 4290167295,
	LIGHTSALMON: 4288707327,
	LIGHTSEAGREEN: 548580095,
	LIGHTSKYBLUE: 2278488831,
	LIGHTSLATEGRAY: 2005441023,
	LIGHTSLATEGREY: 2005441023,
	LIGHTSTEELBLUE: 2965692159,
	LIGHTYELLOW: 4294959359,
	LIME: 16711935,
	LIMEGREEN: 852308735,
	LINEN: 4210091775,
	MAGENTA: 4278255615,
	MAROON: 2147483903,
	MEDIUMAQUAMARINE: 1724754687,
	MEDIUMBLUE: 52735,
	MEDIUMORCHID: 3126187007,
	MEDIUMPURPLE: 2473647103,
	MEDIUMSEAGREEN: 1018393087,
	MEDIUMSLATEBLUE: 2070474495,
	MEDIUMSPRINGGREEN: 16423679,
	MEDIUMTURQUOISE: 1221709055,
	MEDIUMVIOLETRED: 3340076543,
	MIDNIGHTBLUE: 421097727,
	MINTCREAM: 4127193855,
	MISTYROSE: 4293190143,
	MOCCASIN: 4293178879,
	NAVAJOWHITE: 4292783615,
	NAVY: 33023,
	OLDLACE: 4260751103,
	OLIVE: 2155872511,
	OLIVEDRAB: 1804477439,
	ORANGE: 4289003775,
	ORANGERED: 4282712319,
	ORCHID: 3664828159,
	PALEGOLDENROD: 4008225535,
	PALEGREEN: 2566625535,
	PALETURQUOISE: 2951671551,
	PALEVIOLETRED: 3681588223,
	PAPAYAWHIP: 4293907967,
	PEACHPUFF: 4292524543,
	PERU: 3448061951,
	PINK: 4290825215,
	PLUM: 3718307327,
	POWDERBLUE: 2967529215,
	PURPLE: 2147516671,
	REBECCAPURPLE: 1714657791,
	RED: 4278190335,
	ROSYBROWN: 3163525119,
	ROYALBLUE: 1097458175,
	SADDLEBROWN: 2336560127,
	SALMON: 4202722047,
	SANDYBROWN: 4104413439,
	SEAGREEN: 780883967,
	SEASHELL: 4294307583,
	SIENNA: 2689740287,
	SILVER: 3233857791,
	SKYBLUE: 2278484991,
	SLATEBLUE: 1784335871,
	SLATEGRAY: 1887473919,
	SLATEGREY: 1887473919,
	SNOW: 4294638335,
	SPRINGGREEN: 16744447,
	STEELBLUE: 1182971135,
	TAN: 3535047935,
	TEAL: 8421631,
	THISTLE: 3636451583,
	TOMATO: 4284696575,
	TRANSPARENT: 0,
	TURQUOISE: 1088475391,
	VIOLET: 4001558271,
	WHEAT: 4125012991,
	WHITE: 4294967295,
	WHITESMOKE: 4126537215,
	YELLOW: 4294902015,
	YELLOWGREEN: 2597139199
};
/**
* DOM Node Type Guards
*
* All DOM node type guards consolidated here to eliminate duplication
* and provide a single source of truth for node type checking.
*/
var isElementNode = (node) => node.nodeType === Node.ELEMENT_NODE;
var isTextNode = (node) => node.nodeType === Node.TEXT_NODE;
var isSVGElementNode = (element) => typeof element.className === "object";
var isHTMLElementNode = (node) => isElementNode(node) && typeof node.style !== "undefined" && !isSVGElementNode(node);
var isInputElement = (node) => node.tagName === "INPUT";
var isHTMLElement = (node) => node.tagName === "HTML";
var isSVGElement = (node) => node.tagName === "svg";
var isBodyElement = (node) => node.tagName === "BODY";
var isCanvasElement = (node) => node.tagName === "CANVAS";
var isVideoElement = (node) => node.tagName === "VIDEO";
var isImageElement = (node) => node.tagName === "IMG";
var isIFrameElement = (node) => node.tagName === "IFRAME";
var isStyleElement = (node) => node.tagName === "STYLE";
var isScriptElement = (node) => node.tagName === "SCRIPT";
var isTextareaElement = (node) => node.tagName === "TEXTAREA";
var isSelectElement = (node) => node.tagName === "SELECT";
var isSlotElement = (node) => node.tagName === "SLOT";
var isDetailsElement = (node) => node.tagName === "DETAILS";
var isLIElement = (node) => node.tagName === "LI";
var isOLElement = (node) => node.tagName === "OL";
var isCustomElement = (element) => !isSVGElementNode(element) && element.tagName.indexOf("-") > 0;
var VOID_OR_REPLACED_TAGS = /* @__PURE__ */ new Set([
	"IMG",
	"VIDEO",
	"AUDIO",
	"CANVAS",
	"IFRAME",
	"INPUT",
	"TEXTAREA",
	"SELECT",
	"BR",
	"HR",
	"META",
	"LINK",
	"BASE",
	"COL",
	"SOURCE",
	"TRACK",
	"WBR",
	"AREA",
	"PARAM",
	"EMBED",
	"OBJECT"
]);
/**
* Check if an element can have ::before / ::after pseudo-elements.
* Per the CSS spec, replaced elements and void elements cannot have pseudo-elements.
* SVG elements also do not support pseudo-elements.
*/
var canHavePseudoElements = (element) => !isSVGElementNode(element) && !VOID_OR_REPLACED_TAGS.has(element.tagName);
var listStyleType = {
	name: "list-style-type",
	initialValue: "none",
	prefix: false,
	type: 2,
	parse: (_context, type) => {
		switch (type) {
			case "disc": return 0;
			case "circle": return 1;
			case "square": return 2;
			case "decimal": return 3;
			case "cjk-decimal": return 4;
			case "decimal-leading-zero": return 5;
			case "lower-roman": return 6;
			case "upper-roman": return 7;
			case "lower-greek": return 8;
			case "lower-alpha": return 9;
			case "upper-alpha": return 10;
			case "arabic-indic": return 11;
			case "armenian": return 12;
			case "bengali": return 13;
			case "cambodian": return 14;
			case "cjk-earthly-branch": return 15;
			case "cjk-heavenly-stem": return 16;
			case "cjk-ideographic": return 17;
			case "devanagari": return 18;
			case "ethiopic-numeric": return 19;
			case "georgian": return 20;
			case "gujarati": return 21;
			case "gurmukhi": return 22;
			case "hebrew": return 52;
			case "hiragana": return 23;
			case "hiragana-iroha": return 24;
			case "japanese-formal": return 25;
			case "japanese-informal": return 26;
			case "kannada": return 27;
			case "katakana": return 28;
			case "katakana-iroha": return 29;
			case "khmer": return 30;
			case "korean-hangul-formal": return 31;
			case "korean-hanja-formal": return 32;
			case "korean-hanja-informal": return 33;
			case "lao": return 34;
			case "lower-armenian": return 35;
			case "malayalam": return 36;
			case "mongolian": return 37;
			case "myanmar": return 38;
			case "oriya": return 39;
			case "persian": return 40;
			case "simp-chinese-formal": return 41;
			case "simp-chinese-informal": return 42;
			case "tamil": return 43;
			case "telugu": return 44;
			case "thai": return 45;
			case "tibetan": return 46;
			case "trad-chinese-formal": return 47;
			case "trad-chinese-informal": return 48;
			case "upper-armenian": return 49;
			case "disclosure-open": return 50;
			case "disclosure-closed": return 51;
			default: return -1;
		}
	}
};
var contains = (bit, value) => (bit & value) !== 0;
/**
* CSS counters while the document is cloned. Each name maps to its nested
* instances, innermost last. An instance is in scope for the element that
* created it, that element's descendants and its following siblings, so it
* goes away when the parent element ends.
*/
var CounterState = class {
	counters = {};
	/** Names of the counters created in each open list of siblings. */
	scopes = [[]];
	getCounterValue(name) {
		const counter = this.counters[name];
		if (counter && counter.length) return at(counter, counter.length - 1);
		return 1;
	}
	getCounterValues(name) {
		const counter = this.counters[name];
		return counter ? counter : [];
	}
	/** Call before the pseudo-elements and children of an element. */
	pushScope() {
		this.scopes.push([]);
	}
	/** Call after them. Drops the counters they created. */
	popScope() {
		this.scopes.pop()?.forEach((name) => this.counters[name]?.pop());
	}
	parse(style) {
		style.counterReset.forEach(({ counter, reset }) => this.create(counter, reset));
		style.counterIncrement?.forEach(({ counter, increment }) => {
			const values = this.counters[counter];
			const value = values?.pop();
			if (values && value !== void 0) values.push(value + increment);
			else this.create(counter, increment);
		});
	}
	create(name, value) {
		const values = this.counters[name] ??= [];
		const scope = at(this.scopes, this.scopes.length - 1);
		if (scope.includes(name)) values.pop();
		else scope.push(name);
		values.push(value);
	}
};
var ROMAN_UPPER = {
	integers: [
		1e3,
		900,
		500,
		400,
		100,
		90,
		50,
		40,
		10,
		9,
		5,
		4,
		1
	],
	values: [
		"M",
		"CM",
		"D",
		"CD",
		"C",
		"XC",
		"L",
		"XL",
		"X",
		"IX",
		"V",
		"IV",
		"I"
	]
};
var ARMENIAN = {
	integers: [
		9e3,
		8e3,
		7e3,
		6e3,
		5e3,
		4e3,
		3e3,
		2e3,
		1e3,
		900,
		800,
		700,
		600,
		500,
		400,
		300,
		200,
		100,
		90,
		80,
		70,
		60,
		50,
		40,
		30,
		20,
		10,
		9,
		8,
		7,
		6,
		5,
		4,
		3,
		2,
		1
	],
	values: [
		"Ք",
		"Փ",
		"Ւ",
		"Ց",
		"Ր",
		"Տ",
		"Վ",
		"Ս",
		"Ռ",
		"Ջ",
		"Պ",
		"Չ",
		"Ո",
		"Շ",
		"Ն",
		"Յ",
		"Մ",
		"Ճ",
		"Ղ",
		"Ձ",
		"Հ",
		"Կ",
		"Ծ",
		"Խ",
		"Լ",
		"Ի",
		"Ժ",
		"Թ",
		"Ը",
		"Է",
		"Զ",
		"Ե",
		"Դ",
		"Գ",
		"Բ",
		"Ա"
	]
};
var HEBREW = {
	integers: [
		1e4,
		9e3,
		8e3,
		7e3,
		6e3,
		5e3,
		4e3,
		3e3,
		2e3,
		1e3,
		400,
		300,
		200,
		100,
		90,
		80,
		70,
		60,
		50,
		40,
		30,
		20,
		19,
		18,
		17,
		16,
		15,
		10,
		9,
		8,
		7,
		6,
		5,
		4,
		3,
		2,
		1
	],
	values: [
		"י׳",
		"ט׳",
		"ח׳",
		"ז׳",
		"ו׳",
		"ה׳",
		"ד׳",
		"ג׳",
		"ב׳",
		"א׳",
		"ת",
		"ש",
		"ר",
		"ק",
		"צ",
		"פ",
		"ע",
		"ס",
		"נ",
		"מ",
		"ל",
		"כ",
		"יט",
		"יח",
		"יז",
		"טז",
		"טו",
		"י",
		"ט",
		"ח",
		"ז",
		"ו",
		"ה",
		"ד",
		"ג",
		"ב",
		"א"
	]
};
var GEORGIAN = {
	integers: [
		1e4,
		9e3,
		8e3,
		7e3,
		6e3,
		5e3,
		4e3,
		3e3,
		2e3,
		1e3,
		900,
		800,
		700,
		600,
		500,
		400,
		300,
		200,
		100,
		90,
		80,
		70,
		60,
		50,
		40,
		30,
		20,
		10,
		9,
		8,
		7,
		6,
		5,
		4,
		3,
		2,
		1
	],
	values: [
		"ჵ",
		"ჰ",
		"ჯ",
		"ჴ",
		"ხ",
		"ჭ",
		"წ",
		"ძ",
		"ც",
		"ჩ",
		"შ",
		"ყ",
		"ღ",
		"ქ",
		"ფ",
		"ჳ",
		"ტ",
		"ს",
		"რ",
		"ჟ",
		"პ",
		"ო",
		"ჲ",
		"ნ",
		"მ",
		"ლ",
		"კ",
		"ი",
		"თ",
		"ჱ",
		"ზ",
		"ვ",
		"ე",
		"დ",
		"გ",
		"ბ",
		"ა"
	]
};
var createAdditiveCounter = (value, min, max, symbols, fallback, suffix) => {
	if (value < min || value > max) return createCounterText(value, fallback, suffix.length > 0);
	return symbols.integers.reduce((string, integer, index) => {
		while (value >= integer) {
			value -= integer;
			string += symbols.values[index];
		}
		return string;
	}, "") + suffix;
};
var createCounterStyleWithSymbolResolver = (value, codePointRangeLength, isNumeric, resolver) => {
	let string = "";
	do {
		if (!isNumeric) value--;
		string = resolver(value) + string;
		value /= codePointRangeLength;
	} while (value * codePointRangeLength >= codePointRangeLength);
	return string;
};
var createCounterStyleFromRange = (value, codePointRangeStart, codePointRangeEnd, isNumeric, suffix) => {
	const codePointRangeLength = codePointRangeEnd - codePointRangeStart + 1;
	return (value < 0 ? "-" : "") + (createCounterStyleWithSymbolResolver(Math.abs(value), codePointRangeLength, isNumeric, (codePoint) => String.fromCodePoint(Math.floor(codePoint % codePointRangeLength) + codePointRangeStart)) + suffix);
};
var createCounterStyleFromSymbols = (value, symbols, suffix = ". ") => {
	const codePointRangeLength = symbols.length;
	return createCounterStyleWithSymbolResolver(Math.abs(value), codePointRangeLength, false, (codePoint) => String(symbols[Math.floor(codePoint % codePointRangeLength)])) + suffix;
};
var CJK_ZEROS = 1;
var CJK_TEN_COEFFICIENTS = 2;
var CJK_TEN_HIGH_COEFFICIENTS = 4;
var CJK_HUNDRED_COEFFICIENTS = 8;
var createCJKCounter = (value, numbers, multipliers, negativeSign, suffix, flags) => {
	if (value < -9999 || value > 9999) return createCounterText(value, 4, suffix.length > 0);
	let tmp = Math.abs(value);
	let string = suffix;
	if (tmp === 0) return numbers[0] + string;
	for (let digit = 0; tmp > 0 && digit <= 4; digit++) {
		const coefficient = tmp % 10;
		if (coefficient === 0 && contains(flags, CJK_ZEROS) && string !== "") string = numbers[coefficient] + string;
		else if (coefficient > 1 || coefficient === 1 && digit === 0 || coefficient === 1 && digit === 1 && contains(flags, CJK_TEN_COEFFICIENTS) || coefficient === 1 && digit === 1 && contains(flags, CJK_TEN_HIGH_COEFFICIENTS) && value > 100 || coefficient === 1 && digit > 1 && contains(flags, CJK_HUNDRED_COEFFICIENTS)) string = (numbers[coefficient] ?? "") + (digit > 0 ? multipliers[digit - 1] ?? "" : "") + string;
		else if (coefficient === 1 && digit > 0) string = (multipliers[digit - 1] ?? "") + string;
		tmp = Math.floor(tmp / 10);
	}
	return (value < 0 ? negativeSign : "") + string;
};
var CHINESE_INFORMAL_MULTIPLIERS = "十百千萬";
var CHINESE_FORMAL_MULTIPLIERS = "拾佰仟萬";
var JAPANESE_NEGATIVE = "マイナス";
var KOREAN_NEGATIVE = "마이너스";
var createCounterText = (value, type, appendSuffix) => {
	const defaultSuffix = appendSuffix ? ". " : "";
	const cjkSuffix = appendSuffix ? "、" : "";
	const koreanSuffix = appendSuffix ? ", " : "";
	const spaceSuffix = appendSuffix ? " " : "";
	switch (type) {
		case 0: return "•" + spaceSuffix;
		case 1: return "◦" + spaceSuffix;
		case 2: return "◾" + spaceSuffix;
		case 5:
			const string = createCounterStyleFromRange(value, 48, 57, true, "");
			return (string.length < 2 ? `0${string}` : string) + defaultSuffix;
		case 4: return createCounterStyleFromSymbols(value, "〇一二三四五六七八九", cjkSuffix);
		case 6: return createAdditiveCounter(value, 1, 3999, ROMAN_UPPER, 3, defaultSuffix).toLowerCase();
		case 7: return createAdditiveCounter(value, 1, 3999, ROMAN_UPPER, 3, defaultSuffix);
		case 8: return createCounterStyleFromRange(value, 945, 969, false, defaultSuffix);
		case 9: return createCounterStyleFromRange(value, 97, 122, false, defaultSuffix);
		case 10: return createCounterStyleFromRange(value, 65, 90, false, defaultSuffix);
		case 11: return createCounterStyleFromRange(value, 1632, 1641, true, defaultSuffix);
		case 12:
		case 49: return createAdditiveCounter(value, 1, 9999, ARMENIAN, 3, defaultSuffix);
		case 35: return createAdditiveCounter(value, 1, 9999, ARMENIAN, 3, defaultSuffix).toLowerCase();
		case 13: return createCounterStyleFromRange(value, 2534, 2543, true, defaultSuffix);
		case 14:
		case 30: return createCounterStyleFromRange(value, 6112, 6121, true, defaultSuffix);
		case 15: return createCounterStyleFromSymbols(value, "子丑寅卯辰巳午未申酉戌亥", cjkSuffix);
		case 16: return createCounterStyleFromSymbols(value, "甲乙丙丁戊己庚辛壬癸", cjkSuffix);
		case 17:
		case 48: return createCJKCounter(value, "零一二三四五六七八九", CHINESE_INFORMAL_MULTIPLIERS, "負", cjkSuffix, 14);
		case 47: return createCJKCounter(value, "零壹貳參肆伍陸柒捌玖", CHINESE_FORMAL_MULTIPLIERS, "負", cjkSuffix, 15);
		case 42: return createCJKCounter(value, "零一二三四五六七八九", CHINESE_INFORMAL_MULTIPLIERS, "负", cjkSuffix, 14);
		case 41: return createCJKCounter(value, "零壹贰叁肆伍陆柒捌玖", CHINESE_FORMAL_MULTIPLIERS, "负", cjkSuffix, 15);
		case 26: return createCJKCounter(value, "〇一二三四五六七八九", "十百千万", JAPANESE_NEGATIVE, cjkSuffix, 0);
		case 25: return createCJKCounter(value, "零壱弐参四伍六七八九", "拾百千万", JAPANESE_NEGATIVE, cjkSuffix, 7);
		case 31: return createCJKCounter(value, "영일이삼사오육칠팔구", "십백천만", KOREAN_NEGATIVE, koreanSuffix, 7);
		case 33: return createCJKCounter(value, "零一二三四五六七八九", "十百千萬", KOREAN_NEGATIVE, koreanSuffix, 0);
		case 32: return createCJKCounter(value, "零壹貳參四五六七八九", "拾百千", KOREAN_NEGATIVE, koreanSuffix, 7);
		case 18: return createCounterStyleFromRange(value, 2406, 2415, true, defaultSuffix);
		case 20: return createAdditiveCounter(value, 1, 19999, GEORGIAN, 3, defaultSuffix);
		case 21: return createCounterStyleFromRange(value, 2790, 2799, true, defaultSuffix);
		case 22: return createCounterStyleFromRange(value, 2662, 2671, true, defaultSuffix);
		case 52: return createAdditiveCounter(value, 1, 10999, HEBREW, 3, defaultSuffix);
		case 23: return createCounterStyleFromSymbols(value, "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわゐゑをん");
		case 24: return createCounterStyleFromSymbols(value, "いろはにほへとちりぬるをわかよたれそつねならむうゐのおくやまけふこえてあさきゆめみしゑひもせす");
		case 27: return createCounterStyleFromRange(value, 3302, 3311, true, defaultSuffix);
		case 28: return createCounterStyleFromSymbols(value, "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヰヱヲン", cjkSuffix);
		case 29: return createCounterStyleFromSymbols(value, "イロハニホヘトチリヌルヲワカヨタレソツネナラムウヰノオクヤマケフコエテアサキユメミシヱヒモセス", cjkSuffix);
		case 34: return createCounterStyleFromRange(value, 3792, 3801, true, defaultSuffix);
		case 37: return createCounterStyleFromRange(value, 6160, 6169, true, defaultSuffix);
		case 38: return createCounterStyleFromRange(value, 4160, 4169, true, defaultSuffix);
		case 39: return createCounterStyleFromRange(value, 2918, 2927, true, defaultSuffix);
		case 40: return createCounterStyleFromRange(value, 1776, 1785, true, defaultSuffix);
		case 43: return createCounterStyleFromRange(value, 3046, 3055, true, defaultSuffix);
		case 44: return createCounterStyleFromRange(value, 3174, 3183, true, defaultSuffix);
		case 45: return createCounterStyleFromRange(value, 3664, 3673, true, defaultSuffix);
		case 46: return createCounterStyleFromRange(value, 3872, 3881, true, defaultSuffix);
		default: return createCounterStyleFromRange(value, 48, 57, true, defaultSuffix);
	}
};
var display = {
	name: "display",
	initialValue: "inline-block",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		return tokens.filter(isIdentToken).reduce((bit, token) => {
			return bit | parseDisplayValue$1(token.value);
		}, 0);
	}
};
var parseDisplayValue$1 = (display) => {
	switch (display) {
		case "block":
		case "-webkit-box": return 2;
		case "inline": return 4;
		case "run-in": return 8;
		case "flow": return 16;
		case "flow-root": return 32;
		case "table": return 64;
		case "flex":
		case "-webkit-flex": return 128;
		case "grid":
		case "-ms-grid": return 256;
		case "ruby": return 512;
		case "subgrid": return 1024;
		case "list-item": return 2048;
		case "table-row-group": return 4096;
		case "table-header-group": return 8192;
		case "table-footer-group": return 16384;
		case "table-row": return 32768;
		case "table-cell": return 65536;
		case "table-column-group": return 131072;
		case "table-column": return 262144;
		case "table-caption": return 524288;
		case "ruby-base": return 1048576;
		case "ruby-text": return 2097152;
		case "ruby-base-container": return 4194304;
		case "ruby-text-container": return 8388608;
		case "contents": return 16777216;
		case "inline-block": return 33554432;
		case "inline-list-item": return 67108864;
		case "inline-table": return 134217728;
		case "inline-flex": return 268435456;
		case "inline-grid": return 536870912;
	}
	return 0;
};
var float = {
	name: "float",
	initialValue: "none",
	prefix: false,
	type: 2,
	parse: (_context, float) => {
		switch (float) {
			case "left": return 1;
			case "right": return 2;
			case "inline-start": return 3;
			case "inline-end": return 4;
		}
		return 0;
	}
};
var overflow = {
	name: "overflow",
	initialValue: "visible",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		return tokens.filter(isIdentToken).map((overflow) => {
			switch (overflow.value) {
				case "hidden": return 1;
				case "scroll": return 2;
				case "clip": return 3;
				case "auto": return 4;
				default: return 0;
			}
		});
	}
};
var textDecorationColor = {
	name: `text-decoration-color`,
	initialValue: "transparent",
	prefix: false,
	type: 3,
	format: "color"
};
var textDecorationLine = {
	name: "text-decoration-line",
	initialValue: "none",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		return tokens.filter(isIdentToken).map((token) => {
			switch (token.value) {
				case "underline": return 1;
				case "overline": return 2;
				case "line-through": return 3;
				case "none": return 4;
			}
			return 0;
		}).filter((line) => line !== 0);
	}
};
var content = {
	name: "content",
	initialValue: "none",
	type: 1,
	prefix: false,
	parse: (_context, tokens) => {
		if (tokens.length === 0) return [];
		const first = tokens[0];
		if (first && first.type === 20 && first.value === "none") return [];
		return tokens;
	}
};
var quotes = {
	name: "quotes",
	initialValue: "none",
	prefix: true,
	type: 1,
	parse: (_context, tokens) => {
		if (tokens.length === 0) return null;
		const first = tokens[0];
		if (first && first.type === 20 && first.value === "none") return null;
		const quotes = [];
		const filtered = tokens.filter(isStringToken);
		if (filtered.length % 2 !== 0) return null;
		for (let i = 0; i < filtered.length; i += 2) {
			const open = at(filtered, i).value;
			const close = at(filtered, i + 1).value;
			quotes.push({
				open,
				close
			});
		}
		return quotes;
	}
};
var getQuote = (quotes, depth, open) => {
	if (!quotes) return "";
	const quote = quotes[Math.min(depth, quotes.length - 1)];
	if (!quote) return "";
	return open ? quote.open : quote.close;
};
/** Shared counter-ID parsing: returns next number or a fallback default. */
var parseCounterValue = (tokens, defaultNumber) => {
	const entries = [];
	const filtered = tokens.filter(nonWhiteSpace);
	for (let i = 0; i < filtered.length; i++) {
		const counter = filtered[i];
		const next = filtered[i + 1];
		if (counter && counter.type === 20) {
			const num = next && isNumberToken(next) ? next.number : defaultNumber;
			entries.push([counter.value, num]);
		}
	}
	return entries;
};
var counterIncrement = {
	name: "counter-increment",
	initialValue: "none",
	prefix: true,
	type: 1,
	parse: (_context, tokens) => {
		if (tokens.length === 0) return null;
		const first = tokens[0];
		if (first && first.type === 20 && first.value === "none") return null;
		return parseCounterValue(tokens, 1).map(([counter, increment]) => ({
			counter,
			increment
		}));
	}
};
var counterReset = {
	name: "counter-reset",
	initialValue: "none",
	prefix: true,
	type: 1,
	parse: (_context, tokens) => {
		if (tokens.length === 0) return [];
		return parseCounterValue(tokens, 0).filter(([counter]) => counter !== "none").map(([counter, reset]) => ({
			counter,
			reset
		}));
	}
};
var backgroundClip = {
	name: "background-clip",
	initialValue: "border-box",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		return tokens.filter(nonFunctionArgSeparator).map((token) => {
			if (isIdentToken(token)) switch (token.value) {
				case "padding-box": return 1;
				case "content-box": return 2;
				case "text": return 3;
			}
			return 0;
		});
	}
};
var backgroundColor = {
	name: `background-color`,
	initialValue: "transparent",
	prefix: false,
	type: 3,
	format: "color"
};
var parseGradientPosition = (tokens) => {
	const [x, y] = parsePosition(tokens);
	return tokens.length === 1 && y === FIFTY_PERCENT ? [x] : [x, y];
};
var OKLAB = {
	space: "oklab",
	hueMethod: "shorter"
};
var modernColor = ([first]) => first?.type === 18 && (first.name === "color" || first.name === "oklab" || first.name === "oklch" || first.name === "lab" || first.name === "lch");
var parseGradientArgs = (tokens) => {
	const args = parseFunctionArgs(tokens);
	const first = args[0];
	const index = first?.findIndex((token) => isIdentWithValue(token, "in")) ?? -1;
	if (!first || index < 0) return {
		args,
		interpolation: args.some(modernColor) ? OKLAB : void 0
	};
	const hue = first[index + 3];
	const length = hue && isIdentWithValue(hue, "hue") ? 4 : 2;
	const interpolation = parseColorInterpolation(first.splice(index, length));
	if (!first.length) args.shift();
	return {
		args,
		interpolation
	};
};
var stopPosition = (context, token, conic) => {
	if (conic && isAngle(token)) return {
		type: 16,
		number: angle.parse(context, token) / (Math.PI * 2) * 100,
		flags: 4
	};
	return parseOptionalCalcOrLength(token);
};
var parseColorStop = (context, args, conic = false) => {
	const first = at(args, 0);
	if (args.length === 1) {
		const hint = stopPosition(context, first, conic);
		if (hint) return {
			color: 0,
			stop: hint,
			hint: true
		};
	}
	const entry = {
		color: color$1.parse(context, first),
		stop: args[1] ? stopPosition(context, args[1], conic) : null
	};
	if (first.type === 18 && first.name === "oklab") entry.oklab = extractLabComponents(first.values);
	if (first.type === 18 && first.name === "oklch") {
		const [l, c, h, alpha] = extractOkLchComponents(first.values);
		entry.oklab = [...lch2lab([
			l,
			c,
			h
		]), alpha];
	}
	return entry;
};
var appendColorStop = (context, stops, args, conic = false) => {
	const entry = parseColorStop(context, args, conic);
	stops.push(entry);
	if (args[2]) {
		const end = stopPosition(context, args[2], conic);
		if (end) stops.push({
			...entry,
			stop: end
		});
	}
};
var SRGB = {
	space: "srgb",
	hueMethod: "shorter"
};
var interpolateStops = (stops, positions, method) => {
	const result = [];
	const steps = 2 * Math.min(24, Math.floor(2048 / Math.max(1, stops.length - 1)));
	let previousIndex = -1;
	let hint;
	for (let i = 0; i < positions.length; i++) {
		const current = at(positions, i);
		if (at(stops, i).hint) {
			hint = current.stop;
			continue;
		}
		const previous = positions[previousIndex];
		if (previous && current.stop > previous.stop && (hint !== void 0 || method.space !== "srgb")) {
			const span = current.stop - previous.stop;
			const midpoint = hint === void 0 ? .5 : (hint - previous.stop) / span;
			if (midpoint <= 0) result.push({
				stop: previous.stop,
				color: current.color
			});
			else if (midpoint >= 1) result.push({
				stop: current.stop,
				color: previous.color
			});
			else if (steps > 1 && (midpoint !== .5 || method.space !== "srgb")) {
				const sample = createColorInterpolator(at(stops, previousIndex), at(stops, i), method);
				const exponent = Math.log(midpoint) / Math.log(.5);
				for (let j = 1; j < steps; j++) {
					const weight = j / steps;
					const stop = previous.stop + span * (exponent === 1 ? weight : Math.pow(weight, exponent));
					result.push({
						stop,
						color: sample(weight)
					});
				}
			}
		}
		result.push(current);
		previousIndex = i;
		hint = void 0;
	}
	return result;
};
var processColorStops = (stops, lineLength, method = SRGB) => {
	const result = [];
	let previous = 0;
	let interpolate = method.space !== "srgb";
	for (let i = 0; i < stops.length; i++) {
		const { color, stop, hint } = at(stops, i);
		if (hint) interpolate = true;
		if (!stop && i !== 0 && i !== stops.length - 1) continue;
		const position = stop ? getAbsoluteValue(stop, lineLength) : i === 0 ? 0 : lineLength;
		const current = i === 0 ? position : Math.max(previous, position);
		const gap = i - result.length;
		if (gap) {
			const increment = (current - previous) / (gap + 1);
			for (let offset = 1; offset <= gap; offset++) result.push({
				color: at(stops, result.length).color,
				stop: (previous + increment * offset) / lineLength
			});
		}
		result.push({
			color,
			stop: current / lineLength
		});
		previous = current;
	}
	return interpolate ? interpolateStops(stops, result, method) : result;
};
var getAngleFromCorner = (corner, width, height) => {
	const centerX = width / 2;
	const centerY = height / 2;
	const x = getAbsoluteValue(corner[0], width) - centerX;
	const y = centerY - getAbsoluteValue(corner[1], height);
	return (Math.atan2(y, x) + Math.PI * 2) % (Math.PI * 2);
};
var calculateGradientDirection = (angle, width, height) => {
	const radian = typeof angle === "number" ? angle : getAngleFromCorner(angle, width, height);
	const lineLength = Math.abs(width * Math.sin(radian)) + Math.abs(height * Math.cos(radian));
	const halfWidth = width / 2;
	const halfHeight = height / 2;
	const halfLineLength = lineLength / 2;
	const yDiff = Math.sin(radian - Math.PI / 2) * halfLineLength;
	const xDiff = Math.cos(radian - Math.PI / 2) * halfLineLength;
	return [
		lineLength,
		halfWidth - xDiff,
		halfWidth + xDiff,
		halfHeight - yDiff,
		halfHeight + yDiff
	];
};
var distance = (a, b) => Math.sqrt(a * a + b * b);
var findCorner = (width, height, x, y, closest) => {
	return [
		[0, 0],
		[0, height],
		[width, 0],
		[width, height]
	].reduce((stat, corner) => {
		const [cx, cy] = corner;
		const d = distance(x - cx, y - cy);
		if (closest ? d < stat.optimumDistance : d > stat.optimumDistance) return {
			optimumCorner: corner,
			optimumDistance: d
		};
		return stat;
	}, {
		optimumDistance: closest ? Infinity : -Infinity,
		optimumCorner: null
	}).optimumCorner;
};
var calculateRadius = (gradient, x, y, width, height) => {
	let rx = 0;
	let ry = 0;
	switch (gradient.size) {
		case 0:
			if (gradient.shape === 0) rx = ry = Math.min(Math.abs(x), Math.abs(x - width), Math.abs(y), Math.abs(y - height));
			else if (gradient.shape === 1) {
				rx = Math.min(Math.abs(x), Math.abs(x - width));
				ry = Math.min(Math.abs(y), Math.abs(y - height));
			}
			break;
		case 2:
			if (gradient.shape === 0) rx = ry = Math.min(distance(x, y), distance(x, y - height), distance(x - width, y), distance(x - width, y - height));
			else if (gradient.shape === 1) {
				const c = Math.min(Math.abs(y), Math.abs(y - height)) / Math.min(Math.abs(x), Math.abs(x - width));
				const [cx, cy] = findCorner(width, height, x, y, true);
				rx = distance(cx - x, (cy - y) / c);
				ry = c * rx;
			}
			break;
		case 1:
			if (gradient.shape === 0) rx = ry = Math.max(Math.abs(x), Math.abs(x - width), Math.abs(y), Math.abs(y - height));
			else if (gradient.shape === 1) {
				rx = Math.max(Math.abs(x), Math.abs(x - width));
				ry = Math.max(Math.abs(y), Math.abs(y - height));
			}
			break;
		case 3: if (gradient.shape === 0) rx = ry = Math.max(distance(x, y), distance(x, y - height), distance(x - width, y), distance(x - width, y - height));
		else if (gradient.shape === 1) {
			const c = Math.max(Math.abs(y), Math.abs(y - height)) / Math.max(Math.abs(x), Math.abs(x - width));
			const [cx, cy] = findCorner(width, height, x, y, false);
			rx = distance(cx - x, (cy - y) / c);
			ry = c * rx;
		}
	}
	if (Array.isArray(gradient.size)) {
		const size = gradient.size;
		rx = getAbsoluteValue(at(size, 0), width);
		ry = size.length === 2 ? getAbsoluteValue(at(size, 1), height) : rx;
	}
	return [rx, ry];
};
var linearGradient = (context, tokens) => {
	let angle$2 = deg(180);
	const stops = [];
	const { args, interpolation } = parseGradientArgs(tokens);
	args.forEach((arg, i) => {
		if (i === 0) {
			const firstToken = arg[0];
			if (firstToken && firstToken.type === 20 && firstToken.value === "to") {
				angle$2 = parseNamedSide(arg);
				return;
			} else if (firstToken && isAngle(firstToken)) {
				angle$2 = angle.parse(context, firstToken);
				return;
			}
		}
		appendColorStop(context, stops, arg);
	});
	return {
		...interpolation && { interpolation },
		angle: angle$2,
		stops,
		type: 1
	};
};
var prefixLinearGradient = (context, tokens) => {
	let angle$1 = deg(180);
	const stops = [];
	parseFunctionArgs(tokens).forEach((arg, i) => {
		if (i === 0) {
			const firstToken = arg[0];
			if (firstToken && firstToken.type === 20 && [
				"top",
				"left",
				"right",
				"bottom"
			].indexOf(firstToken.value) !== -1) {
				angle$1 = parseNamedSide(arg);
				return;
			} else if (firstToken && isAngle(firstToken)) {
				angle$1 = (angle.parse(context, firstToken) + deg(270)) % deg(360);
				return;
			}
		}
		const colorStop = parseColorStop(context, arg);
		stops.push(colorStop);
	});
	return {
		angle: angle$1,
		stops,
		type: 1
	};
};
var webkitGradient = (context, tokens) => {
	const angle = deg(180);
	const stops = [];
	let type = 1;
	const shape = 0;
	const size = 3;
	const position = [];
	parseFunctionArgs(tokens).forEach((arg, i) => {
		const firstToken = arg[0];
		if (!firstToken) return;
		if (i === 0) {
			if (isIdentToken(firstToken) && firstToken.value === "linear") {
				type = 1;
				return;
			} else if (isIdentToken(firstToken) && firstToken.value === "radial") {
				type = 2;
				return;
			}
		}
		if (firstToken.type === 18) {
			if (firstToken.name === "from") {
				const color = color$1.parse(context, at(firstToken.values, 0));
				stops.push({
					stop: ZERO_LENGTH,
					color
				});
			} else if (firstToken.name === "to") {
				const color = color$1.parse(context, at(firstToken.values, 0));
				stops.push({
					stop: HUNDRED_PERCENT,
					color
				});
			} else if (firstToken.name === "color-stop") {
				const values = firstToken.values.filter(nonFunctionArgSeparator);
				if (values.length === 2) {
					const color = color$1.parse(context, at(values, 1));
					const stop = at(values, 0);
					if (isNumberToken(stop)) stops.push({
						stop: {
							type: 16,
							number: stop.number * 100,
							flags: stop.flags
						},
						color
					});
				}
			}
		}
	});
	return type === 1 ? {
		angle: (angle + deg(180)) % deg(360),
		stops,
		type
	} : {
		size,
		shape,
		stops,
		position,
		type
	};
};
var CLOSEST_SIDE = "closest-side";
var FARTHEST_SIDE = "farthest-side";
var CLOSEST_CORNER = "closest-corner";
var FARTHEST_CORNER = "farthest-corner";
var CIRCLE = "circle";
var ELLIPSE = "ellipse";
var COVER = "cover";
var CONTAIN = "contain";
var radialGradient = (context, tokens) => {
	let shape = 1;
	let size = 3;
	const stops = [];
	let position = [];
	const { args, interpolation } = parseGradientArgs(tokens);
	args.forEach((arg, i) => {
		if (i === 0) {
			for (let j = 0; j < arg.length; j++) {
				const token = arg[j];
				if (isIdentToken(token)) switch (token.value) {
					case CIRCLE:
						shape = 0;
						continue;
					case ELLIPSE:
						shape = 1;
						continue;
					case "at":
						position = parseGradientPosition(arg.slice(j + 1));
						return;
					case CLOSEST_SIDE:
						size = 0;
						continue;
					case COVER:
					case FARTHEST_SIDE:
						size = 1;
						continue;
					case CONTAIN:
					case CLOSEST_CORNER:
						size = 2;
						continue;
					case FARTHEST_CORNER:
						size = 3;
						continue;
				}
				const length = parseOptionalCalcOrLength(token);
				if (!length) {
					if (j === 0) appendColorStop(context, stops, arg);
					return;
				}
				if (!Array.isArray(size)) size = [];
				size.push(length);
			}
			return;
		}
		appendColorStop(context, stops, arg);
	});
	return {
		...interpolation && { interpolation },
		size,
		shape,
		stops,
		position,
		type: 2
	};
};
var prefixRadialGradient = (context, tokens) => {
	let shape = 1;
	let size = 3;
	const stops = [];
	const position = [];
	parseFunctionArgs(tokens).forEach((arg, i) => {
		let isColorStop = true;
		if (i === 0) isColorStop = arg.reduce((acc, token) => {
			if (isIdentToken(token)) switch (token.value) {
				case "center":
					position.push(FIFTY_PERCENT);
					return false;
				case "top":
				case "left":
					position.push(ZERO_LENGTH);
					return false;
				case "right":
				case "bottom":
					position.push(HUNDRED_PERCENT);
					return false;
			}
			else if (isLengthPercentage(token) || isLength(token)) {
				position.push(token);
				return false;
			}
			return acc;
		}, isColorStop);
		else if (i === 1) isColorStop = arg.reduce((acc, token) => {
			if (isIdentToken(token)) switch (token.value) {
				case CIRCLE:
					shape = 0;
					return false;
				case ELLIPSE:
					shape = 1;
					return false;
				case CONTAIN:
				case CLOSEST_SIDE:
					size = 0;
					return false;
				case FARTHEST_SIDE:
					size = 1;
					return false;
				case CLOSEST_CORNER:
					size = 2;
					return false;
				case COVER:
				case FARTHEST_CORNER:
					size = 3;
					return false;
			}
			else if (isLength(token) || isLengthPercentage(token)) {
				if (!Array.isArray(size)) size = [];
				size.push(token);
				return false;
			}
			return acc;
		}, isColorStop);
		if (isColorStop) {
			const colorStop = parseColorStop(context, arg);
			stops.push(colorStop);
		}
	});
	return {
		size,
		shape,
		stops,
		position,
		type: 2
	};
};
var repeatingLinearGradient = (context, tokens) => {
	return {
		...linearGradient(context, tokens),
		type: 3
	};
};
/**
* repeating-radial-gradient shares the radial-gradient grammar exactly; only
* the image type differs, which switches the renderer to periodic stops.
*/
var repeatingRadialGradient = (context, tokens) => {
	return {
		...radialGradient(context, tokens),
		type: 4
	};
};
/**
* conic-gradient( [ from <angle> ]? [ at <position> ]?, <color-stop-list> )
*
* The gradient sweeps clockwise from `from <angle>` (0deg = 12 o'clock)
* around `at <position>` (default: center). The first comma-separated group
* may carry the from/at clauses; every following group is a color stop.
*/
var conicGradient = (context, tokens) => {
	let fromAngle = 0;
	let position = [];
	const stops = [];
	const { args, interpolation } = parseGradientArgs(tokens);
	args.forEach((arg, i) => {
		const first = arg[0];
		if (!first) return;
		if (i === 0 && isIdentToken(first) && (first.value === "at" || first.value === "from")) {
			for (let j = 0; j < arg.length; j++) {
				const token = arg[j];
				if (!isIdentToken(token)) continue;
				const next = arg[j + 1];
				if (token.value === "from" && next && isAngle(next)) fromAngle = angle.parse(context, next);
				if (token.value === "at") position = parseGradientPosition(arg.slice(j + 1));
			}
			return;
		}
		appendColorStop(context, stops, arg, true);
	});
	return {
		...interpolation && { interpolation },
		type: 5,
		angle: fromAngle,
		position,
		stops
	};
};
/**
* repeating-conic-gradient shares the conic-gradient grammar exactly; only
* the image type differs, which switches the renderer to periodic stops
* stacked across the full sweep.
*/
var repeatingConicGradient = (context, tokens) => {
	return {
		...conicGradient(context, tokens),
		type: 6
	};
};
var parseResolution = (token) => {
	if (!token) return 1;
	if (isDimensionToken(token)) {
		if (token.unit === "dppx" || token.unit === "x") return token.number;
		if (token.unit === "dpi") return token.number / 96;
		if (token.unit === "dpcm") return token.number * 2.54 / 96;
	}
	if (isNumberToken(token)) return token.number;
	return 1;
};
/**
* image-set(url(a.png) 1x, url(b.png) 2x)
*
* Browsers keep image-set in the computed value, so the candidate matching
* the current devicePixelRatio is selected here: the smallest resolution >=
* DPR, falling back to the largest candidate below it.
*/
var imageSet = (context, tokens) => {
	const args = parseFunctionArgs(tokens);
	const dpr = context.config.window.devicePixelRatio || 1;
	let chosen;
	for (const arg of args) {
		const first = arg[0];
		if (!first) continue;
		const imageToken = first.type === 0 ? {
			type: 22,
			value: first.value
		} : first;
		if (!isSupportedImage(imageToken)) continue;
		const resolution = parseResolution(arg.find((t) => isDimensionToken(t) || isNumberToken(t)));
		if (!Number.isFinite(resolution) || resolution <= 0) continue;
		if (!chosen || (chosen.resolution < dpr ? resolution > chosen.resolution : resolution >= dpr && resolution < chosen.resolution)) chosen = {
			imageToken,
			resolution
		};
	}
	if (!chosen) return { type: 7 };
	const parsed = image.parse(context, chosen.imageToken);
	if (parsed.type === 0 && chosen.resolution !== 1) parsed.resolution = chosen.resolution;
	return parsed;
};
var isLinearGradient = (background) => {
	return background.type === 1;
};
var isRadialGradient = (background) => {
	return background.type === 2;
};
var isRepeatingLinearGradient = (background) => {
	return background.type === 3;
};
var isRepeatingRadialGradient = (background) => {
	return background.type === 4;
};
var isConicGradient = (background) => {
	return background.type === 5;
};
var isRepeatingConicGradient = (background) => {
	return background.type === 6;
};
var isGradient = (image) => isLinearGradient(image) || isRepeatingLinearGradient(image) || isRadialGradient(image) || isRepeatingRadialGradient(image) || isConicGradient(image) || isRepeatingConicGradient(image);
var image = {
	name: "image",
	parse: (context, value) => {
		if (value.type === 22) {
			const image = {
				url: value.value,
				type: 0
			};
			context.cache.addImage(value.value);
			return image;
		}
		if (value.type === 18) {
			if (!isSupportedImage(value)) throw new Error(`Attempting to parse an unsupported image function "${value.name}"`);
			return SUPPORTED_IMAGE_FUNCTIONS[value.name](context, value.values);
		}
		throw new Error(`Unsupported image type ${value.type}`);
	}
};
function isSupportedImage(value) {
	return value.type === 22 || value.type === 18 && Object.prototype.hasOwnProperty.call(SUPPORTED_IMAGE_FUNCTIONS, value.name);
}
var SUPPORTED_IMAGE_FUNCTIONS = {
	"linear-gradient": linearGradient,
	"-moz-linear-gradient": prefixLinearGradient,
	"-ms-linear-gradient": prefixLinearGradient,
	"-o-linear-gradient": prefixLinearGradient,
	"-webkit-linear-gradient": prefixLinearGradient,
	"radial-gradient": radialGradient,
	"-moz-radial-gradient": prefixRadialGradient,
	"-ms-radial-gradient": prefixRadialGradient,
	"-o-radial-gradient": prefixRadialGradient,
	"-webkit-radial-gradient": prefixRadialGradient,
	"-webkit-gradient": webkitGradient,
	"repeating-linear-gradient": repeatingLinearGradient,
	"-webkit-repeating-linear-gradient": repeatingLinearGradient,
	"-moz-repeating-linear-gradient": repeatingLinearGradient,
	"-ms-repeating-linear-gradient": repeatingLinearGradient,
	"-o-repeating-linear-gradient": repeatingLinearGradient,
	"repeating-radial-gradient": repeatingRadialGradient,
	"-webkit-repeating-radial-gradient": repeatingRadialGradient,
	"-moz-repeating-radial-gradient": repeatingRadialGradient,
	"conic-gradient": conicGradient,
	"-webkit-conic-gradient": conicGradient,
	"-moz-conic-gradient": conicGradient,
	"repeating-conic-gradient": repeatingConicGradient,
	"-webkit-repeating-conic-gradient": repeatingConicGradient,
	"-moz-repeating-conic-gradient": repeatingConicGradient,
	"image-set": imageSet,
	"-webkit-image-set": imageSet
};
var backgroundImage = {
	name: "background-image",
	initialValue: "none",
	type: 1,
	prefix: false,
	skipCache: true,
	parse: (context, tokens) => {
		if (tokens.length === 1 && !isSupportedImage(tokens[0])) return [];
		const layers = [];
		for (const value of tokens) {
			if (!nonFunctionArgSeparator(value)) continue;
			layers.push(isSupportedImage(value) ? image.parse(context, value) : { type: 7 });
		}
		return layers;
	}
};
var backgroundOrigin = {
	name: "background-origin",
	initialValue: "padding-box",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		return tokens.filter(nonFunctionArgSeparator).map((token) => {
			if (isIdentToken(token)) switch (token.value) {
				case "padding-box": return 1;
				case "content-box": return 2;
			}
			return 0;
		});
	}
};
var backgroundPosition = {
	name: "background-position",
	initialValue: "0% 0%",
	type: 1,
	prefix: false,
	parse: (_context, tokens) => parseFunctionArgs(tokens).map(parsePosition)
};
var backgroundRepeat = {
	name: "background-repeat",
	initialValue: "repeat",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		return parseFunctionArgs(tokens).map((values) => values.filter(isIdentToken).map((token) => token.value).join(" ")).map(parseBackgroundRepeat);
	}
};
var parseBackgroundRepeat = (value) => {
	switch (value) {
		case "no-repeat": return 1;
		case "repeat-x":
		case "repeat no-repeat": return 2;
		case "repeat-y":
		case "no-repeat repeat": return 3;
		default: return 0;
	}
};
var backgroundSize = {
	name: "background-size",
	initialValue: "0",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		return parseFunctionArgs(tokens).map((values) => values.map((value) => isBackgroundSizeInfoToken(value) ? value : parseOptionalCalcOrLength(value)).filter((v) => v !== null));
	}
};
var isBackgroundSizeInfoToken = (value) => isIdentToken(value) || isLengthPercentage(value);
var borderColorForSide = (side) => ({
	name: `border-${side}-color`,
	initialValue: "transparent",
	prefix: false,
	type: 3,
	format: "color"
});
var borderTopColor = borderColorForSide("top");
var borderRightColor = borderColorForSide("right");
var borderBottomColor = borderColorForSide("bottom");
var borderLeftColor = borderColorForSide("left");
var borderRadiusForSide = (side) => ({
	name: `border-${side}-radius`,
	initialValue: "0 0",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => parseLengthPercentageTuple(tokens.filter(isLengthPercentage))
});
var borderTopLeftRadius = borderRadiusForSide("top-left");
var borderTopRightRadius = borderRadiusForSide("top-right");
var borderBottomRightRadius = borderRadiusForSide("bottom-right");
var borderBottomLeftRadius = borderRadiusForSide("bottom-left");
var borderStyleForSide = (side) => ({
	name: `border-${side}-style`,
	initialValue: "solid",
	prefix: false,
	type: 2,
	parse: (_context, style) => {
		switch (style) {
			case "none": return 0;
			case "dashed": return 2;
			case "dotted": return 3;
			case "double": return 4;
			case "groove": return 5;
			case "ridge": return 6;
			case "inset": return 7;
			case "outset": return 8;
		}
		return 1;
	}
});
var borderTopStyle = borderStyleForSide("top");
var borderRightStyle = borderStyleForSide("right");
var borderBottomStyle = borderStyleForSide("bottom");
var borderLeftStyle = borderStyleForSide("left");
var borderWidthForSide = (side) => ({
	name: `border-${side}-width`,
	initialValue: "0",
	type: 0,
	prefix: false,
	parse: (_context, token) => {
		if (isDimensionToken(token)) return token.number;
		return 0;
	}
});
var borderTopWidth = borderWidthForSide("top");
var borderRightWidth = borderWidthForSide("right");
var borderBottomWidth = borderWidthForSide("bottom");
var borderLeftWidth = borderWidthForSide("left");
var NONE = { type: 0 };
/**
* Parse a shape-radius token: <length-percentage> | closest-side | farthest-side.
* Defaults to 'closest-side' when no tokens are provided.
*/
var parseShapeRadius = (tokens) => {
	const [first] = tokens;
	if (!first) return "closest-side";
	if (isIdentToken(first)) return first.value === "farthest-side" ? "farthest-side" : "closest-side";
	return parseOptionalCalcOrLength(first) ?? "closest-side";
};
/**
* inset( <length-percentage>{1,4} [ round <'border-radius'> ]? )
* The 1-4 shorthand follows the same expansion as margin/padding:
*   1 value  → all four sides
*   2 values → top/bottom | left/right
*   3 values → top | left/right | bottom
*   4 values → top | right | bottom | left
* The optional `round` clause (border-radius) is parsed but ignored.
*/
var parseInset = (values) => {
	const lengths = [];
	for (const token of values) {
		if (token.type === 31) continue;
		if (isIdentToken(token) && token.value === "round") break;
		const length = parseOptionalCalcOrLength(token);
		if (length) lengths.push(length);
	}
	const v0 = lengths[0] ?? ZERO_LENGTH;
	const v1 = lengths[1] ?? v0;
	return {
		type: 1,
		top: v0,
		right: v1,
		bottom: lengths[2] ?? v0,
		left: lengths[3] ?? v1
	};
};
/**
* circle( [ <shape-radius> ]? [ at <position> ]? )
*/
var parseCircle = (values) => {
	const nonWs = values.filter(nonWhiteSpace);
	const atIdx = nonWs.findIndex((t) => isIdentWithValue(t, "at"));
	const radiusTokens = atIdx === -1 ? nonWs : nonWs.slice(0, atIdx);
	const [cx, cy] = parsePosition(atIdx === -1 ? [] : nonWs.slice(atIdx + 1));
	return {
		type: 2,
		radius: parseShapeRadius(radiusTokens),
		cx,
		cy
	};
};
/**
* ellipse( [ <shape-radius>{2} ]? [ at <position> ]? )
*/
var parseEllipse = (values) => {
	const nonWs = values.filter(nonWhiteSpace);
	const atIdx = nonWs.findIndex((t) => isIdentWithValue(t, "at"));
	const radiusTokens = atIdx === -1 ? nonWs : nonWs.slice(0, atIdx);
	const [cx, cy] = parsePosition(atIdx === -1 ? [] : nonWs.slice(atIdx + 1));
	return {
		type: 3,
		rx: parseShapeRadius(radiusTokens.slice(0, 1)),
		ry: parseShapeRadius(radiusTokens.slice(1, 2)),
		cx,
		cy
	};
};
/**
* polygon( [ <fill-rule>, ]? [ <length-percentage> <length-percentage> ]# )
* Each comma-separated group defines one vertex (x y).
* A leading fill-rule keyword (nonzero/evenodd) is skipped.
*/
var parsePolygon = (values) => {
	const args = parseFunctionArgs(values);
	const points = [];
	for (const arg of args) {
		if (arg.length === 1 && arg[0] && isIdentToken(arg[0])) continue;
		const x = arg[0] && parseOptionalCalcOrLength(arg[0]);
		const y = arg[1] && parseOptionalCalcOrLength(arg[1]);
		if (x && y) points.push([x, y]);
	}
	return {
		type: 4,
		points
	};
};
/**
* path( [ <fill-rule>, ]? <string> )
* The string value is the SVG path data (coordinates in the element's local space).
*/
var parsePath = (values) => {
	const stringToken = values.find((t) => t.type === 0);
	if (!stringToken) return NONE;
	return {
		type: 5,
		d: stringToken.value
	};
};
/**
* xywh( <length-percentage>{2} <length-percentage>{2} [ round <'border-radius'> ]? )
* Values are x, y, width, height in that order. All four are required for a
* valid shape; anything else falls back to NONE.
*/
var parseXywh = (values) => {
	const lengths = [];
	for (const token of values) {
		if (token.type === 31) continue;
		if (isIdentToken(token) && token.value === "round") break;
		const length = parseOptionalCalcOrLength(token);
		if (length) lengths.push(length);
	}
	if (lengths.length < 4) return NONE;
	return {
		type: 6,
		x: at(lengths, 0),
		y: at(lengths, 1),
		width: at(lengths, 2),
		height: at(lengths, 3)
	};
};
/**
* rect( [ <length-percentage> | auto ]{4} [ round <'border-radius'> ]? )
* Distances from the top/right/bottom/left edges — the same shape as inset,
* except `auto` means zero inset for top/left and full extent for
* right/bottom. Expressed as an InsetClipPath, so it reuses the inset
* renderer untouched.
*/
var parseRect = (values) => {
	const lengths = [];
	for (const token of values) {
		if (token.type === 31) continue;
		if (isIdentToken(token)) {
			if (token.value === "round") break;
			if (token.value === "auto") {
				lengths.push("auto");
				continue;
			}
			return NONE;
		}
		const length = parseOptionalCalcOrLength(token);
		if (length) lengths.push(length);
	}
	if (lengths.length !== 4) return NONE;
	const resolve = (value, edge) => {
		if (value !== "auto") return value;
		return edge === "top" || edge === "left" ? ZERO_LENGTH : HUNDRED_PERCENT;
	};
	return {
		type: 1,
		fromOrigin: true,
		top: resolve(at(lengths, 0), "top"),
		right: resolve(at(lengths, 1), "right"),
		bottom: resolve(at(lengths, 2), "bottom"),
		left: resolve(at(lengths, 3), "left")
	};
};
var parseShape = (token) => {
	if (token.type !== 18) return NONE;
	switch (token.name) {
		case "inset": return parseInset(token.values);
		case "circle": return parseCircle(token.values);
		case "ellipse": return parseEllipse(token.values);
		case "polygon": return parsePolygon(token.values);
		case "path": return parsePath(token.values);
		case "xywh": return parseXywh(token.values);
		case "rect": return parseRect(token.values);
		default: return NONE;
	}
};
var clipPath = {
	name: "clip-path",
	initialValue: "none",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		let box;
		let shape;
		for (const token of tokens) {
			if (token.type === 31) continue;
			if (isIdentToken(token) && (token.value === "content-box" || token.value === "padding-box" || token.value === "border-box")) box = token.value;
			else shape = parseShape(token);
		}
		if (!box) return shape ?? NONE;
		if (shape?.type === 0) return NONE;
		return {
			...shape ?? parseInset([]),
			box
		};
	}
};
var color = {
	name: `color`,
	initialValue: "transparent",
	prefix: false,
	type: 3,
	format: "color"
};
var direction = {
	name: "direction",
	initialValue: "ltr",
	prefix: false,
	type: 2,
	parse: (_context, direction) => {
		switch (direction) {
			case "rtl": return 1;
			default: return 0;
		}
	}
};
var fontFamily = {
	name: `font-family`,
	initialValue: "",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		const accumulator = [];
		const results = [];
		const quoted = [];
		let isQuoted = false;
		tokens.forEach((token) => {
			switch (token.type) {
				case 20:
					accumulator.push(token.value);
					break;
				case 0:
					isQuoted = true;
					accumulator.push(token.value);
					break;
				case 17:
					accumulator.push(token.number.toString());
					break;
				case 4:
					results.push(accumulator.join(" "));
					quoted.push(isQuoted);
					isQuoted = false;
					accumulator.length = 0;
			}
		});
		if (accumulator.length) {
			results.push(accumulator.join(" "));
			quoted.push(isQuoted);
		}
		return results.map((result, index) => quoted[index] || result.indexOf(" ") !== -1 ? `'${result.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\a ").replace(/\r/g, "\\d ").replace(/\f/g, "\\c ")}'` : result);
	}
};
var fontSize = {
	name: `font-size`,
	initialValue: "0",
	prefix: false,
	type: 3,
	format: "length"
};
var letterSpacing = {
	name: "letter-spacing",
	initialValue: "0",
	prefix: false,
	type: 0,
	parse: (_context, token) => {
		if (token.type === 20 && token.value === "normal") return 0;
		if (token.type === 17) return token.number;
		if (token.type === 15) return token.number;
		return 0;
	}
};
var lineBreak = {
	name: "line-break",
	initialValue: "normal",
	prefix: false,
	type: 2,
	parse: (_context, lineBreak) => {
		switch (lineBreak) {
			case "strict": return "strict";
			default: return "normal";
		}
	}
};
var lineHeight = {
	name: "line-height",
	initialValue: "normal",
	prefix: false,
	type: 4
};
var computeLineHeight = (token, fontSize) => {
	if (isIdentToken(token) && token.value === "normal") return 1.2 * fontSize;
	else if (token.type === 17) return fontSize * token.number;
	else if (isLengthPercentage(token)) return getAbsoluteValue(token, fontSize);
	return fontSize;
};
var listStyleImage = {
	name: "list-style-image",
	initialValue: "none",
	type: 0,
	prefix: false,
	skipCache: true,
	parse: (context, token) => {
		if (token.type === 20 && token.value === "none") return null;
		if (!isSupportedImage(token)) return null;
		return image.parse(context, token);
	}
};
var listStylePosition = {
	name: "list-style-position",
	initialValue: "outside",
	prefix: false,
	type: 2,
	parse: (_context, position) => {
		switch (position) {
			case "inside": return 0;
			default: return 1;
		}
	}
};
var marginForSide = (side) => ({
	name: `margin-${side}`,
	initialValue: "0",
	prefix: false,
	type: 4
});
var marginTop = marginForSide("top");
var marginRight = marginForSide("right");
var marginBottom = marginForSide("bottom");
var marginLeft = marginForSide("left");
var overflowWrap = {
	name: "overflow-wrap",
	initialValue: "normal",
	prefix: false,
	type: 2,
	parse: (_context, overflow) => {
		switch (overflow) {
			case "break-word": return "break-word";
			default: return "normal";
		}
	}
};
var paddingForSide = (side) => ({
	name: `padding-${side}`,
	initialValue: "0",
	prefix: false,
	type: 3,
	format: "length-percentage"
});
var paddingTop = paddingForSide("top");
var paddingRight = paddingForSide("right");
var paddingBottom = paddingForSide("bottom");
var paddingLeft = paddingForSide("left");
var textAlign = {
	name: "text-align",
	initialValue: "left",
	prefix: false,
	type: 2,
	parse: (_context, textAlign) => {
		switch (textAlign) {
			case "right": return 2;
			case "center":
			case "justify": return 1;
			default: return 0;
		}
	}
};
var position = {
	name: "position",
	initialValue: "static",
	prefix: false,
	type: 2,
	parse: (_context, position) => {
		switch (position) {
			case "relative": return 1;
			case "absolute": return 2;
			case "fixed": return 3;
			case "sticky": return 4;
		}
		return 0;
	}
};
var textShadow = {
	name: "text-shadow",
	initialValue: "none",
	type: 1,
	prefix: false,
	parse: (context, tokens) => {
		if (tokens.length === 1 && isIdentWithValue(at(tokens, 0), "none")) return [];
		return parseFunctionArgs(tokens).map((values) => {
			const shadow = {
				color: 0,
				offsetX: ZERO_LENGTH,
				offsetY: ZERO_LENGTH,
				blur: ZERO_LENGTH
			};
			let c = 0;
			for (let i = 0; i < values.length; i++) {
				const token = values[i];
				if (!token) continue;
				if (isLength(token)) {
					if (c === 0) shadow.offsetX = token;
					else if (c === 1) shadow.offsetY = token;
					else shadow.blur = token;
					c++;
				} else shadow.color = color$1.parse(context, token);
			}
			return shadow;
		});
	}
};
var textTransform = {
	name: "text-transform",
	initialValue: "none",
	prefix: false,
	type: 2,
	parse: (_context, textTransform) => {
		switch (textTransform.split(" ", 1)[0]) {
			case "uppercase": return 2;
			case "lowercase": return 1;
			case "capitalize": return 3;
		}
		return 0;
	}
};
var transform$1 = {
	name: "transform",
	initialValue: "none",
	prefix: true,
	type: 0,
	parse: (_context, token) => {
		if (token.type === 20 && token.value === "none") return null;
		if (token.type === 18) {
			const transformFunction = SUPPORTED_TRANSFORM_FUNCTIONS[token.name];
			if (typeof transformFunction === "undefined") throw new Error(`Attempting to parse an unsupported transform function "${token.name}"`);
			return transformFunction(_context, token.values);
		}
		return null;
	}
};
var matrix = (_context, args) => {
	const values = args.filter((arg) => arg.type === 17).map((arg) => arg.number);
	return values.length === 6 ? values : null;
};
var matrix3d = (_context, args) => {
	const values = args.filter((arg) => arg.type === 17).map((arg) => arg.number);
	if (values.length !== 16) return null;
	return [
		at(values, 0),
		at(values, 1),
		at(values, 4),
		at(values, 5),
		at(values, 12),
		at(values, 13)
	];
};
var rotate$1 = (context, args) => {
	if (args.length !== 1) return null;
	const arg = at(args, 0);
	let radians = 0;
	if (arg.type === 17 && arg.number === 0) radians = 0;
	else if (arg.type === 15) radians = angle.parse(context, arg);
	else return null;
	const cos = Math.cos(radians);
	const sin = Math.sin(radians);
	return [
		cos,
		sin,
		-sin,
		cos,
		0,
		0
	];
};
var SUPPORTED_TRANSFORM_FUNCTIONS = {
	matrix,
	matrix3d,
	rotate: rotate$1
};
var transformOrigin = {
	name: "transform-origin",
	initialValue: "50% 50%",
	prefix: true,
	type: 1,
	parse: (_context, tokens) => parsePosition(tokens)
};
var rotate = {
	name: "rotate",
	initialValue: "none",
	prefix: false,
	type: 1,
	parse: (context, tokens) => {
		const values = tokens.filter(nonWhiteSpace);
		const rotation = values.pop();
		if (!rotation) return null;
		let sign = 1;
		if (values.length === 3) {
			const [x, y, z] = values;
			if (!x || !y || !z || !isNumberToken(x) || !isNumberToken(y) || !isNumberToken(z) || x.number !== 0 || y.number !== 0 || z.number === 0) return null;
			sign = Math.sign(z.number);
		} else if (values.length && (values.length !== 1 || !isIdentWithValue(values[0], "z"))) return null;
		if (isNumberToken(rotation) && rotation.number === 0) return 0;
		return rotation.type === 15 ? sign * angle.parse(context, rotation) * 180 / Math.PI : null;
	}
};
var visibility = {
	name: "visibility",
	initialValue: "none",
	prefix: false,
	type: 2,
	parse: (_context, visibility) => {
		switch (visibility) {
			case "hidden": return 1;
			case "collapse": return 2;
			default: return 0;
		}
	}
};
var wordBreak = {
	name: "word-break",
	initialValue: "normal",
	prefix: false,
	type: 2,
	parse: (_context, wordBreak) => {
		switch (wordBreak) {
			case "break-all": return "break-all";
			case "keep-all": return "keep-all";
			default: return "normal";
		}
	}
};
var whiteSpace = {
	name: "white-space",
	initialValue: "normal",
	prefix: false,
	type: 2,
	parse: (_context, value) => {
		if (value.endsWith(" nowrap")) return "nowrap";
		switch (value) {
			case "pre": return "pre";
			case "nowrap": return "nowrap";
			case "pre-wrap": return "pre-wrap";
			case "pre-line": return "pre-line";
			default: return "normal";
		}
	}
};
var isVerticalWritingMode = (writingMode) => writingMode !== 0;
var isSidewaysWritingMode = (writingMode) => writingMode === 3 || writingMode === 4;
var writingMode = {
	name: "writing-mode",
	initialValue: "horizontal-tb",
	prefix: false,
	type: 2,
	parse: (_context, writingMode) => {
		switch (writingMode) {
			case "vertical-rl": return 1;
			case "vertical-lr": return 2;
			case "sideways-rl": return 3;
			case "sideways-lr": return 4;
			default: return 0;
		}
	}
};
var zIndex = {
	name: "z-index",
	initialValue: "auto",
	prefix: false,
	type: 0,
	parse: (_context, token) => {
		if (token.type === 20) return {
			auto: true,
			order: 0
		};
		if (isNumberToken(token)) return {
			auto: false,
			order: token.number
		};
		throw new Error(`Invalid z-index number parsed`);
	}
};
/**
* Generic LRU (Least-Recently-Used) wrapper over a native `Map`.
*
* Both the CSS parse cache and the background pattern cache implement the
* same LRU eviction pattern using Map's insertion-order guarantee.  This
* tiny utility centralises that logic so it can be reused without
* duplication.
*
* Usage:
* ```ts
* const cache = new LRUMap<string, CanvasPattern>(50);
* const entry = cache.get(key); // promotes if found, returns undefined otherwise
* cache.set(key, value);         // evicts oldest entry when at capacity
* ```
*/
var LRUMap = class {
	maxSize;
	_map = /* @__PURE__ */ new Map();
	newest;
	constructor(maxSize) {
		this.maxSize = maxSize;
	}
	/**
	* Get a value by key.
	* On cache hit the entry is promoted to the end of the Map (most-recently-used).
	* Returns `undefined` on miss.
	*/
	get(key) {
		const value = this._map.get(key);
		if (key !== this.newest && (value !== void 0 || this._map.has(key))) {
			this._map.delete(key);
			this._map.set(key, value);
			this.newest = key;
		}
		return value;
	}
	/**
	* Insert or update a key-value pair.
	* If the key already exists it is moved to MRU position.  If the map is
	* at capacity the least-recently-used entry (oldest insertion order) is
	* evicted before inserting.
	*/
	set(key, value) {
		if (!this._map.delete(key) && this._map.size >= this.maxSize) {
			const oldest = this._map.keys().next();
			if (!oldest.done) this._map.delete(oldest.value);
		}
		this._map.set(key, value);
		this.newest = key;
	}
	/** Current number of entries. */
	get size() {
		return this._map.size;
	}
	/** Remove all entries. */
	clear() {
		this._map.clear();
		this.newest = void 0;
	}
};
var time = {
	name: "time",
	parse: (_context, value) => {
		if (value.type === 15) switch (value.unit.toLowerCase()) {
			case "s": return 1e3 * value.number;
			case "ms": return value.number;
		}
		throw new Error(`Unsupported time type`);
	}
};
var opacity = {
	name: "opacity",
	initialValue: "1",
	type: 0,
	prefix: false,
	parse: (_context, token) => {
		if (isNumberToken(token)) return token.number;
		return 1;
	}
};
var textDecorationStyle = {
	name: "text-decoration-style",
	initialValue: "solid",
	prefix: false,
	type: 2,
	parse: (_context, style) => {
		switch (style) {
			case "double": return 1;
			case "dotted": return 2;
			case "dashed": return 3;
			case "wavy": return 4;
			default: return 0;
		}
	}
};
var textDecorationThickness = {
	name: "text-decoration-thickness",
	initialValue: "auto",
	prefix: false,
	type: 0,
	parse: (_context, token) => {
		if (isIdentToken(token)) switch (token.value) {
			case "auto": return "auto";
			case "from-font": return "from-font";
		}
		if (isDimensionToken(token)) return token.number;
		return "auto";
	}
};
var textUnderlineOffset = {
	name: "text-underline-offset",
	initialValue: "auto",
	prefix: false,
	type: 0,
	parse: (_context, token) => {
		if (isIdentToken(token)) {
			if (token.value === "auto") return "auto";
		}
		if (isDimensionToken(token)) return token.number;
		return "auto";
	}
};
var fontWeight = {
	name: "font-weight",
	initialValue: "normal",
	type: 0,
	prefix: false,
	parse: (_context, token) => {
		if (isNumberToken(token)) return token.number;
		if (isIdentToken(token)) switch (token.value) {
			case "bold": return 700;
			default: return 400;
		}
		return 400;
	}
};
var fontVariant = {
	name: "font-variant",
	initialValue: "none",
	type: 1,
	prefix: false,
	parse: (_context, tokens) => {
		return tokens.filter(isIdentToken).map((token) => token.value);
	}
};
var fontStyle = {
	name: "font-style",
	initialValue: "normal",
	prefix: false,
	type: 2,
	parse: (_context, value) => {
		if (value.startsWith("oblique ")) return "oblique";
		switch (value) {
			case "oblique": return "oblique";
			case "italic": return "italic";
			default: return "normal";
		}
	}
};
var animationDuration = {
	name: "animationDuration",
	initialValue: "0s",
	prefix: false,
	type: 1,
	parse: (context, tokens) => {
		return tokens.filter(isDimensionToken).map((token) => time.parse(context, token));
	}
};
var boxShadow = {
	name: "box-shadow",
	initialValue: "none",
	type: 1,
	prefix: false,
	parse: (context, tokens) => {
		if (tokens.length === 1 && isIdentWithValue(at(tokens, 0), "none")) return [];
		return parseFunctionArgs(tokens).map((values) => {
			const shadow = {
				color: 255,
				offsetX: ZERO_LENGTH,
				offsetY: ZERO_LENGTH,
				blur: ZERO_LENGTH,
				spread: ZERO_LENGTH,
				inset: false
			};
			let c = 0;
			for (let i = 0; i < values.length; i++) {
				const token = values[i];
				if (!token) continue;
				if (isIdentWithValue(token, "inset")) shadow.inset = true;
				else if (isLength(token)) {
					if (c === 0) shadow.offsetX = token;
					else if (c === 1) shadow.offsetY = token;
					else if (c === 2) shadow.blur = token;
					else shadow.spread = token;
					c++;
				} else shadow.color = color$1.parse(context, token);
			}
			return shadow;
		});
	}
};
var paintOrder$1 = {
	name: "paint-order",
	initialValue: "normal",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		const DEFAULT_VALUE = [
			0,
			1,
			2
		];
		const layers = [];
		tokens.filter(isIdentToken).forEach((token) => {
			switch (token.value) {
				case "stroke":
					layers.push(1);
					break;
				case "fill":
					layers.push(0);
					break;
				case "markers": layers.push(2);
			}
		});
		DEFAULT_VALUE.forEach((value) => {
			if (layers.indexOf(value) === -1) layers.push(value);
		});
		return layers;
	}
};
var webkitTextStrokeColor = {
	name: `-webkit-text-stroke-color`,
	initialValue: "currentcolor",
	prefix: false,
	type: 3,
	format: "color"
};
var webkitTextStrokeWidth = {
	name: `-webkit-text-stroke-width`,
	initialValue: "0",
	type: 0,
	prefix: false,
	parse: (_context, token) => {
		if (isDimensionToken(token)) return token.number;
		return 0;
	}
};
/**
* -webkit-line-clamp property descriptor
* Used with display: -webkit-box and -webkit-box-orient: vertical
* to limit text to a specific number of lines
*/
var webkitLineClamp = {
	name: "-webkit-line-clamp",
	initialValue: "none",
	prefix: true,
	type: 0,
	parse: (_context, token) => {
		if (token.type === 20 && token.value === "none") return 0;
		if (token.type === 17) return Math.max(0, Math.floor(token.number));
		return 0;
	}
};
var objectFit = {
	name: "object-fit",
	initialValue: "fill",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		return tokens.filter(isIdentToken).reduce((bit, token) => {
			return bit | parseDisplayValue(token.value);
		}, 0);
	}
};
var parseDisplayValue = (display) => {
	switch (display) {
		case "contain": return 2;
		case "cover": return 4;
		case "none": return 8;
		case "scale-down": return 16;
	}
	return 0;
};
var textOverflow = {
	name: "text-overflow",
	initialValue: "clip",
	prefix: false,
	type: 2,
	parse: (_context, textOverflow) => {
		switch (textOverflow) {
			case "clip ellipsis":
			case "ellipsis ellipsis":
			case "ellipsis": return 1;
			default: return 0;
		}
	}
};
var imageRendering = {
	name: "image-rendering",
	initialValue: "auto",
	prefix: false,
	type: 2,
	parse: (_context, value) => {
		switch (value.toLowerCase()) {
			case "crisp-edges":
			case "-webkit-crisp-edges":
			case "-moz-crisp-edges": return 1;
			case "pixelated":
			case "-webkit-optimize-contrast": return 2;
			case "smooth":
			case "high-quality": return 3;
			default: return 0;
		}
	}
};
var MIX_BLEND_MODE$1 = {
	NORMAL: "normal",
	MULTIPLY: "multiply",
	SCREEN: "screen",
	OVERLAY: "overlay",
	DARKEN: "darken",
	LIGHTEN: "lighten",
	COLOR_DODGE: "color-dodge",
	COLOR_BURN: "color-burn",
	HARD_LIGHT: "hard-light",
	SOFT_LIGHT: "soft-light",
	DIFFERENCE: "difference",
	EXCLUSION: "exclusion",
	HUE: "hue",
	SATURATION: "saturation",
	COLOR: "color",
	LUMINOSITY: "luminosity"
};
var VALID_VALUES$1 = new Set(Object.values(MIX_BLEND_MODE$1));
var mixBlendMode = {
	name: "mix-blend-mode",
	initialValue: "normal",
	type: 2,
	prefix: false,
	parse: (_context, token) => {
		return VALID_VALUES$1.has(token) ? token : MIX_BLEND_MODE$1.NORMAL;
	}
};
var filter = {
	name: "filter",
	initialValue: "none",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		if (tokens.length === 1) {
			const first = at(tokens, 0);
			if (first.type === 20 && first.value === "none") return null;
		}
		const parts = [];
		for (const token of tokens) {
			if (token.type === 22) {
				parts.push(`url("${token.value}")`);
				continue;
			}
			if (token.type === 18) {
				const fn = token;
				const renderedArgs = renderFilterArgs(fn.values);
				switch (fn.name) {
					case "blur":
						parts.push(`blur(${renderedArgs})`);
						break;
					case "brightness":
					case "contrast":
					case "invert":
					case "opacity":
					case "saturate":
					case "sepia":
						parts.push(`${fn.name}(${renderedArgs})`);
						break;
					case "grayscale":
						parts.push(`grayscale(${renderedArgs})`);
						break;
					case "hue-rotate":
						parts.push(`hue-rotate(${renderedArgs})`);
						break;
					case "drop-shadow":
						parts.push(`drop-shadow(${renderedArgs})`);
						break;
					default: parts.push(`${fn.name}(${renderedArgs})`);
				}
			}
		}
		return parts.length > 0 ? parts.join(" ") : null;
	}
};
/**
* Render filter function arguments back into a CSS string suitable for Canvas API.
* Canvas 2D `ctx.filter` accepts the same CSS filter function strings.
*/
var renderFilterArgs = (values) => {
	const parts = [];
	for (const v of values) {
		if (v.type === 31) {
			parts.push(" ");
			continue;
		}
		if (v.type === 18) parts.push(`${v.name}(${renderFilterArgs(v.values)})`);
		else if (v.type === 4) parts.push(",");
		else if (v.type === 6) parts.push(v.value);
		else if (v.type === 15) parts.push(`${v.number}${v.unit}`);
		else if (v.type === 17) parts.push(`${v.number}`);
		else if (v.type === 16) parts.push(`${v.number}%`);
		else if (v.type === 20) parts.push(v.value);
		else if (v.type === 5) parts.push(`#${v.value}`);
	}
	return parts.join("").trim();
};
var fontVariantLigatures = {
	name: "font-variant-ligatures",
	initialValue: "normal",
	prefix: false,
	type: 2,
	parse: (_context, value) => {
		switch (value) {
			case "none": return 1;
			case "common-ligatures": return 2;
			case "no-common-ligatures": return 3;
			case "discretionary-ligatures": return 4;
			case "no-discretionary-ligatures": return 5;
			case "historical-ligatures": return 6;
			case "no-historical-ligatures": return 7;
			case "contextual": return 8;
			case "no-contextual": return 9;
			default: return 0;
		}
	}
};
var zoom = {
	name: "zoom",
	initialValue: "1",
	type: 0,
	prefix: false,
	parse: (_context, token) => {
		if (token.type === 16) return Math.max(0, token.number / 100);
		if (token.type === 17) return Math.max(0, token.number);
		return 1;
	}
};
var objectPosition = {
	name: "object-position",
	initialValue: "50% 50%",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => parsePosition(tokens)
};
var VALID_VALUES = new Set(Object.values({
	NORMAL: "normal",
	MULTIPLY: "multiply",
	SCREEN: "screen",
	OVERLAY: "overlay",
	DARKEN: "darken",
	LIGHTEN: "lighten",
	COLOR_DODGE: "color-dodge",
	COLOR_BURN: "color-burn",
	HARD_LIGHT: "hard-light",
	SOFT_LIGHT: "soft-light",
	DIFFERENCE: "difference",
	EXCLUSION: "exclusion",
	HUE: "hue",
	SATURATION: "saturation",
	COLOR: "color",
	LUMINOSITY: "luminosity"
}));
var backgroundBlendMode = {
	name: "background-blend-mode",
	initialValue: "normal",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		const modes = [];
		const filtered = tokens.filter(nonFunctionArgSeparator);
		for (const token of filtered) if (isIdentToken(token)) {
			if (VALID_VALUES.has(token.value)) modes.push(token.value);
		}
		return modes.length > 0 ? modes : ["normal"];
	}
};
var borderImageSource = {
	name: "border-image-source",
	initialValue: "none",
	prefix: false,
	type: 1,
	skipCache: true,
	parse: (context, tokens) => {
		if (tokens.length === 0) return null;
		const filtered = tokens.filter((t) => nonFunctionArgSeparator(t) && isSupportedImage(t));
		if (filtered.length === 0) return null;
		return image.parse(context, at(filtered, 0));
	}
};
var expandBorderSides = (sides) => {
	const top = at(sides, 0);
	const right = sides[1] ?? top;
	return [
		top,
		right,
		sides[2] ?? top,
		sides[3] ?? right
	];
};
var parseSide = (token) => {
	if (isIdentToken(token) && token.value === "auto") return { kind: "auto" };
	if (token.type === 17) return {
		kind: "number",
		value: token.number
	};
	if (token.type === 15 && token.unit === "px") return {
		kind: "length",
		value: token.number
	};
	if (token.type === 16) return {
		kind: "percentage",
		value: token.number
	};
	return null;
};
var parseSides = (tokens) => {
	const sides = [];
	for (const token of tokens) {
		if (token.type === 31) continue;
		const side = parseSide(token);
		if (!side) return null;
		sides.push(side);
	}
	if (sides.length === 0 || sides.length > 4) return null;
	return expandBorderSides(sides);
};
/**
* border-image-width controls the width of the nine-slice border areas.
* `auto` (the intrinsic slice width, falling back to the border width),
* numbers (multiples of the border width), lengths and percentages
* of the border image area are resolved at render time.
*/
var borderImageWidth = {
	name: "border-image-width",
	initialValue: "1",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		const sides = parseSides(tokens);
		const auto = { kind: "auto" };
		return sides ? {
			top: sides[0],
			right: sides[1],
			bottom: sides[2],
			left: sides[3]
		} : {
			top: auto,
			right: auto,
			bottom: auto,
			left: auto
		};
	}
};
/**
* border-image-outset pushes the border image area outside the border box.
* Only lengths and numbers (multiples of the border width) are valid here.
*/
var borderImageOutset = {
	name: "border-image-outset",
	initialValue: "0px",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		const sides = parseSides(tokens);
		const zero = {
			kind: "length",
			value: 0
		};
		return sides ? {
			top: sides[0],
			right: sides[1],
			bottom: sides[2],
			left: sides[3]
		} : {
			top: zero,
			right: zero,
			bottom: zero,
			left: zero
		};
	}
};
var borderImageSlice = {
	name: "border-image-slice",
	initialValue: "100%",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		const values = [];
		const units = [];
		let fill = false;
		for (const token of tokens) {
			if (isIdentToken(token) && token.value === "fill") fill = true;
			if (token.type === 17 || token.type === 16) {
				values.push(token.number);
				units.push(token.type === 17 ? "number" : "percent");
			}
		}
		const [top, right, bottom, left] = expandBorderSides(values.length ? values : [100]);
		const unit = units[0] ?? "percent";
		const slice = {
			top,
			right,
			bottom,
			left,
			fill,
			unit
		};
		if (units.some((u) => u !== unit)) slice.units = expandBorderSides(units);
		return slice;
	}
};
var parseRepeatValue = (value) => {
	switch (value) {
		case "repeat": return 1;
		case "round": return 2;
		case "space": return 3;
		default: return 0;
	}
};
var borderImageRepeat = {
	name: "border-image-repeat",
	initialValue: "stretch",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		const filtered = tokens.filter(nonWhiteSpace);
		const values = [];
		for (const token of filtered) if (isIdentToken(token)) values.push(parseRepeatValue(token.value));
		const horizontal = values[0] ?? 0;
		return {
			horizontal,
			vertical: values[1] ?? horizontal
		};
	}
};
var boxDecorationBreak = {
	name: "box-decoration-break",
	initialValue: "slice",
	prefix: false,
	type: 2,
	parse: (_context, token) => {
		switch (token) {
			case "clone": return 1;
			default: return 0;
		}
	}
};
var accentColor = {
	name: "accent-color",
	initialValue: "auto",
	prefix: false,
	type: 0,
	parse: (context, token) => {
		if (isIdentToken(token) && token.value === "auto") return null;
		return color$1.parse(context, token);
	}
};
var webkitTextFillColor = {
	name: "-webkit-text-fill-color",
	initialValue: "currentcolor",
	prefix: true,
	type: 0,
	parse: (context, token) => {
		if (isIdentToken(token) && token.value === "currentcolor") return null;
		return color$1.parse(context, token);
	}
};
var isolation = {
	name: "isolation",
	initialValue: "auto",
	prefix: false,
	type: 2,
	parse: (_context, value) => {
		return value === "isolate" ? 1 : 0;
	}
};
var STACKING_HINTS = /* @__PURE__ */ new Set([
	"transform",
	"translate",
	"rotate",
	"scale",
	"opacity",
	"filter",
	"backdrop-filter",
	"mix-blend-mode",
	"isolation",
	"clip-path",
	"mask",
	"mask-image",
	"mask-border",
	"perspective",
	"contain",
	"offset-path",
	"offset-distance",
	"offset-rotate",
	"top",
	"left",
	"bottom",
	"right",
	"z-index"
]);
var willChange = {
	name: "will-change",
	initialValue: "auto",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		return tokens.some((token) => isIdentToken(token) && STACKING_HINTS.has(token.value)) ? 1 : 0;
	}
};
var contain = {
	name: "contain",
	initialValue: "none",
	prefix: false,
	type: 2,
	parse: (_context, value) => {
		return /\b(layout|paint|strict|content)\b/.test(value) ? 1 : 0;
	}
};
var outlineStyle = {
	name: "outline-style",
	initialValue: "none",
	prefix: false,
	type: 2,
	parse: (_context, value) => {
		switch (value) {
			case "solid": return 2;
			case "dashed": return 3;
			case "dotted": return 4;
			case "double": return 5;
			case "auto": return 1;
			default: return 0;
		}
	}
};
var outlineColor = {
	name: "outline-color",
	initialValue: "currentcolor",
	prefix: false,
	type: 0,
	parse: (context, token) => {
		if (isIdentToken(token) && (token.value === "currentcolor" || token.value === "invert")) return null;
		return color$1.parse(context, token);
	}
};
var outlineWidth = {
	name: "outline-width",
	initialValue: "medium",
	prefix: false,
	type: 0,
	parse: borderTopWidth.parse
};
var outlineOffset = {
	name: "outline-offset",
	initialValue: "0px",
	prefix: false,
	type: 0,
	parse: (_context, token) => {
		return isDimensionToken(token) || isNumberToken(token) ? token.number : 0;
	}
};
var backdropFilter = {
	name: "backdrop-filter",
	initialValue: "none",
	prefix: false,
	type: 1,
	parse: (context, tokens) => filter.parse(context, tokens)
};
var maskImage = {
	name: "mask-image",
	initialValue: "none",
	prefix: false,
	type: 1,
	skipCache: true,
	parse: (context, tokens) => {
		const layers = backgroundImage.parse(context, tokens);
		return layers.length && layers.every((layer) => layer.type === 7) ? [] : layers;
	}
};
var maskPosition = {
	name: "mask-position",
	initialValue: "0%",
	prefix: false,
	type: 1,
	parse: backgroundPosition.parse
};
var maskRepeat = {
	name: "mask-repeat",
	initialValue: "repeat",
	prefix: false,
	type: 1,
	parse: backgroundRepeat.parse
};
var maskSize = {
	name: "mask-size",
	initialValue: "auto",
	prefix: false,
	type: 1,
	parse: backgroundSize.parse
};
var SHAPES = [
	"dot",
	"circle",
	"double-circle",
	"triangle",
	"sesame"
];
var textEmphasisStyle = {
	name: "text-emphasis-style",
	initialValue: "none",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		const values = tokens.filter(nonWhiteSpace);
		if (values.length === 0) return null;
		const first = at(values, 0);
		if (first.type === 0) return first.value;
		if (isIdentToken(first)) {
			if (first.value === "none") return null;
			if (first.value !== "filled" && first.value !== "open" && SHAPES.indexOf(first.value) === -1) return first.value;
		}
		let fill = true;
		let shape = "circle";
		for (const token of values) {
			if (!isIdentToken(token)) continue;
			if (token.value === "filled") fill = true;
			else if (token.value === "open") fill = false;
			else if (SHAPES.indexOf(token.value) !== -1) shape = token.value;
		}
		return {
			fill,
			shape
		};
	}
};
var textEmphasisColor = {
	name: "text-emphasis-color",
	initialValue: "currentcolor",
	prefix: false,
	type: 0,
	parse: (context, token) => {
		if (isIdentToken(token) && token.value === "currentcolor") return null;
		return color$1.parse(context, token);
	}
};
var textEmphasisPosition = {
	name: "text-emphasis-position",
	initialValue: "over right",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		let over = true;
		let right = true;
		for (const token of tokens) {
			if (!isIdentToken(token)) continue;
			switch (token.value) {
				case "over":
					over = true;
					break;
				case "under":
					over = false;
					break;
				case "right":
					right = true;
					break;
				case "left": right = false;
			}
		}
		return {
			over,
			right
		};
	}
};
/**
* -webkit-box-reflect: <direction> <offset>? <mask-image>?
*
* Chrome serialises the computed value with the mask's border-image
* bookkeeping appended (e.g. "... linear-gradient(...) 0 fill / auto /
* 0 stretch"), so tokens after the image are parsed and ignored.
*/
var webkitBoxReflect = {
	name: "-webkit-box-reflect",
	initialValue: "none",
	prefix: true,
	type: 1,
	skipCache: true,
	parse: (context, tokens) => {
		let direction = null;
		let offset = 0;
		let mask = null;
		for (const token of tokens) {
			if (token.type === 31) continue;
			if (direction === null && isIdentToken(token)) {
				if (token.value === "below" || token.value === "above" || token.value === "left" || token.value === "right") {
					direction = token.value;
					continue;
				}
				if (token.value === "none") return null;
			}
			if (offset === 0 && isDimensionToken(token) && token.unit === "px") {
				offset = token.number;
				continue;
			}
			if (mask === null && isSupportedImage(token)) {
				mask = image.parse(context, token);
				continue;
			}
		}
		if (direction === null) return null;
		return {
			direction,
			offset,
			mask
		};
	}
};
var translate = {
	name: "translate",
	initialValue: "none",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		const values = [];
		for (const token of tokens) if (isLengthPercentage(token)) values.push(token);
		if (values.length === 0) return null;
		return [at(values, 0), values.length > 1 ? at(values, 1) : ZERO_LENGTH];
	}
};
var scale = {
	name: "scale",
	initialValue: "none",
	prefix: false,
	type: 1,
	parse: (_context, tokens) => {
		const numbers = [];
		for (const token of tokens) if (isNumberToken(token)) numbers.push(token.number);
		if (numbers.length === 0) return null;
		return [at(numbers, 0), numbers.length > 1 ? at(numbers, 1) : at(numbers, 0)];
	}
};
/** Default image-load timeout in milliseconds. */
var DEFAULT_IMAGE_TIMEOUT_MS = 15e3;
/** Z-axis mask offset used during box-shadow rendering. */
var SHADOW_MASK_OFFSET = 1e4;
/**
* Total time (ms) to wait for the cloned iframe document to become ready
* after its load event. A missed deadline resolves with a warning (the
* capture continues with a possibly incomplete document).
*/
var CLONE_READY_TIMEOUT_MS = 3e4;
/**
* Total time (ms) to wait for the clone's external stylesheets (link and
* @import chains) to apply. Shorter than the document readiness window: a
* stylesheet that needs longer usually means a hung CDN, and rendering with
* a 10s-old layout beats blocking the capture for 30s. A missed deadline
* resolves with a warning (the capture continues with a possibly unstyled
* clone).
*/
var STYLESHEET_READY_TIMEOUT_MS = 1e4;
/**
* Hard ceiling (ms) for the cloned iframe's load event itself. If the event
* never fires, the mount is rejected instead of hanging forever.
*/
var IFRAME_LOAD_WATCHDOG_MS = 6e4;
var STANDARD_PROPERTIES = [
	[
		"animationDuration",
		animationDuration,
		"animationDuration"
	],
	[
		"backgroundClip",
		backgroundClip,
		"backgroundClip"
	],
	[
		"backgroundColor",
		backgroundColor,
		"backgroundColor"
	],
	[
		"backgroundImage",
		backgroundImage,
		"backgroundImage"
	],
	[
		"backgroundOrigin",
		backgroundOrigin,
		"backgroundOrigin"
	],
	[
		"backgroundPosition",
		backgroundPosition,
		"backgroundPosition"
	],
	[
		"backgroundRepeat",
		backgroundRepeat,
		"backgroundRepeat"
	],
	[
		"backgroundSize",
		backgroundSize,
		"backgroundSize"
	],
	[
		"borderTopColor",
		borderTopColor,
		"borderTopColor"
	],
	[
		"borderRightColor",
		borderRightColor,
		"borderRightColor"
	],
	[
		"borderBottomColor",
		borderBottomColor,
		"borderBottomColor"
	],
	[
		"borderLeftColor",
		borderLeftColor,
		"borderLeftColor"
	],
	[
		"borderTopLeftRadius",
		borderTopLeftRadius,
		"borderTopLeftRadius"
	],
	[
		"borderTopRightRadius",
		borderTopRightRadius,
		"borderTopRightRadius"
	],
	[
		"borderBottomRightRadius",
		borderBottomRightRadius,
		"borderBottomRightRadius"
	],
	[
		"borderBottomLeftRadius",
		borderBottomLeftRadius,
		"borderBottomLeftRadius"
	],
	[
		"borderTopStyle",
		borderTopStyle,
		"borderTopStyle"
	],
	[
		"borderRightStyle",
		borderRightStyle,
		"borderRightStyle"
	],
	[
		"borderBottomStyle",
		borderBottomStyle,
		"borderBottomStyle"
	],
	[
		"borderLeftStyle",
		borderLeftStyle,
		"borderLeftStyle"
	],
	[
		"borderTopWidth",
		borderTopWidth,
		"borderTopWidth"
	],
	[
		"borderRightWidth",
		borderRightWidth,
		"borderRightWidth"
	],
	[
		"borderBottomWidth",
		borderBottomWidth,
		"borderBottomWidth"
	],
	[
		"borderLeftWidth",
		borderLeftWidth,
		"borderLeftWidth"
	],
	[
		"boxShadow",
		boxShadow,
		"boxShadow"
	],
	[
		"clipPath",
		clipPath,
		"clipPath"
	],
	[
		"color",
		color,
		"color"
	],
	[
		"direction",
		direction,
		"direction"
	],
	[
		"display",
		display,
		"display"
	],
	[
		"fontFamily",
		fontFamily,
		"fontFamily"
	],
	[
		"fontSize",
		fontSize,
		"fontSize"
	],
	[
		"fontStyle",
		fontStyle,
		"fontStyle"
	],
	[
		"fontVariant",
		fontVariant,
		"fontVariant"
	],
	[
		"fontWeight",
		fontWeight,
		"fontWeight"
	],
	[
		"letterSpacing",
		letterSpacing,
		"letterSpacing"
	],
	[
		"lineBreak",
		lineBreak,
		"lineBreak"
	],
	[
		"lineHeight",
		lineHeight,
		"lineHeight"
	],
	[
		"listStyleImage",
		listStyleImage,
		"listStyleImage"
	],
	[
		"listStylePosition",
		listStylePosition,
		"listStylePosition"
	],
	[
		"listStyleType",
		listStyleType,
		"listStyleType"
	],
	[
		"marginTop",
		marginTop,
		"marginTop"
	],
	[
		"marginRight",
		marginRight,
		"marginRight"
	],
	[
		"marginBottom",
		marginBottom,
		"marginBottom"
	],
	[
		"marginLeft",
		marginLeft,
		"marginLeft"
	],
	[
		"opacity",
		opacity,
		"opacity"
	],
	[
		"overflowWrap",
		overflowWrap,
		"overflowWrap"
	],
	[
		"paddingTop",
		paddingTop,
		"paddingTop"
	],
	[
		"paddingRight",
		paddingRight,
		"paddingRight"
	],
	[
		"paddingBottom",
		paddingBottom,
		"paddingBottom"
	],
	[
		"paddingLeft",
		paddingLeft,
		"paddingLeft"
	],
	[
		"paintOrder",
		paintOrder$1,
		"paintOrder"
	],
	[
		"position",
		position,
		"position"
	],
	[
		"textAlign",
		textAlign,
		"textAlign"
	],
	[
		"textDecorationStyle",
		textDecorationStyle,
		"textDecorationStyle"
	],
	[
		"textDecorationThickness",
		textDecorationThickness,
		"textDecorationThickness"
	],
	[
		"textUnderlineOffset",
		textUnderlineOffset,
		"textUnderlineOffset"
	],
	[
		"textShadow",
		textShadow,
		"textShadow"
	],
	[
		"textTransform",
		textTransform,
		"textTransform"
	],
	[
		"textOverflow",
		textOverflow,
		"textOverflow"
	],
	[
		"transform",
		transform$1,
		"transform"
	],
	[
		"transformOrigin",
		transformOrigin,
		"transformOrigin"
	],
	[
		"rotate",
		rotate,
		"rotate"
	],
	[
		"translate",
		translate,
		"translate"
	],
	[
		"scale",
		scale,
		"scale"
	],
	[
		"visibility",
		visibility,
		"visibility"
	],
	[
		"webkitTextStrokeColor",
		webkitTextStrokeColor,
		"webkitTextStrokeColor"
	],
	[
		"webkitTextStrokeWidth",
		webkitTextStrokeWidth,
		"webkitTextStrokeWidth"
	],
	[
		"webkitLineClamp",
		webkitLineClamp,
		"webkitLineClamp"
	],
	[
		"wordBreak",
		wordBreak,
		"wordBreak"
	],
	[
		"whiteSpace",
		whiteSpace,
		"whiteSpace"
	],
	[
		"writingMode",
		writingMode,
		"writingMode"
	],
	[
		"zIndex",
		zIndex,
		"zIndex"
	],
	[
		"objectFit",
		objectFit,
		"objectFit"
	],
	[
		"imageRendering",
		imageRendering,
		"imageRendering"
	],
	[
		"mixBlendMode",
		mixBlendMode,
		"mixBlendMode"
	],
	[
		"filter",
		filter,
		"filter"
	],
	[
		"fontVariantLigatures",
		fontVariantLigatures,
		"fontVariantLigatures"
	],
	[
		"zoom",
		zoom,
		"zoom"
	],
	[
		"objectPosition",
		objectPosition,
		"objectPosition"
	],
	[
		"backgroundBlendMode",
		backgroundBlendMode,
		"backgroundBlendMode"
	],
	[
		"borderImageSource",
		borderImageSource,
		"borderImageSource"
	],
	[
		"borderImageSlice",
		borderImageSlice,
		"borderImageSlice"
	],
	[
		"borderImageRepeat",
		borderImageRepeat,
		"borderImageRepeat"
	],
	[
		"boxDecorationBreak",
		boxDecorationBreak,
		"boxDecorationBreak"
	],
	[
		"accentColor",
		accentColor,
		"accentColor"
	],
	[
		"webkitTextFillColor",
		webkitTextFillColor,
		"webkitTextFillColor"
	],
	[
		"isolation",
		isolation,
		"isolation"
	],
	[
		"willChange",
		willChange,
		"will-change"
	],
	[
		"contain",
		contain,
		"contain"
	],
	[
		"outlineColor",
		outlineColor,
		"outlineColor"
	],
	[
		"outlineStyle",
		outlineStyle,
		"outlineStyle"
	],
	[
		"outlineWidth",
		outlineWidth,
		"outlineWidth"
	],
	[
		"outlineOffset",
		outlineOffset,
		"outlineOffset"
	],
	[
		"backdropFilter",
		backdropFilter,
		"backdropFilter"
	],
	[
		"maskImage",
		maskImage,
		"maskImage"
	],
	[
		"maskPosition",
		maskPosition,
		"maskPosition"
	],
	[
		"maskRepeat",
		maskRepeat,
		"maskRepeat"
	],
	[
		"maskSize",
		maskSize,
		"maskSize"
	],
	[
		"textEmphasisStyle",
		textEmphasisStyle,
		"textEmphasisStyle"
	],
	[
		"textEmphasisColor",
		textEmphasisColor,
		"textEmphasisColor"
	],
	[
		"textEmphasisPosition",
		textEmphasisPosition,
		"textEmphasisPosition"
	],
	[
		"borderImageWidth",
		borderImageWidth,
		"borderImageWidth"
	],
	[
		"borderImageOutset",
		borderImageOutset,
		"borderImageOutset"
	],
	[
		"webkitBoxReflect",
		webkitBoxReflect,
		"webkitBoxReflect"
	]
];
var parseCache = /* @__PURE__ */ new WeakMap();
var parse = (context, descriptor, style) => {
	const rawValue = style?.toString().trim() || descriptor.initialValue;
	if (descriptor.skipCache || descriptor.type === 3 && descriptor.format === "image") return parseValue(context, descriptor, rawValue);
	let values = parseCache.get(descriptor);
	if (!values) {
		values = new LRUMap(200);
		parseCache.set(descriptor, values);
	} else {
		const cached = values.get(rawValue);
		if (cached !== void 0) return cached;
	}
	const result = parseValue(context, descriptor, rawValue);
	values.set(rawValue, result);
	return result;
};
var parseValue = (context, descriptor, rawValue) => {
	if (descriptor.type === 2) return descriptor.parse(context, rawValue);
	if (rawValue === "none") {
		const token = {
			type: 20,
			value: rawValue
		};
		if (descriptor.type === 0) return descriptor.parse(context, token);
		if (descriptor.type === 1) return descriptor.parse(context, [token]);
	}
	const parser = Parser.create(rawValue);
	switch (descriptor.type) {
		case 0: return descriptor.parse(context, parser.parseComponentValue());
		case 1: return descriptor.parse(context, parser.parseComponentValues());
		case 4: return parser.parseComponentValue();
		case 3: {
			const value = parser.parseComponentValue();
			switch (descriptor.format) {
				case "angle": return angle.parse(context, value);
				case "color": return color$1.parse(context, value);
				case "image": return image.parse(context, value);
				case "length": return isLength(value) ? value : ZERO_LENGTH;
				case "length-percentage": return isLengthPercentage(value) ? value : ZERO_LENGTH;
				case "time": return time.parse(context, value);
			}
		}
	}
};
/**
* Read-only grouped accessor for border-related CSS properties.
*
* Convenience accessors only — the render pipeline reads the top-level
* parsed fields directly. Some underlying properties are parsed but not
* rendered; see docs/features.md "Known unsupported CSS features".
*
* Provides structured access: `styles.border.topColor` as an alternative
* to the flat `styles.borderTopColor`. Both forms remain valid.
*/
var BorderStyles = class {
	styles;
	constructor(styles) {
		this.styles = styles;
	}
	get topColor() {
		return this.styles.borderTopColor;
	}
	get rightColor() {
		return this.styles.borderRightColor;
	}
	get bottomColor() {
		return this.styles.borderBottomColor;
	}
	get leftColor() {
		return this.styles.borderLeftColor;
	}
	get topStyle() {
		return this.styles.borderTopStyle;
	}
	get rightStyle() {
		return this.styles.borderRightStyle;
	}
	get bottomStyle() {
		return this.styles.borderBottomStyle;
	}
	get leftStyle() {
		return this.styles.borderLeftStyle;
	}
	get topWidth() {
		return this.styles.borderTopWidth;
	}
	get rightWidth() {
		return this.styles.borderRightWidth;
	}
	get bottomWidth() {
		return this.styles.borderBottomWidth;
	}
	get leftWidth() {
		return this.styles.borderLeftWidth;
	}
	get topLeftRadius() {
		return this.styles.borderTopLeftRadius;
	}
	get topRightRadius() {
		return this.styles.borderTopRightRadius;
	}
	get bottomRightRadius() {
		return this.styles.borderBottomRightRadius;
	}
	get bottomLeftRadius() {
		return this.styles.borderBottomLeftRadius;
	}
	get imageSource() {
		return this.styles.borderImageSource;
	}
	get imageSlice() {
		return this.styles.borderImageSlice;
	}
	get imageRepeat() {
		return this.styles.borderImageRepeat;
	}
	get boxShadow() {
		return this.styles.boxShadow;
	}
};
/**
* Read-only grouped accessor for background-related CSS properties.
*
* Convenience accessors only — the render pipeline reads the top-level
* parsed fields directly. Some underlying properties are parsed but not
* rendered; see docs/features.md "Known unsupported CSS features".
*/
var BackgroundStyles = class {
	styles;
	constructor(styles) {
		this.styles = styles;
	}
	get color() {
		return this.styles.backgroundColor;
	}
	get image() {
		return this.styles.backgroundImage;
	}
	get clip() {
		return this.styles.backgroundClip;
	}
	get origin() {
		return this.styles.backgroundOrigin;
	}
	get position() {
		return this.styles.backgroundPosition;
	}
	get repeat() {
		return this.styles.backgroundRepeat;
	}
	get size() {
		return this.styles.backgroundSize;
	}
	get blendMode() {
		return this.styles.backgroundBlendMode;
	}
};
/**
* Read-only grouped accessor for font/text-related CSS properties.
*
* Convenience accessors only — the render pipeline reads the top-level
* parsed fields directly. Some underlying properties are parsed but not
* rendered; see docs/features.md "Known unsupported CSS features".
*/
var FontStyles = class {
	styles;
	constructor(styles) {
		this.styles = styles;
	}
	get family() {
		return this.styles.fontFamily;
	}
	get size() {
		return this.styles.fontSize;
	}
	get style() {
		return this.styles.fontStyle;
	}
	get variant() {
		return this.styles.fontVariant;
	}
	get weight() {
		return this.styles.fontWeight;
	}
	get ligatures() {
		return this.styles.fontVariantLigatures;
	}
	get color() {
		return this.styles.color;
	}
	get letterSpacing() {
		return this.styles.letterSpacing;
	}
	get lineHeight() {
		return this.styles.lineHeight;
	}
	get textAlign() {
		return this.styles.textAlign;
	}
	get textTransform() {
		return this.styles.textTransform;
	}
	get textOverflow() {
		return this.styles.textOverflow;
	}
	get textShadow() {
		return this.styles.textShadow;
	}
	get textDecorationColor() {
		return this.styles.textDecorationColor;
	}
	get textDecorationLine() {
		return this.styles.textDecorationLine;
	}
	get textDecorationStyle() {
		return this.styles.textDecorationStyle;
	}
	get textDecorationThickness() {
		return this.styles.textDecorationThickness;
	}
	get textUnderlineOffset() {
		return this.styles.textUnderlineOffset;
	}
	get wordBreak() {
		return this.styles.wordBreak;
	}
	get lineBreak() {
		return this.styles.lineBreak;
	}
	get overflowWrap() {
		return this.styles.overflowWrap;
	}
	get writingMode() {
		return this.styles.writingMode;
	}
	get direction() {
		return this.styles.direction;
	}
	get webkitTextStrokeColor() {
		return this.styles.webkitTextStrokeColor;
	}
	get webkitTextStrokeWidth() {
		return this.styles.webkitTextStrokeWidth;
	}
	get webkitLineClamp() {
		return this.styles.webkitLineClamp;
	}
	get paintOrder() {
		return this.styles.paintOrder;
	}
};
/**
* Read-only grouped accessor for layout/display/positioning CSS properties.
*
* Convenience accessors only — the render pipeline reads the top-level
* parsed fields directly. Some underlying properties are parsed but not
* rendered; see docs/features.md "Known unsupported CSS features".
*/
var LayoutStyles = class {
	styles;
	constructor(styles) {
		this.styles = styles;
	}
	get display() {
		return this.styles.display;
	}
	get position() {
		return this.styles.position;
	}
	get float() {
		return this.styles.float;
	}
	get zIndex() {
		return this.styles.zIndex;
	}
	get marginTop() {
		return this.styles.marginTop;
	}
	get marginRight() {
		return this.styles.marginRight;
	}
	get marginBottom() {
		return this.styles.marginBottom;
	}
	get marginLeft() {
		return this.styles.marginLeft;
	}
	get paddingTop() {
		return this.styles.paddingTop;
	}
	get paddingRight() {
		return this.styles.paddingRight;
	}
	get paddingBottom() {
		return this.styles.paddingBottom;
	}
	get paddingLeft() {
		return this.styles.paddingLeft;
	}
	get overflowX() {
		return this.styles.overflowX;
	}
	get overflowY() {
		return this.styles.overflowY;
	}
	get opacity() {
		return this.styles.opacity;
	}
	get visibility() {
		return this.styles.visibility;
	}
	get transform() {
		return this.styles.transform;
	}
	get transformOrigin() {
		return this.styles.transformOrigin;
	}
	get rotate() {
		return this.styles.rotate;
	}
	get zoom() {
		return this.styles.zoom;
	}
	get clipPath() {
		return this.styles.clipPath;
	}
	get mixBlendMode() {
		return this.styles.mixBlendMode;
	}
	get filter() {
		return this.styles.filter;
	}
	get imageRendering() {
		return this.styles.imageRendering;
	}
	get objectFit() {
		return this.styles.objectFit;
	}
	get objectPosition() {
		return this.styles.objectPosition;
	}
	get boxDecorationBreak() {
		return this.styles.boxDecorationBreak;
	}
	get listStyleImage() {
		return this.styles.listStyleImage;
	}
	get listStylePosition() {
		return this.styles.listStylePosition;
	}
	get listStyleType() {
		return this.styles.listStyleType;
	}
	get animationDuration() {
		return this.styles.animationDuration;
	}
	isVisible() {
		return this.styles.isVisible();
	}
	isTransparent() {
		return this.styles.isTransparent();
	}
	isTransformed() {
		return this.styles.isTransformed();
	}
	isPositioned() {
		return this.styles.isPositioned();
	}
	isPositionedWithZIndex() {
		return this.styles.isPositionedWithZIndex();
	}
	isFloating() {
		return this.styles.isFloating();
	}
	isInlineLevel() {
		return this.styles.isInlineLevel();
	}
};
var CSSParsedDeclaration = class {
	animationDuration;
	backgroundClip;
	backgroundColor;
	backgroundImage;
	backgroundOrigin;
	backgroundPosition;
	backgroundRepeat;
	backgroundSize;
	borderTopColor;
	borderRightColor;
	borderBottomColor;
	borderLeftColor;
	borderTopLeftRadius;
	borderTopRightRadius;
	borderBottomRightRadius;
	borderBottomLeftRadius;
	borderTopStyle;
	borderRightStyle;
	borderBottomStyle;
	borderLeftStyle;
	borderTopWidth;
	borderRightWidth;
	borderBottomWidth;
	borderLeftWidth;
	boxShadow;
	clipPath;
	color;
	direction;
	display;
	float;
	fontFamily;
	fontSize;
	fontStyle;
	fontVariant;
	fontWeight;
	letterSpacing;
	lineBreak;
	lineHeight;
	listStyleImage;
	listStylePosition;
	listStyleType;
	marginTop;
	marginRight;
	marginBottom;
	marginLeft;
	opacity;
	overflowX;
	overflowY;
	overflowWrap;
	paddingTop;
	paddingRight;
	paddingBottom;
	paddingLeft;
	paintOrder;
	position;
	textAlign;
	textDecorationColor;
	textDecorationLine;
	textDecorationStyle;
	textDecorationThickness;
	textUnderlineOffset;
	textShadow;
	textTransform;
	textOverflow;
	transform;
	transformOrigin;
	rotate;
	translate;
	scale;
	visibility;
	webkitTextStrokeColor;
	webkitTextStrokeWidth;
	webkitLineClamp;
	wordBreak;
	whiteSpace;
	writingMode;
	zIndex;
	objectFit;
	imageRendering;
	mixBlendMode;
	filter;
	fontVariantLigatures;
	zoom;
	objectPosition;
	backgroundBlendMode;
	borderImageSource;
	borderImageSlice;
	borderImageRepeat;
	boxDecorationBreak;
	accentColor;
	webkitTextFillColor;
	isolation;
	willChange;
	contain;
	outlineColor;
	outlineStyle;
	outlineWidth;
	outlineOffset;
	backdropFilter;
	maskImage;
	maskPosition;
	maskRepeat;
	maskSize;
	textEmphasisStyle;
	textEmphasisColor;
	textEmphasisPosition;
	borderImageWidth;
	borderImageOutset;
	webkitBoxReflect;
	_border;
	_background;
	_font;
	_layout;
	get border() {
		return this._border ?? (this._border = new BorderStyles(this));
	}
	get background() {
		return this._background ?? (this._background = new BackgroundStyles(this));
	}
	get font() {
		return this._font ?? (this._font = new FontStyles(this));
	}
	get layout() {
		return this._layout ?? (this._layout = new LayoutStyles(this));
	}
	order;
	constructor(context, declaration) {
		this.order = Number.parseInt(declaration.order, 10) || 0;
		if (declaration.display === "none") {
			this.display = 0;
			for (const [key, descriptor] of STANDARD_PROPERTIES) if (key !== "display") this[key] = parse(context, descriptor, void 0);
			Object.assign(this, parseSpecialDeclarations(context, null));
			return;
		}
		for (const [key, descriptor, cssProp] of STANDARD_PROPERTIES) this[key] = parse(context, descriptor, declaration[cssProp]);
		Object.assign(this, parseSpecialDeclarations(context, declaration));
	}
	isVisible() {
		return this.isSubtreeVisible() && this.visibility === 0;
	}
	isSubtreeVisible() {
		return this.display !== 0 && this.opacity > 0;
	}
	isFlexOrGrid() {
		return contains(this.display, 805306752);
	}
	isTransparent() {
		return isTransparent(this.backgroundColor);
	}
	isTransformed() {
		return this.transform !== null || this.rotate !== null || this.translate !== null || this.scale !== null;
	}
	isPositioned() {
		return this.position !== 0;
	}
	isPositionedWithZIndex() {
		return this.isPositioned() && !this.zIndex.auto;
	}
	isFloating() {
		return this.float !== 0;
	}
	isInlineLevel() {
		return contains(this.display, 4) || contains(this.display, 33554432) || contains(this.display, 268435456) || contains(this.display, 536870912) || contains(this.display, 67108864) || contains(this.display, 134217728);
	}
};
/**
* Special cases that need different CSS property names or fallback values.
* Shared by the full parse path and the display:none fast path (which passes
* `null` to fall back to initial values).
*/
var parseSpecialDeclarations = (context, declaration) => {
	const value = (prop, fallback) => {
		if (!declaration) return;
		return declaration[prop] ?? fallback;
	};
	const overflowTuple = parse(context, overflow, value("overflow"));
	return {
		float: parse(context, float, value("cssFloat")),
		textDecorationColor: parse(context, textDecorationColor, value("textDecorationColor", value("color"))),
		textDecorationLine: parse(context, textDecorationLine, value("textDecorationLine", value("textDecoration"))),
		overflowX: overflowTuple[0],
		overflowY: overflowTuple[overflowTuple.length > 1 ? 1 : 0]
	};
};
var CSSParsedPseudoDeclaration = class {
	content;
	quotes;
	constructor(context, declaration) {
		this.content = parse(context, content, declaration.content);
		this.quotes = parse(context, quotes, declaration.quotes);
	}
};
var CSSParsedCounterDeclaration = class {
	counterIncrement;
	counterReset;
	constructor(context, declaration) {
		this.counterIncrement = parse(context, counterIncrement, declaration.counterIncrement);
		this.counterReset = parse(context, counterReset, declaration.counterReset);
	}
};
var elementDebuggerAttribute = "data-html2canvas-debug";
var getElementDebugType = (element) => {
	if (typeof element.getAttribute !== "function") return 0;
	switch (element.getAttribute(elementDebuggerAttribute)) {
		case "all": return 1;
		case "clone": return 2;
		case "parse": return 3;
		case "render": return 4;
		default: return 0;
	}
};
var isDebugging = (element, type) => {
	const elementType = getElementDebugType(element);
	return elementType === 1 || type === elementType;
};
/**
* Constructable stylesheet cloning (adoptedStyleSheets).
*
* `adoptedStyleSheets` on a Document or ShadowRoot is the standard way Lit,
* React and other frameworks inject component styles, but the sheets are not
* part of the node tree — cloneNode never carries them. A shadow root that
* relies on adopted sheets (and whose computed styles are not inlined per
* element, i.e. copyStyles is false) would otherwise lose those rules in the
* clone. The rules are re-materialised as a regular <style> element, which
* also cascades last like the spec treats adopted sheets.
*/
/**
* Serialize the CSS rules of the given sheets into one stylesheet string.
* Sheets that cannot be read (e.g. detached) are skipped rather than failing
* the render.
*/
var serializeStyleSheetRules = (sheets) => {
	let css = "";
	for (const sheet of sheets) try {
		const rules = sheet.cssRules;
		for (let i = 0; i < rules.length; i++) {
			const rule = rules[i];
			if (rule && typeof rule.cssText === "string") css += rule.cssText;
		}
	} catch (e) {}
	return css;
};
/**
* Build a <style> element carrying the rules of the given adopted sheets, or
* null when there is nothing to clone. `styleDocument` must be the document
* the clone lives in.
*/
var createAdoptedStylesElement = (styleDocument, sheets, nonce) => {
	const css = serializeStyleSheetRules(sheets);
	if (!css) return null;
	const style = styleDocument.createElement("style");
	style.textContent = css;
	if (nonce) style.nonce = nonce;
	return style;
};
/** Exported for reuse in document-cloner.ts */
var IGNORE_ATTRIBUTE = "data-html2canvas-ignore";
/**
* Handles shadow DOM child cloning, slot assignment, and light DOM traversal.
* Extracted from DocumentCloner to reduce file size and improve separation of concerns.
*/
var SlotCloner = class {
	cloneNodeFn;
	options;
	context;
	constructor(cloneNodeFn, options, context) {
		this.cloneNodeFn = cloneNodeFn;
		this.options = options;
		this.context = context;
	}
	appendChildNode(clone, child, copyStyles) {
		this.safeAppendClonedChild(clone, child, copyStyles);
	}
	/**
	* Clone child nodes from source element to clone element.
	* Handles shadow DOM, slots, and light DOM appropriately.
	*/
	cloneChildNodes(node, clone, copyStyles) {
		if (node.shadowRoot && clone.shadowRoot) {
			this.cloneShadowDOMChildren(node.shadowRoot, clone.shadowRoot, copyStyles);
			this.cloneLightDOMChildren(node, clone, copyStyles);
		} else if (node.shadowRoot && !clone.shadowRoot) this.cloneShadowDOMAsLightDOM(node.shadowRoot, clone, copyStyles);
		else this.cloneLightDOMChildren(node, clone, copyStyles);
	}
	/**
	* Check if a child node should be cloned based on filtering rules.
	* Filters out: scripts, ignored elements, and optionally styles.
	*/
	shouldCloneChild(child) {
		return !isElementNode(child) || !isScriptElement(child) && !child.hasAttribute("data-html2canvas-ignore") && (typeof this.options.ignoreElements !== "function" || !this.options.ignoreElements(child));
	}
	/**
	* Check if a style element should be cloned based on copyStyles option.
	*/
	shouldCloneStyleElement(child) {
		return !this.options.copyStyles || !isElementNode(child) || !isStyleElement(child);
	}
	/**
	* Safely append a cloned child to a target, applying all filtering rules.
	*/
	safeAppendClonedChild(target, child, copyStyles) {
		if (this.shouldCloneChild(child) && this.shouldCloneStyleElement(child)) target.appendChild(this.cloneNodeFn(child, copyStyles));
	}
	/**
	* Clone assigned nodes from a slot element to the target.
	*/
	cloneAssignedNodes(assignedNodes, target, copyStyles) {
		assignedNodes.forEach((node) => {
			this.safeAppendClonedChild(target, node, copyStyles);
		});
	}
	/**
	* Clone fallback content from a slot element when no nodes are assigned.
	*/
	cloneSlotFallbackContent(slot, target, copyStyles) {
		for (let child = slot.firstChild; child; child = child.nextSibling) this.safeAppendClonedChild(target, child, copyStyles);
	}
	/**
	* Handle cloning of a slot element, including assigned nodes or fallback content.
	*/
	cloneSlotElement(slot, targetShadowRoot, copyStyles) {
		if (!isSlotElement(slot)) return;
		const slotElement = slot;
		if (typeof slotElement.assignedNodes !== "function") {
			this.context.logger.warn("HTMLSlotElement.assignedNodes is not available", slot);
			this.cloneSlotFallbackContent(slot, targetShadowRoot, copyStyles);
			return;
		}
		const assignedNodes = slotElement.assignedNodes();
		if (!assignedNodes || !Array.isArray(assignedNodes)) {
			this.context.logger.warn("assignedNodes() did not return a valid array", slot);
			this.cloneSlotFallbackContent(slot, targetShadowRoot, copyStyles);
			return;
		}
		if (assignedNodes.length > 0) this.cloneAssignedNodes(assignedNodes, targetShadowRoot, copyStyles);
		else this.cloneSlotFallbackContent(slot, targetShadowRoot, copyStyles);
	}
	/**
	* Clone shadow DOM children to the target shadow root.
	*/
	cloneShadowDOMChildren(shadowRoot, targetShadowRoot, copyStyles) {
		for (let child = shadowRoot.firstChild; child; child = child.nextSibling) if (isElementNode(child) && isSlotElement(child)) this.cloneSlotElement(child, targetShadowRoot, copyStyles);
		else this.safeAppendClonedChild(targetShadowRoot, child, copyStyles);
		this.appendAdoptedStyleSheets(shadowRoot, targetShadowRoot, copyStyles);
	}
	/**
	* Clone light DOM children to the target element.
	*/
	cloneLightDOMChildren(node, clone, copyStyles) {
		for (let child = node.firstChild; child; child = child.nextSibling) this.appendChildNode(clone, child, copyStyles);
	}
	/**
	* Clone slot element as light DOM when shadow root creation failed.
	*/
	cloneSlotElementAsLightDOM(slot, clone, copyStyles) {
		if (!isSlotElement(slot)) return;
		const slotElement = slot;
		if (typeof slotElement.assignedNodes !== "function") {
			for (let child = slot.firstChild; child; child = child.nextSibling) this.appendChildNode(clone, child, copyStyles);
			return;
		}
		const assignedNodes = slotElement.assignedNodes();
		if (assignedNodes && Array.isArray(assignedNodes) && assignedNodes.length > 0) assignedNodes.forEach((node) => this.appendChildNode(clone, node, copyStyles));
		else for (let child = slot.firstChild; child; child = child.nextSibling) this.appendChildNode(clone, child, copyStyles);
	}
	/**
	* Clone shadow DOM content as light DOM when shadow root creation failed.
	* This is a fallback mechanism to ensure content is not lost.
	*/
	cloneShadowDOMAsLightDOM(shadowRoot, clone, copyStyles) {
		for (let child = shadowRoot.firstChild; child; child = child.nextSibling) if (isElementNode(child) && isSlotElement(child)) this.cloneSlotElementAsLightDOM(child, clone, copyStyles);
		else this.appendChildNode(clone, child, copyStyles);
		this.appendAdoptedStyleSheets(shadowRoot, clone, copyStyles);
	}
	/**
	* Re-materialise the shadow root's constructable stylesheets (adoptedStyleSheets)
	* as a <style> element in the clone — cloneNode never carries them.
	*
	* Skipped when computed styles are inlined per element (copyStyles), mirroring
	* how <style> elements inside shadow roots are dropped in that mode.
	*/
	appendAdoptedStyleSheets(shadowRoot, target, copyStyles) {
		if (copyStyles) return;
		const sheets = shadowRoot.adoptedStyleSheets;
		if (!sheets || sheets.length === 0) return;
		const styleDocument = "host" in target ? target.host.ownerDocument : target.ownerDocument;
		if (!styleDocument) return;
		const style = createAdoptedStylesElement(styleDocument, sheets, this.options.cspNonce);
		if (style) target.appendChild(style);
	}
};
/**
* Computed-style copying for cloned elements.
*
* copyCSSStyles copies every computed CSS property of the source element onto
* the clone's inline style so the clone renders identically without
* stylesheets (the clone iframe only carries the <style> tags the cloner could
* read). copySVGStyles copies the much smaller set that SVG content needs.
*/
var ignoredStyleProperties = [
	"all",
	"d",
	"content"
];
var copyCSSStyles = (style, target) => {
	const parts = [];
	for (let i = style.length - 1; i >= 0; i--) {
		const property = style.item(i);
		if (ignoredStyleProperties.indexOf(property) === -1 && !property.startsWith("--")) {
			const value = style.getPropertyValue(property);
			if (value) {
				const priority = style.getPropertyPriority(property);
				parts.push(priority ? `${property}:${value} !${priority}` : `${property}:${value}`);
			}
		}
	}
	if (parts.length > 0) target.style.cssText = parts.join(";") + ";";
	return target;
};
/**
* The computed properties that can change how SVG content renders once the
* <svg> is serialized to a standalone image (SVGElementContainer). Copying
* all ~800 computed properties onto every <svg>, <path>, <circle>, ...
* dominated clone time on icon-heavy pages, while the rest (box model,
* flex/grid, backgrounds, borders, scrolling, animation, ...) has no effect
* on SVG content. The outer <svg>'s own box is laid out and painted by
* html2canvas from the clone document, like any HTML element; inlining those
* properties too made the image paint its border/background/padding a second
* time inside the box.
*
* Inherited properties are listed too: the serialized image no longer sees
* the page's stylesheets, so each element carries its resolved value.
* Longhands are preferred over shorthands so the copied values round-trip
* in every engine. `d` stays excluded (#2483), as in copyCSSStyles.
*/
var SVG_GRAPHICS_PROPERTIES = [
	"color",
	"fill",
	"fill-opacity",
	"fill-rule",
	"stroke",
	"stroke-width",
	"stroke-opacity",
	"stroke-linecap",
	"stroke-linejoin",
	"stroke-miterlimit",
	"stroke-dasharray",
	"stroke-dashoffset",
	"paint-order",
	"vector-effect",
	"marker-start",
	"marker-mid",
	"marker-end",
	"stop-color",
	"stop-opacity",
	"flood-color",
	"flood-opacity",
	"lighting-color",
	"color-interpolation",
	"color-interpolation-filters",
	"shape-rendering",
	"text-rendering",
	"image-rendering",
	"display",
	"visibility",
	"opacity",
	"overflow-x",
	"overflow-y",
	"clip-path",
	"clip-rule",
	"mask-image",
	"mask-mode",
	"mask-repeat",
	"mask-position",
	"mask-clip",
	"mask-origin",
	"mask-size",
	"mask-composite",
	"mask-type",
	"filter",
	"mix-blend-mode",
	"isolation",
	"transform",
	"transform-origin",
	"transform-box",
	"translate",
	"rotate",
	"scale",
	"x",
	"y",
	"cx",
	"cy",
	"r",
	"rx",
	"ry",
	"width",
	"height",
	"font-family",
	"font-size"
];
var SVG_STYLE_PROPERTIES = [
	...SVG_GRAPHICS_PROPERTIES,
	"font-size-adjust",
	"font-style",
	"font-weight",
	"font-stretch",
	"font-variant-caps",
	"font-variant-ligatures",
	"font-variant-numeric",
	"font-variant-east-asian",
	"font-variant-position",
	"font-variant-alternates",
	"font-kerning",
	"font-feature-settings",
	"font-variation-settings",
	"font-optical-sizing",
	"letter-spacing",
	"word-spacing",
	"text-anchor",
	"dominant-baseline",
	"alignment-baseline",
	"baseline-shift",
	"text-decoration-line",
	"text-decoration-color",
	"text-decoration-style",
	"text-decoration-thickness",
	"text-transform",
	"white-space",
	"writing-mode",
	"text-orientation",
	"direction",
	"unicode-bidi"
];
var SVG_SHAPES = /* @__PURE__ */ new Set([
	"circle",
	"ellipse",
	"line",
	"path",
	"polygon",
	"polyline",
	"rect"
]);
var isShapeOnly = (target) => {
	if (SVG_SHAPES.has(target.localName)) return true;
	if (target.localName !== "svg" || !target.firstElementChild) return false;
	for (let child = target.firstElementChild; child; child = child.nextElementSibling) if (!SVG_SHAPES.has(child.localName)) return false;
	return true;
};
var SVG_INHERITED_PAINT = /* @__PURE__ */ new Set([
	"color",
	"fill",
	"fill-opacity",
	"fill-rule",
	"stroke",
	"stroke-width",
	"stroke-opacity",
	"stroke-linecap",
	"stroke-linejoin",
	"stroke-miterlimit",
	"stroke-dasharray",
	"stroke-dashoffset",
	"paint-order",
	"visibility",
	"marker-start",
	"marker-mid",
	"marker-end"
]);
/**
* Copies only SVG_STYLE_PROPERTIES onto an SVG element clone. The values
* are appended to the clone's own inline declarations (rather than replacing
* them as copyCSSStyles does), so they win where both are set and nothing the
* original's style attribute declared is lost.
*/
var copySVGStyles = (style, target, referenceParent) => {
	const parts = [];
	const properties = isShapeOnly(target) ? SVG_GRAPHICS_PROPERTIES : SVG_STYLE_PROPERTIES;
	for (const property of properties) {
		const value = style.getPropertyValue(property);
		if (!value) continue;
		if (referenceParent && SVG_INHERITED_PAINT.has(property)) {
			const specified = target.style.getPropertyValue(property) || target.getAttribute(property);
			if (!specified && value === referenceParent.getPropertyValue(property)) continue;
			if (specified?.toLowerCase() === "currentcolor" && value === style.color) continue;
		}
		parts.push(`${property}:${value}`);
	}
	if (parts.length > 0) {
		const inline = target.style.cssText.trim();
		const separator = inline === "" || inline.endsWith(";") ? "" : ";";
		target.setAttribute("style", `${inline}${separator}${parts.join(";")};`);
	}
	return target;
};
/**
* Pseudo-element (::before / ::after) content resolution.
*
* Extracted from DocumentCloner: the cloner creates surrogate
* `<html2canvaspseudoelement>` nodes carrying the pseudo's computed styles and
* resolved content tokens (strings, url() images, attr(), counter(s), and
* quotes) as children of the cloning element. The hide classes ensure the
* surrogate itself is never painted; only its children are.
*/
var PSEUDO_BEFORE = ":before";
var PSEUDO_AFTER = ":after";
var PSEUDO_HIDE_ELEMENT_CLASS_BEFORE = "___html2canvas___pseudoelement_before";
var PSEUDO_HIDE_ELEMENT_CLASS_AFTER = "___html2canvas___pseudoelement_after";
var PSEUDO_HIDE_ELEMENT_STYLE = `{
    content: "" !important;
    display: none !important;
}`;
/**
* Inject the stylesheet that hides pseudo-element surrogate containers.
* Added to the cloned <head> so the surrogates themselves never render.
*/
var createPseudoHideStyles = (parent, cspNonce) => {
	createStyles(parent, `.${PSEUDO_HIDE_ELEMENT_CLASS_BEFORE}${PSEUDO_BEFORE}${PSEUDO_HIDE_ELEMENT_STYLE}
         .${PSEUDO_HIDE_ELEMENT_CLASS_AFTER}${PSEUDO_AFTER}${PSEUDO_HIDE_ELEMENT_STYLE}`, cspNonce);
};
var createStyles = (parent, styles, cspNonce) => {
	const document = parent.ownerDocument;
	if (document) {
		const style = document.createElement("style");
		style.textContent = styles;
		if (cspNonce) style.nonce = cspNonce;
		parent.appendChild(style);
	}
};
/**
* Resolves computed `content` of ::before/::after into surrogate DOM nodes.
*
* One instance per DocumentCloner: `quoteDepth` tracks open-quote/close-quote
* pairing across the whole clone walk, shared with the cloner's counter state.
*/
var PseudoContentResolver = class {
	context;
	counters;
	quoteDepth = 0;
	constructor(context, counters) {
		this.context = context;
		this.counters = counters;
	}
	resolvePseudoContent(node, clone, style, pseudoElt) {
		if (!style) return;
		const value = style.content;
		const document = clone.ownerDocument;
		if (!document || !value || value === "none" || value === "-moz-alt-content" || style.display === "none") return;
		this.counters.parse(new CSSParsedCounterDeclaration(this.context, style));
		const declaration = new CSSParsedPseudoDeclaration(this.context, style);
		const anonymousReplacedElement = document.createElement("html2canvaspseudoelement");
		copyCSSStyles(style, anonymousReplacedElement);
		declaration.content.forEach((token) => {
			if (token.type === 0) anonymousReplacedElement.appendChild(document.createTextNode(token.value));
			else if (token.type === 22) {
				const img = document.createElement("img");
				img.src = token.value;
				img.style.opacity = "1";
				anonymousReplacedElement.appendChild(img);
			} else if (token.type === 18) {
				if (token.name === "attr") {
					const attr = token.values.filter(isIdentToken);
					if (attr.length && attr[0]) anonymousReplacedElement.appendChild(document.createTextNode(node.getAttribute(attr[0].value) || ""));
				} else if (token.name === "counter") {
					const [counter, counterStyle] = token.values.filter(nonFunctionArgSeparator);
					if (counter && isIdentToken(counter)) {
						const counterState = this.counters.getCounterValue(counter.value);
						const counterType = counterStyle && isIdentToken(counterStyle) ? listStyleType.parse(this.context, counterStyle.value) : 3;
						anonymousReplacedElement.appendChild(document.createTextNode(createCounterText(counterState, counterType, false)));
					}
				} else if (token.name === "counters") {
					const [counter, delim, counterStyle] = token.values.filter(nonFunctionArgSeparator);
					if (counter && isIdentToken(counter)) {
						const counterStates = this.counters.getCounterValues(counter.value);
						const counterType = counterStyle && isIdentToken(counterStyle) ? listStyleType.parse(this.context, counterStyle.value) : 3;
						const separator = delim && delim.type === 0 ? delim.value : "";
						const text = counterStates.map((value) => createCounterText(value, counterType, false)).join(separator);
						anonymousReplacedElement.appendChild(document.createTextNode(text));
					}
				}
			} else if (token.type === 20) switch (token.value) {
				case "open-quote":
					anonymousReplacedElement.appendChild(document.createTextNode(getQuote(declaration.quotes, this.quoteDepth++, true)));
					break;
				case "close-quote": {
					const hasOpenQuote = this.quoteDepth > 0;
					this.quoteDepth = Math.max(0, this.quoteDepth - 1);
					if (hasOpenQuote) anonymousReplacedElement.appendChild(document.createTextNode(getQuote(declaration.quotes, this.quoteDepth, false)));
					break;
				}
				default: anonymousReplacedElement.appendChild(document.createTextNode(token.value));
			}
		});
		anonymousReplacedElement.className = `${PSEUDO_HIDE_ELEMENT_CLASS_BEFORE} ${PSEUDO_HIDE_ELEMENT_CLASS_AFTER}`;
		const newClassName = pseudoElt === 0 ? ` ${PSEUDO_HIDE_ELEMENT_CLASS_BEFORE}` : ` ${PSEUDO_HIDE_ELEMENT_CLASS_AFTER}`;
		if (isSVGElementNode(clone)) clone.className.baseValue += newClassName;
		else clone.className += newClassName;
		return anonymousReplacedElement;
	}
};
var MAX_IMPORT_DEPTH = 32;
var EMBED_READY_TIMEOUT_MS = 50;
var importsReady = (sheet, depth = 0) => {
	if (depth > MAX_IMPORT_DEPTH) return true;
	try {
		const rules = sheet.cssRules;
		for (let i = 0; rules && i < rules.length; i++) {
			const rule = rules[i];
			if (rule && "styleSheet" in rule) {
				const child = rule.styleSheet;
				if (!child || !importsReady(child, depth + 1)) return false;
			}
		}
	} catch {}
	return true;
};
var sheetReady = (element) => !!element.sheet && importsReady(element.sheet);
var needsStylesheet = (link) => {
	if (link.disabled || !link.getAttribute("href")) return false;
	const rel = link.rel.toLowerCase().split(/\s+/);
	return rel.includes("stylesheet") && !rel.includes("alternate") && !sheetReady(link);
};
var waitForLoads = (pending, timeoutMs, signal, ready, timedOut) => {
	if (!pending.size || signal?.aborted) return Promise.resolve();
	return new Promise((resolve) => {
		let timer;
		let poll;
		const remove = (element) => {
			element.removeEventListener("load", loaded);
			element.removeEventListener("error", loaded);
			pending.delete(element);
		};
		const finish = () => {
			clearTimeout(timer);
			clearInterval(poll);
			signal?.removeEventListener("abort", finish);
			pending.forEach(remove);
			resolve();
		};
		const loaded = (event) => {
			remove(event.currentTarget);
			if (!pending.size) finish();
		};
		for (const element of pending) {
			element.addEventListener("load", loaded);
			element.addEventListener("error", loaded);
		}
		signal?.addEventListener("abort", finish, { once: true });
		if (timeoutMs > 0) timer = setTimeout(() => {
			if (timedOut) pending.forEach(timedOut);
			finish();
		}, timeoutMs);
		if (ready) poll = setInterval(() => {
			for (const element of pending) if (ready(element)) remove(element);
			if (!pending.size) finish();
		}, 50);
	});
};
var waitForListMarkers = (doc, listItems, imageTimeout, signal) => {
	if (!listItems.length || !doc.defaultView || signal?.aborted) return;
	const markers = /* @__PURE__ */ new Set();
	const seen = /* @__PURE__ */ new Set();
	for (const item of listItems) {
		const value = doc.defaultView.getComputedStyle(item).listStyleImage;
		if (!value.startsWith("url(") || seen.has(value)) continue;
		seen.add(value);
		const token = Parser.parseValue(value);
		if (token.type !== 22) continue;
		const image = doc.createElement("img");
		image.src = token.value;
		if (!image.complete) markers.add(image);
	}
	return waitForLoads(markers, imageTimeout, signal);
};
/**
* The clone is adopted after document.close(). Resources inserted then do
* not block the outer iframe load event (issues #245 and #259). Register
* listeners in the same task as adoption, including inside open shadow roots.
*/
var cloneResourcesReady = (doc, { logger, signal, stylesheetTimeout = STYLESHEET_READY_TIMEOUT_MS, imageTimeout = DEFAULT_IMAGE_TIMEOUT_MS } = {}) => {
	if (signal?.aborted) return Promise.resolve();
	const sheets = /* @__PURE__ */ new Set();
	const images = /* @__PURE__ */ new Set();
	const embeds = /* @__PURE__ */ new Set();
	const listItems = [];
	const collect = (root) => {
		const walker = doc.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
		for (let node = walker.nextNode(); node; node = walker.nextNode()) {
			const element = node;
			if (element.shadowRoot) collect(element.shadowRoot);
			switch (element.tagName) {
				case "LINK": {
					const link = element;
					if (needsStylesheet(link)) sheets.add(link);
					break;
				}
				case "STYLE": {
					const style = element;
					if (style.sheet && /@import/i.test(style.textContent ?? "") && !sheetReady(style)) sheets.add(style);
					break;
				}
				case "IMG": {
					const image = element;
					if (!image.complete && (image.src || image.srcset || image.currentSrc)) images.add(image);
					break;
				}
				case "LI":
					listItems.push(element);
					break;
				case "IFRAME":
				case "EMBED":
					if (element.hasAttribute("srcdoc") || element.getAttribute("src")) embeds.add(element);
					break;
				case "OBJECT": if (element.getAttribute("data")) embeds.add(element);
			}
		}
	};
	collect(doc);
	const stylesReady = waitForLoads(sheets, stylesheetTimeout, signal, sheetReady, (element) => {
		const source = element.tagName === "LINK" ? element.href : "@import";
		logger?.warn(`Stylesheet ${source} did not finish loading within ${stylesheetTimeout}ms`);
	});
	return Promise.all([
		stylesReady.then(() => waitForListMarkers(doc, listItems, imageTimeout, signal)),
		waitForLoads(images, imageTimeout, signal),
		waitForLoads(embeds, EMBED_READY_TIMEOUT_MS, signal)
	]).then(() => void 0);
};
/**
* AbortSignal helper utilities.
*/
/**
* Throw a DOMException if the given AbortSignal is already aborted.
* Used at checkpoints throughout the rendering pipeline to support
* cancellable renders.
*
* @param signal - The AbortSignal to check. If undefined or not aborted, this is a no-op.
* @throws {DOMException} With name 'AbortError' if the signal has been aborted.
*/
var throwIfAborted = (signal) => {
	if (signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
};
/** Stop waiting immediately on cancellation. Always observe the underlying
* promise and release the listener, even if the underlying work never settles. */
var waitWithAbort = (work, signal) => {
	if (!signal) return work;
	return new Promise((resolve, reject) => {
		const onAbort = () => reject(new DOMException("The operation was aborted.", "AbortError"));
		const cleanup = () => signal.removeEventListener("abort", onAbort);
		work.then((value) => {
			cleanup();
			resolve(value);
		}, (error) => {
			cleanup();
			reject(error);
		});
		if (signal.aborted) onAbort();
		else signal.addEventListener("abort", onAbort, { once: true });
	});
};
var trustedTypePolicies = /* @__PURE__ */ new WeakMap();
/**
* Resolve the Trusted Types policy used for writing the clone document.
* Returns null when Trusted Types are unavailable or the policy could not be
* created. A strict document may reject writes without a policy.
* @internal – exported for testing only.
*/
var resolveTrustedTypesPolicy = (ownerWindow) => {
	const factory = ownerWindow && ownerWindow.trustedTypes;
	if (!factory) return null;
	if (trustedTypePolicies.has(factory)) return trustedTypePolicies.get(factory) ?? null;
	let policy = null;
	try {
		policy = factory.getPolicy?.("html2canvas-pro") ?? factory.createPolicy("html2canvas-pro", { createHTML: (s) => s });
	} catch (e) {
		policy = null;
	}
	trustedTypePolicies.set(factory, policy);
	return policy;
};
var createIFrameContainer = (ownerDocument, bounds, customContainer) => {
	const cloneIframeContainer = ownerDocument.createElement("iframe");
	cloneIframeContainer.className = "html2canvas-container";
	cloneIframeContainer.style.visibility = "hidden";
	cloneIframeContainer.style.position = "fixed";
	cloneIframeContainer.style.left = "-10000px";
	cloneIframeContainer.style.top = "0px";
	cloneIframeContainer.width = bounds.width.toString();
	cloneIframeContainer.height = bounds.height.toString();
	const contentBox = [
		["width", `${bounds.width}px`],
		["height", `${bounds.height}px`],
		["min-width", "0px"],
		["max-width", "none"],
		["min-height", "0px"],
		["max-height", "none"],
		["box-sizing", "content-box"],
		["padding", "0px"],
		["border", "0"]
	];
	for (const [property, value] of contentBox) cloneIframeContainer.style.setProperty(property, value, "important");
	cloneIframeContainer.scrolling = "no";
	cloneIframeContainer.setAttribute(IGNORE_ATTRIBUTE, "true");
	(customContainer || ownerDocument.body).appendChild(cloneIframeContainer);
	return cloneIframeContainer;
};
/**
* Check readiness as soon as load fires. Poll only if the document is still
* being populated. The caller separately waits for styles, fonts and images.
* @internal – exported for testing only.
*/
var iframeLoader = (iframe, logger, signal) => {
	return new Promise((resolve, reject) => {
		const cloneWindow = iframe.contentWindow;
		if (!cloneWindow) return reject(`No window assigned for iframe`);
		const documentClone = cloneWindow.document;
		let interval;
		const cleanup = () => {
			clearInterval(interval);
			clearTimeout(watchdog);
			cloneWindow.onload = iframe.onload = null;
			signal?.removeEventListener("abort", onAbort);
		};
		const watchdog = setTimeout(() => {
			cleanup();
			reject(/* @__PURE__ */ new Error(`Cloned iframe did not fire its load event within ${IFRAME_LOAD_WATCHDOG_MS}ms`));
		}, IFRAME_LOAD_WATCHDOG_MS);
		const onAbort = () => {
			cleanup();
			reject(new DOMException("The operation was aborted.", "AbortError"));
		};
		const ready = () => documentClone.readyState === "complete" && !!documentClone.documentElement?.childNodes.length;
		cloneWindow.onload = iframe.onload = () => {
			cloneWindow.onload = iframe.onload = null;
			if (ready()) {
				cleanup();
				resolve(iframe);
				return;
			}
			const maxAttempts = Math.ceil(CLONE_READY_TIMEOUT_MS / 50);
			let attempts = 0;
			interval = setInterval(() => {
				attempts++;
				if (ready()) {
					cleanup();
					resolve(iframe);
				} else if (attempts >= maxAttempts) {
					cleanup();
					logger?.warn(`Cloned iframe did not become ready within ${CLONE_READY_TIMEOUT_MS / 1e3} seconds; continuing with a possibly incomplete document`);
					resolve(iframe);
				}
			}, 50);
		};
		if (signal) if (signal.aborted) onAbort();
		else signal.addEventListener("abort", onAbort, { once: true });
	});
};
/**
* Reduce a doctype component to characters that are inert inside a
* <!DOCTYPE ...> declaration. Doctype content is parsed as a declaration
* token, never as HTML markup, but the fields originate from the captured
* document — stripping markup delimiters and control characters here makes
* that property locally verifiable (and keeps the sanitizer guarantee even
* if a future serializer ever embeds the result elsewhere).
*/
var sanitizeDoctypePart = (value) => value.replace(/[<>&"'`\\]|[\u0000-\u001f\u007f]/g, "");
/**
* Serialise a document type declaration to an HTML string.
* @internal – exported for testing only, not part of the public API.
*/
var serializeDoctype = (doctype) => {
	let str = "";
	if (doctype) {
		str += "<!DOCTYPE ";
		if (doctype.name) str += sanitizeDoctypePart(doctype.name);
		if (doctype.internalSubset) str += " " + sanitizeDoctypePart(doctype.internalSubset);
		if (doctype.publicId) {
			str += " PUBLIC \"" + sanitizeDoctypePart(doctype.publicId) + "\"";
			if (doctype.systemId) str += " \"" + sanitizeDoctypePart(doctype.systemId) + "\"";
		} else if (doctype.systemId) str += " SYSTEM \"" + sanitizeDoctypePart(doctype.systemId) + "\"";
		str += ">";
	}
	return str;
};
var restoreOwnerScroll = (ownerDocument, x, y) => {
	if (ownerDocument && ownerDocument.defaultView && (x !== ownerDocument.defaultView.pageXOffset || y !== ownerDocument.defaultView.pageYOffset)) ownerDocument.defaultView.scrollTo(x, y);
};
var restoreNodeScroll = ([element, x, y]) => {
	element.scrollLeft = x;
	element.scrollTop = y;
};
/**
* Point the clone's relative URLs at the source document.
* @internal – exported for testing only, not part of the public API.
*/
var addBase = (targetELement, baseUri) => {
	const baseNode = targetELement.ownerDocument.createElement("base");
	baseNode.href = baseUri;
	const headEle = targetELement.getElementsByTagName("head").item(0);
	headEle?.insertBefore(baseNode, headEle?.firstChild ?? null);
};
var populateClone = async (context, ownerDocument, documentClone, mount, signal) => {
	const ownerWindow = ownerDocument.defaultView;
	const scrollX = ownerWindow.pageXOffset;
	const scrollY = ownerWindow.pageYOffset;
	const baseUri = ownerDocument.baseURI;
	documentClone.open();
	const rawHTML = serializeDoctype(ownerDocument.doctype) + "<html></html>";
	try {
		const policy = resolveTrustedTypesPolicy(ownerWindow);
		documentClone.write(policy ? policy.createHTML(rawHTML) : rawHTML);
	} catch {
		documentClone.write(rawHTML);
	} finally {
		restoreOwnerScroll(ownerDocument, scrollX, scrollY);
	}
	documentClone.close();
	const adoptedNode = documentClone.adoptNode(mount.documentElement);
	addBase(adoptedNode, baseUri);
	documentClone.replaceChild(adoptedNode, documentClone.documentElement);
	await cloneResourcesReady(documentClone, {
		logger: context.logger,
		signal,
		imageTimeout: mount.imageTimeout
	});
};
var mountCloneInIFrame = async (context, ownerDocument, windowSize, mount) => {
	const { signal, onclone, clonedReferenceElement: referenceElement } = mount;
	throwIfAborted(signal);
	if (!referenceElement) throw new Error(`Error finding the ${mount.referenceElementName} in the cloned document`);
	const iframe = createIFrameContainer(ownerDocument, windowSize, mount.container);
	const controller = new AbortController();
	const abort = () => controller.abort();
	try {
		const cloneWindow = iframe.contentWindow;
		if (!cloneWindow) throw new Error("Unable to find iframe window");
		const documentClone = cloneWindow.document;
		signal?.addEventListener("abort", abort, { once: true });
		throwIfAborted(signal);
		await Promise.all([iframeLoader(iframe, context.logger, controller.signal), populateClone(context, ownerDocument, documentClone, mount, controller.signal)]);
		throwIfAborted(signal);
		const fontsReady = documentClone.fonts?.ready;
		if (fontsReady) {
			await waitWithAbort(fontsReady, signal);
			throwIfAborted(signal);
		}
		mount.scrolledElements.forEach(restoreNodeScroll);
		cloneWindow.scrollTo(windowSize.left, windowSize.top);
		if (typeof onclone === "function") {
			await waitWithAbort(Promise.resolve().then(() => onclone(documentClone, referenceElement)), signal);
			throwIfAborted(signal);
		}
		cloneWindow.scrollTo(windowSize.left, windowSize.top);
		if (/AppleWebKit/g.test(navigator.userAgent) && (cloneWindow.scrollY !== windowSize.top || cloneWindow.scrollX !== windowSize.left)) {
			context.logger.warn("Unable to restore scroll position for cloned document");
			context.adjustWindowBounds(cloneWindow.scrollX - windowSize.left, cloneWindow.scrollY - windowSize.top);
		}
		return iframe;
	} catch (error) {
		abort();
		iframe.remove();
		throw error;
	} finally {
		signal?.removeEventListener("abort", abort);
	}
};
/**
* Find the parent ShadowRoot of an element, if any
* @param element - The element to check
* @returns The parent ShadowRoot or null
*/
var findParentShadowRoot = (element) => {
	let current = element;
	while (current) {
		if (current.parentNode && current.parentNode.host) return current.parentNode;
		const root = current.getRootNode();
		if (root && root !== current.ownerDocument && root.host) return root;
		current = current.parentNode;
	}
	return null;
};
var DocumentCloner = class {
	context;
	options;
	scrolledElements;
	referenceElement;
	clonedReferenceElement;
	documentElement;
	counters;
	pseudoContents;
	slotCloner;
	svgUseTargets = /* @__PURE__ */ new WeakSet();
	constructor(context, element, options) {
		this.context = context;
		this.options = options;
		this.scrolledElements = [];
		this.referenceElement = element;
		this.counters = new CounterState();
		this.pseudoContents = new PseudoContentResolver(context, this.counters);
		this.slotCloner = new SlotCloner((node, copyStyles) => this.cloneNode(node, copyStyles), {
			ignoreElements: options.ignoreElements,
			copyStyles: options.copyStyles ?? true,
			cspNonce: options.cspNonce
		}, context);
		if (!element.ownerDocument) throw new Error("Cloned element does not have an owner document");
		if (!this.options.iframeContainer) {
			const shadowRoot = findParentShadowRoot(element);
			if (shadowRoot) this.options.iframeContainer = shadowRoot;
		}
		this.collectSVGUses(element.ownerDocument);
		this.documentElement = this.cloneNode(element.ownerDocument.documentElement, false);
		this.appendDocumentAdoptedStyles(element.ownerDocument);
		this.appendPseudoHideStyles();
	}
	collectSVGUses(root) {
		for (const use of root.querySelectorAll("use")) {
			const href = use.getAttribute("href") ?? use.getAttribute("xlink:href");
			if (href?.startsWith("#")) {
				const target = root.getElementById(href.slice(1));
				if (target) this.svgUseTargets.add(target);
			}
		}
	}
	/**
	* Re-materialise the source document's constructable stylesheets
	* (document.adoptedStyleSheets) as a <style> at the end of the clone's
	* <head>: cloneNode never carries them, and they cascade after all author
	* sheets, which appending last approximates.
	*
	* Skipped when computed styles are inlined per element (copyStyles), like
	* the other stylesheet-cloning paths.
	*/
	appendDocumentAdoptedStyles(ownerDocument) {
		if (this.options.copyStyles) return;
		const sheets = ownerDocument.adoptedStyleSheets;
		if (!sheets || sheets.length === 0) return;
		const head = this.documentElement.getElementsByTagName("head").item(0);
		if (!head) return;
		const style = createAdoptedStylesElement(this.documentElement.ownerDocument ?? ownerDocument, sheets, this.options.cspNonce);
		if (style) head.appendChild(style);
	}
	/**
	* Add the rules that hide the source ::before / ::after (the clone draws
	* them as surrogate elements) to the clone's <head>. Inside <body> the
	* <style> would be one of its children, and `body > :first-child`,
	* `:nth-child()` and sibling selectors would match the wrong elements.
	*/
	appendPseudoHideStyles() {
		createPseudoHideStyles(this.documentElement.getElementsByTagName("head").item(0) ?? this.documentElement, this.options.cspNonce);
	}
	toIFrame(ownerDocument, windowSize) {
		return mountCloneInIFrame(this.context, ownerDocument, windowSize, {
			documentElement: this.documentElement,
			clonedReferenceElement: this.clonedReferenceElement,
			referenceElementName: this.referenceElement.nodeName,
			scrolledElements: this.scrolledElements,
			onclone: this.options.onclone,
			container: this.options.iframeContainer,
			imageTimeout: this.options.imageTimeout,
			signal: this.options.signal
		});
	}
	createElementClone(node) {
		if (isDebugging(node, 2)) debugger;
		if (isCanvasElement(node)) return this.createCanvasClone(node);
		if (isVideoElement(node)) return this.createVideoClone(node);
		if (isStyleElement(node)) return this.createStyleClone(node);
		const clone = node.cloneNode(false);
		if (isImageElement(clone) && clone.loading === "lazy") clone.loading = "eager";
		if (isCustomElement(clone) && !isSVGElementNode(clone)) return this.createCustomElementClone(node, clone);
		return clone;
	}
	createCustomElementClone(originalNode, clonedNode) {
		const clone = originalNode.ownerDocument.createElement("div");
		clone.className = clonedNode.className;
		copyCSSStyles(clonedNode.style, clone);
		const attributes = clonedNode.attributes;
		for (let i = 0; i < attributes.length; i++) {
			const attr = attributes.item(i);
			if (attr && attr.name !== "class" && attr.name !== "style") clone.setAttribute(attr.name, attr.value);
		}
		if (originalNode.shadowRoot) try {
			clone.attachShadow({ mode: "open" });
		} catch (e) {
			this.context.logger.error("Failed to attach shadow root to custom element clone:", e);
		}
		return clone;
	}
	createStyleClone(node) {
		const style = node.cloneNode(false);
		if (this.options.cspNonce) style.nonce = this.options.cspNonce;
		try {
			const rules = node.sheet?.cssRules;
			if (rules) {
				style.textContent = Array.from(rules, (rule) => rule.cssText).join("\n");
				return style;
			}
		} catch (e) {
			this.context.logger.error("Unable to access cssRules property", e);
			if (e.name !== "SecurityError") throw e;
		}
		style.textContent = node.textContent;
		return style;
	}
	createCanvasClone(canvas) {
		if (this.options.inlineImages && canvas.ownerDocument) {
			const img = canvas.ownerDocument.createElement("img");
			try {
				img.src = canvas.toDataURL();
				return img;
			} catch (e) {
				this.context.logger.info(`Unable to inline canvas contents, canvas is tainted`, canvas);
			}
		}
		const clonedCanvas = canvas.cloneNode(false);
		try {
			clonedCanvas.width = canvas.width;
			clonedCanvas.height = canvas.height;
			const ctx = canvas.getContext("2d");
			const clonedCtx = clonedCanvas.getContext("2d", { willReadFrequently: true });
			if (clonedCtx) if (!this.options.allowTaint && ctx) clonedCtx.putImageData(ctx.getImageData(0, 0, canvas.width, canvas.height), 0, 0);
			else {
				const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
				if (gl) {
					if (gl.getContextAttributes()?.preserveDrawingBuffer === false) this.context.logger.warn("Unable to clone WebGL context as it has preserveDrawingBuffer=false", canvas);
				}
				clonedCtx.drawImage(canvas, 0, 0);
			}
			return clonedCanvas;
		} catch (e) {
			this.context.logger.info(`Unable to clone canvas as it is tainted`, canvas);
		}
		return clonedCanvas;
	}
	createVideoClone(video) {
		const canvas = video.ownerDocument.createElement("canvas");
		canvas.width = video.offsetWidth;
		canvas.height = video.offsetHeight;
		const ctx = canvas.getContext("2d");
		try {
			if (ctx) {
				ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
				if (!this.options.allowTaint) ctx.getImageData(0, 0, canvas.width, canvas.height);
			}
			return canvas;
		} catch (e) {
			this.context.logger.info(`Unable to clone video as it is tainted`, video);
		}
		const blankCanvas = video.ownerDocument.createElement("canvas");
		blankCanvas.width = video.offsetWidth;
		blankCanvas.height = video.offsetHeight;
		return blankCanvas;
	}
	appendChildNode(clone, child, copyStyles) {
		this.slotCloner.appendChildNode(clone, child, copyStyles);
	}
	/**
	* Clone child nodes from source element to clone element.
	* Delegates to SlotCloner which handles shadow DOM, slots, and light DOM.
	*/
	cloneChildNodes(node, clone, copyStyles) {
		this.slotCloner.cloneChildNodes(node, clone, copyStyles);
	}
	cloneNode(node, copyStyles) {
		if (isTextNode(node)) return (node.ownerDocument ?? document).createTextNode(node.data);
		if (!node.ownerDocument) return node.cloneNode(false);
		const window = node.ownerDocument.defaultView;
		if (window && isElementNode(node) && (isHTMLElementNode(node) || isSVGElementNode(node))) {
			if (node.shadowRoot) this.collectSVGUses(node.shadowRoot);
			if (node.parentElement && this.svgUseTargets.has(node.parentElement)) this.svgUseTargets.add(node);
			const clone = this.createElementClone(node);
			clone.style.transitionProperty = "none";
			const style = window.getComputedStyle(node);
			const checkPseudoElements = canHavePseudoElements(node);
			if (this.referenceElement === node && isHTMLElementNode(clone)) this.clonedReferenceElement = clone;
			this.counters.parse(new CSSParsedCounterDeclaration(this.context, style));
			this.counters.pushScope();
			if (checkPseudoElements) {
				const styleBefore = window.getComputedStyle(node, ":before");
				const before = this.pseudoContents.resolvePseudoContent(node, clone, styleBefore, 0);
				if (before) clone.insertBefore(before, clone.firstChild);
			}
			if (isCustomElement(node)) copyStyles = true;
			if (!isVideoElement(node) && !isStyleElement(node)) this.cloneChildNodes(node, clone, copyStyles);
			if (checkPseudoElements) {
				const styleAfter = window.getComputedStyle(node, ":after");
				const after = this.pseudoContents.resolvePseudoContent(node, clone, styleAfter, 1);
				if (after) clone.appendChild(after);
			}
			this.counters.popScope();
			if (style && this.options.copyStyles && !isIFrameElement(node) || copyStyles) copyCSSStyles(style, clone);
			else if (style && isSVGElementNode(node) && isSVGElementNode(clone)) copySVGStyles(style, clone, node.parentElement && this.svgUseTargets.has(node) ? window.getComputedStyle(node.parentElement) : void 0);
			if (node.scrollTop !== 0 || node.scrollLeft !== 0) this.scrolledElements.push([
				clone,
				node.scrollLeft,
				node.scrollTop
			]);
			if ((isTextareaElement(node) || isSelectElement(node)) && (isTextareaElement(clone) || isSelectElement(clone))) clone.value = node.value;
			return clone;
		}
		return node.cloneNode(false);
	}
	static destroy(container) {
		if (container.parentNode) {
			container.parentNode.removeChild(container);
			return true;
		}
		return false;
	}
};
/**
* Normalize element styles for accurate rendering
* This includes disabling animations and neutralizing transforms.
*/
var DOMNormalizer = class {
	/**
	* Normalize a single element and return original styles.
	*
	* ## Why we replace transforms with an identity value instead of "none"
	*
	* `getBoundingClientRect()` returns visual (post-transform) coordinates, so we
	* must neutralize any active transform before measuring element bounds.
	*
	* The naive approach of setting `transform: none` (or `rotate: none`) has a
	* critical side-effect: per **CSS Transforms Level 2**, an element whose
	* `transform` is non-none automatically becomes the **containing block** for
	* all of its `position: absolute` *and* `position: fixed` descendants.
	* Setting it to `none` destroys that role, causing children to resolve their
	* percentage dimensions and offsets against an unintended ancestor — which
	* produces completely wrong bounds.
	*
	* Solution: instead of removing the transform, we replace it with a visually
	* inert identity value:
	*
	* - `transform: scale(0.5)` → `transform: translate(0, 0)`
	*   - `translate(0, 0)` is an identity transform (no visual change, no layout shift).
	*   - `getBoundingClientRect()` returns the same layout-space coordinates as
	*     if there were no transform at all.
	*   - Because the value is still non-none, the element **remains a containing
	*     block** for both `position: absolute` and `position: fixed` descendants.
	*
	* - `rotate: 45deg` → `rotate: 0deg`
	*   - `0deg` is the identity rotation; `0deg ≠ none`, so the same containing-
	*     block guarantee holds.
	*
	* @param element - Element to normalize
	* @param styles - Parsed CSS styles
	* @returns Original inline style for restoration, if anything changed
	*/
	static normalizeElement(element, styles) {
		const transformed = styles.isTransformed();
		const animated = styles.animationDuration.some((duration) => duration > 0);
		if (!transformed && !animated || !isHTMLElementNode(element) && !isSVGElementNode(element)) return;
		const original = { inline: element.getAttribute("style") };
		const style = element.style;
		if (animated) style.setProperty("animation-duration", "0s", "important");
		if (transformed) style.setProperty("transform", "translate(0, 0)", "important");
		if (styles.rotate !== null) style.setProperty("rotate", "0deg", "important");
		if (styles.translate !== null) style.setProperty("translate", "0px", "important");
		if (styles.scale !== null) style.setProperty("scale", "1", "important");
		return original;
	}
	static restoreElement(element, original) {
		if (!original) return;
		if (original.inline === null) element.removeAttribute("style");
		else element.setAttribute("style", original.inline);
	}
};
var SVG_NS$1 = "http://www.w3.org/2000/svg";
var XLINK_NS = "http://www.w3.org/1999/xlink";
var REGION_DEFAULTS = {
	x: "-10%",
	y: "-10%",
	width: "120%",
	height: "120%"
};
var PRESENTATION_PROPERTIES = [
	"color-interpolation-filters",
	"flood-color",
	"flood-opacity",
	"lighting-color"
];
var REFERENCE_RE = /^(["']?)(#[^"'\s()]+)\1$/;
var URL_RE = /url\(\s*([^)]*?)\s*\)/g;
/** The `#id` of a same-document url() body (`"#id"`, `'#id'` or `#id`), or null. */
var parseFilterReference = (body) => {
	const match = REFERENCE_RE.exec(body.trim());
	return match ? match[2] : null;
};
/**
* Resolve every same-document url() reference of a computed filter value.
* References that cannot be expressed in the serialized SVG are left out, so
* the compositor rejects the chain and the subtree keeps the legacy renderer.
*/
function resolveFilterReferences(element, filter, box) {
	if (!filter || filter.indexOf("url(") === -1) return void 0;
	const references = /* @__PURE__ */ new Map();
	const seen = /* @__PURE__ */ new Set();
	for (const match of filter.matchAll(URL_RE)) {
		const ref = parseFilterReference(match[1]);
		if (!ref || seen.has(ref)) continue;
		seen.add(ref);
		const reference = resolveFilterReference(element.ownerDocument, ref, box);
		if (reference) references.set(ref, reference);
	}
	return references;
}
function resolveFilterReference(document, ref, box) {
	const source = document.getElementById(ref.slice(1));
	if (!source || source.namespaceURI !== SVG_NS$1 || source.localName !== "filter") return null;
	if (!isSelfContained(source)) return null;
	const region = filterRegion(source, box);
	if (!region) return null;
	const copy = source.cloneNode(true);
	inlinePresentation(source, copy);
	copy.removeAttribute("id");
	copy.setAttribute("filterUnits", "userSpaceOnUse");
	Object.keys(region).forEach((name) => copy.setAttribute(name, String(region[name])));
	const outset = Math.max(0, -region.x, -region.y, region.x + region.width - box.width, region.y + region.height - box.height);
	return {
		element: copy,
		region,
		outset: Math.ceil(outset)
	};
}
var hasHref = (node) => node.hasAttribute("href") || node.hasAttributeNS(XLINK_NS, "href");
function isSelfContained(source) {
	if (source.getAttribute("primitiveUnits") === "objectBoundingBox" || hasHref(source)) return false;
	for (const primitive of Array.from(source.querySelectorAll("*"))) {
		if (primitive.localName === "feImage" || hasHref(primitive)) return false;
		for (const name of [
			"x",
			"y",
			"width",
			"height"
		]) if ((primitive.getAttribute(name) ?? "").indexOf("%") !== -1) return false;
	}
	return true;
}
function filterRegion(source, box) {
	const boundingBox = source.getAttribute("filterUnits") !== "userSpaceOnUse";
	const read = (name, size) => {
		const raw = (source.getAttribute(name) ?? (boundingBox ? REGION_DEFAULTS[name] : "")).trim();
		if (raw === "") return null;
		const percentage = raw.endsWith("%");
		const value = Number(percentage ? raw.slice(0, -1) : raw.replace(/px$/, ""));
		if (!Number.isFinite(value)) return null;
		if (boundingBox) return (percentage ? value / 100 : value) * size;
		return percentage ? null : value;
	};
	const x = read("x", box.width);
	const y = read("y", box.height);
	const width = read("width", box.width);
	const height = read("height", box.height);
	if (x === null || y === null || width === null || height === null || width <= 0 || height <= 0) return null;
	return {
		x,
		y,
		width,
		height
	};
}
function inlinePresentation(source, copy) {
	const view = source.ownerDocument.defaultView;
	if (!view) return;
	const sources = [source, ...Array.from(source.querySelectorAll("*"))];
	const copies = [copy, ...Array.from(copy.querySelectorAll("*"))];
	sources.forEach((node, index) => {
		const style = view.getComputedStyle(node);
		for (const property of PRESENTATION_PROPERTIES) {
			const value = style.getPropertyValue(property);
			if (value) copies[index]?.setAttribute(property, value);
		}
	});
}
var DEFAULT_INSET_BORDER_COLOR = 4008636159;
var useDefaultInsetBorderColor = (styles) => {
	if (styles.borderTopStyle === 7 && styles.borderTopColor === styles.color) styles.borderTopColor = DEFAULT_INSET_BORDER_COLOR;
	if (styles.borderRightStyle === 7 && styles.borderRightColor === styles.color) styles.borderRightColor = DEFAULT_INSET_BORDER_COLOR;
	if (styles.borderBottomStyle === 7 && styles.borderBottomColor === styles.color) styles.borderBottomColor = DEFAULT_INSET_BORDER_COLOR;
	if (styles.borderLeftStyle === 7 && styles.borderLeftColor === styles.color) styles.borderLeftColor = DEFAULT_INSET_BORDER_COLOR;
};
var ElementContainer = class {
	context;
	styles;
	textNodes = [];
	elements = [];
	bounds;
	/**
	* Bounds of the <legend> child of a <fieldset>, when present. Browsers break
	* the fieldset's top border where the legend sits; the renderer uses these
	* bounds to leave a matching gap (issue #227).
	*/
	legendBounds;
	/**
	* Same-document `filter: url(#id)` references, resolved while the cloned
	* DOM is available. The surface compositor renders them in an SVG pass.
	*/
	filterReferences;
	createsStackingContext = false;
	createsRealStackingContext = false;
	isListOwner = false;
	debugRender = false;
	originalStyles;
	originalElement;
	constructor(context, element, options = {}) {
		this.context = context;
		if (isDebugging(element, 3)) debugger;
		this.styles = new CSSParsedDeclaration(context, context.config.window.getComputedStyle(element, null));
		if (element.tagName === "HR" || element.tagName === "IFRAME") useDefaultInsetBorderColor(this.styles);
		if (options.normalizeDom !== false) {
			this.originalStyles = DOMNormalizer.normalizeElement(element, this.styles);
			if (this.originalStyles) this.originalElement = element;
		}
		this.bounds = parseBounds(this.context, element);
		if (element.tagName === "FIELDSET") {
			const legend = element.querySelector(":scope > legend");
			if (legend) {
				const legendBounds = parseBounds(this.context, legend);
				this.legendBounds = legendBounds;
				const borderBoxTop = legendBounds.top + legendBounds.height / 2 - this.styles.borderTopWidth / 2;
				this.bounds = new Bounds(this.bounds.left, borderBoxTop, this.bounds.width, this.bounds.height - (borderBoxTop - this.bounds.top));
			}
		}
		this.filterReferences = resolveFilterReferences(element, this.styles.filter, this.bounds);
		if (isDebugging(element, 4)) this.debugRender = true;
	}
	/**
	* Restore original element styles (if normalized)
	* Call this after rendering is complete to clean up DOM state
	*/
	restore() {
		if (this.originalStyles && this.originalElement) {
			DOMNormalizer.restoreElement(this.originalElement, this.originalStyles);
			this.originalStyles = void 0;
			this.originalElement = void 0;
		}
	}
	/**
	* Recursively restore all elements in the tree
	* Call this on the root container after rendering is complete
	*/
	restoreTree() {
		this.restore();
		for (const child of this.elements) child.restoreTree();
	}
};
/**
* Runtime feature detection.
*
* Probes are lazy and memoized. Test rendering behavior instead of
* assuming all versions of a browser paint the same way.
* Dead probes (IE-era CORS XHR / XHR response-type checks) were removed —
* every supported browser exposes `crossOrigin`, `responseType` and
* `withCredentials`; Intl.Segmenter is used unconditionally.
*/
var testRangeBounds = (document) => {
	const TEST_HEIGHT = 123;
	if (document.createRange) {
		const range = document.createRange();
		if (range.getBoundingClientRect) {
			const testElement = document.createElement("boundtest");
			testElement.style.height = `${TEST_HEIGHT}px`;
			testElement.style.display = "block";
			document.body.appendChild(testElement);
			range.selectNode(testElement);
			const rangeBounds = range.getBoundingClientRect();
			const rangeHeight = Math.round(rangeBounds.height);
			document.body.removeChild(testElement);
			if (rangeHeight === TEST_HEIGHT) return true;
		}
	}
	return false;
};
var testCORS = () => typeof new Image().crossOrigin !== "undefined";
var testSVG = (document) => {
	const img = new Image();
	const canvas = document.createElement("canvas");
	const ctx = canvas.getContext("2d");
	if (!ctx) return false;
	img.src = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'></svg>`;
	try {
		ctx.drawImage(img, 0, 0);
		canvas.toDataURL();
	} catch (e) {
		return false;
	}
	return true;
};
var createForeignObjectSVG = (width, height, x, y, node) => {
	const ownerDocument = node.ownerDocument ?? document;
	const xmlns = "http://www.w3.org/2000/svg";
	const svg = ownerDocument.createElementNS(xmlns, "svg");
	const foreignObject = ownerDocument.createElementNS(xmlns, "foreignObject");
	svg.setAttributeNS(null, "width", width.toString());
	svg.setAttributeNS(null, "height", height.toString());
	foreignObject.setAttributeNS(null, "width", "100%");
	foreignObject.setAttributeNS(null, "height", "100%");
	foreignObject.setAttributeNS(null, "x", x.toString());
	foreignObject.setAttributeNS(null, "y", y.toString());
	foreignObject.setAttributeNS(null, "externalResourcesRequired", "true");
	svg.appendChild(foreignObject);
	foreignObject.appendChild(node);
	return svg;
};
var loadSerializedSVG = (svg) => {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.onload = () => resolve(img);
		img.onerror = reject;
		img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
	});
};
var testShadowSnapping = () => {
	try {
		const canvas = document.createElement("canvas");
		canvas.width = 4;
		canvas.height = 1;
		const ctx = canvas.getContext("2d");
		if (!ctx) return false;
		ctx.shadowColor = "#000";
		ctx.shadowOffsetX = 2.5;
		ctx.fillRect(0, 0, 1, 1);
		const { data } = ctx.getImageData(2, 0, 2, 1);
		return data[3] === 0 && data[7] === 255 || data[3] === 255 && data[7] === 0;
	} catch {
		return false;
	}
};
var testLayerOrder = () => {
	if (typeof document === "undefined" || !document.body || !document.elementsFromPoint) return true;
	const grid = document.createElement("div");
	const first = document.createElement("div");
	const last = document.createElement("div");
	grid.style.cssText = "all:initial;position:fixed;display:grid;inset:0 auto auto 0;width:2px;height:2px;opacity:0;contain:strict";
	first.style.cssText = last.style.cssText = "all:initial;display:block;grid-area:1/1;width:2px;height:2px;z-index:1";
	first.style.order = "1";
	grid.append(first, last);
	document.body.appendChild(grid);
	try {
		const hits = document.elementsFromPoint(1, 1);
		return hits.indexOf(last) < 0 || hits.indexOf(first) <= hits.indexOf(last);
	} finally {
		grid.remove();
	}
};
var FEATURES = {
	get SUPPORT_LAYER_ORDER() {
		const value = testLayerOrder();
		Object.defineProperty(FEATURES, "SUPPORT_LAYER_ORDER", { value });
		return value;
	},
	get SNAPS_SHADOW_OFFSETS() {
		const value = testShadowSnapping();
		Object.defineProperty(FEATURES, "SNAPS_SHADOW_OFFSETS", { value });
		return value;
	},
	get SUPPORT_RANGE_BOUNDS() {
		"use strict";
		const value = testRangeBounds(document);
		Object.defineProperty(FEATURES, "SUPPORT_RANGE_BOUNDS", { value });
		return value;
	},
	get SUPPORT_SVG_DRAWING() {
		"use strict";
		const value = testSVG(document);
		Object.defineProperty(FEATURES, "SUPPORT_SVG_DRAWING", { value });
		return value;
	},
	get SUPPORT_CORS_IMAGES() {
		"use strict";
		const value = testCORS();
		Object.defineProperty(FEATURES, "SUPPORT_CORS_IMAGES", { value });
		return value;
	}
};
/**
* Scripts whose letters join into connected forms (Arabic and its extensions,
* Syriac, Presentation Forms). Drawing these one grapheme at a time loses the
* contextual shapes and, because graphemes are in logical order, paints
* right-to-left words reversed.
*/
var CURSIVE_CHAR_REGEX = /[\u0600-\u06FF\u0700-\u074F\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
var hasCursiveCharacters = (text) => CURSIVE_CHAR_REGEX.test(text);
var TextBounds = class {
	text;
	bounds;
	constructor(text, bounds) {
		this.text = text;
		this.bounds = bounds;
	}
};
var parseTextBounds = (context, value, styles, node) => {
	const textBounds = [];
	const decorated = styles.textDecorationLine.length > 0;
	if (!value || !decorated && !value.trim()) return textBounds;
	const spaced = styles.letterSpacing !== 0;
	const granularity = isVerticalWritingMode(styles.writingMode) || spaced && !hasCursiveCharacters(value) ? "grapheme" : "word";
	const segments = getSegmenter(granularity).segment(value);
	if (!FEATURES.SUPPORT_RANGE_BOUNDS) return measureWithWrappers(context, node, segments, decorated);
	let range;
	for (const { segment: text, index: offset } of segments) {
		if (!decorated && !text.trim()) continue;
		range ??= node.ownerDocument.createRange();
		range.setStart(node, offset);
		range.setEnd(node, offset + text.length);
		const rects = range.getClientRects();
		if (granularity === "grapheme" || rects.length <= 1 && (!spaced || hasCursiveCharacters(text))) textBounds.push(new TextBounds(text, Bounds.fromDOMRectList(context, rects)));
		else for (const { segment, index } of getSegmenter("grapheme").segment(text)) {
			range.setStart(node, offset + index);
			range.setEnd(node, offset + index + segment.length);
			textBounds.push(new TextBounds(segment, Bounds.fromDOMRectList(context, range.getClientRects())));
		}
	}
	return textBounds;
};
var measureWithWrappers = (context, node, segments, decorated) => {
	const doc = node.ownerDocument;
	const parent = node.parentNode;
	const replacement = doc.createElement("html2canvaswrapper");
	const fragments = [];
	for (const { segment } of segments) {
		if (!decorated && !segment.trim()) {
			replacement.appendChild(doc.createTextNode(segment));
			continue;
		}
		const wrapper = doc.createElement("html2canvaswrapper");
		wrapper.textContent = segment;
		fragments.push(wrapper);
		replacement.appendChild(wrapper);
	}
	parent?.replaceChild(replacement, node);
	try {
		return fragments.map((element) => new TextBounds(element.textContent ?? "", parent ? parseBounds(context, element) : Bounds.EMPTY));
	} finally {
		parent?.replaceChild(node, replacement);
	}
};
var segmenterCache = /* @__PURE__ */ new Map();
var getSegmenter = (granularity) => {
	let segmenter = segmenterCache.get(granularity);
	if (!segmenter) {
		segmenter = new Intl.Segmenter(void 0, { granularity });
		segmenterCache.set(granularity, segmenter);
	}
	return segmenter;
};
var segmentGraphemes = (value) => value.length === 1 ? [value] : Array.from(getSegmenter("grapheme").segment(value), (s) => s.segment);
var TextContainer = class {
	text;
	textBounds;
	constructor(context, node, styles) {
		const original = node.data;
		this.text = transform(original, styles.textTransform);
		if (this.text.length === original.length) {
			this.textBounds = parseTextBounds(context, this.text, styles, node);
			return;
		}
		try {
			node.data = this.text;
			this.textBounds = parseTextBounds(context, this.text, styles, node);
		} finally {
			node.data = original;
		}
	}
};
var transform = (text, transform) => {
	switch (transform) {
		case 1: return text.toLowerCase();
		case 3: return text.replace(CAPITALIZE, capitalize);
		case 2: return text.toUpperCase();
		default: return text;
	}
};
var CAPITALIZE = /(^|\s|:|-|\(|\))([a-z])/g;
var capitalize = (m, p1, p2) => {
	if (m.length > 0) return p1 + p2.toUpperCase();
	return m;
};
var ImageElementContainer = class extends ElementContainer {
	src;
	intrinsicWidth;
	intrinsicHeight;
	constructor(context, img, options = {}) {
		super(context, img, options);
		this.src = img.currentSrc || img.src;
		this.intrinsicWidth = img.naturalWidth;
		this.intrinsicHeight = img.naturalHeight;
		if (this.src) this.context.cache.addImage(this.src);
	}
};
var CanvasElementContainer = class extends ElementContainer {
	canvas;
	intrinsicWidth;
	intrinsicHeight;
	constructor(context, canvas, options = {}) {
		super(context, canvas, options);
		this.canvas = canvas;
		this.intrinsicWidth = canvas.width;
		this.intrinsicHeight = canvas.height;
	}
};
var BOX_OFFSET_PROPERTIES = [
	"position",
	"inset",
	"top",
	"right",
	"bottom",
	"left",
	"inset-inline",
	"inset-inline-start",
	"inset-inline-end",
	"inset-block",
	"inset-block-start",
	"inset-block-end",
	"margin",
	"margin-top",
	"margin-right",
	"margin-bottom",
	"margin-left",
	"margin-inline",
	"margin-inline-start",
	"margin-inline-end",
	"margin-block",
	"margin-block-start",
	"margin-block-end"
];
var includeUseTargets = (source, copy) => {
	const uses = copy.getElementsByTagName("use");
	if (!uses.length) return;
	const root = source.getRootNode();
	if (!("getElementById" in root)) return;
	const seen = /* @__PURE__ */ new Set();
	let defs;
	for (let i = 0; i < uses.length; i++) {
		const use = uses.item(i);
		const href = use.getAttribute("href") ?? use.getAttribute("xlink:href");
		if (!href?.startsWith("#") || seen.has(href)) continue;
		seen.add(href);
		const target = root.getElementById(href.slice(1));
		if (!target || target.namespaceURI !== copy.namespaceURI || source.contains(target) || target.contains(source)) continue;
		if (!defs) {
			defs = copy.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "defs");
			copy.appendChild(defs);
		}
		defs.appendChild(target.cloneNode(true));
	}
};
var serializeWithoutBoxOffsets = (serializer, img, size) => {
	const copy = img.cloneNode(true);
	includeUseTargets(img, copy);
	if (size) {
		copy.setAttribute("width", `${size.width}px`);
		copy.setAttribute("height", `${size.height}px`);
	}
	const style = copy.getAttribute("style");
	if (style && /(?:^|;)\s*(?:margin|inset|position|top|right|bottom|left)\b/i.test(style)) for (const property of BOX_OFFSET_PROPERTIES) copy.style.removeProperty(property);
	return serializer.serializeToString(copy);
};
var SVGElementContainer = class extends ElementContainer {
	svg;
	intrinsicWidth;
	intrinsicHeight;
	constructor(context, img, options = {}) {
		super(context, img, options);
		const serialized = serializeWithoutBoxOffsets(new XMLSerializer(), img, this.bounds);
		this.svg = `data:image/svg+xml,${encodeURIComponent(serialized)}`;
		this.intrinsicWidth = this.bounds.width;
		this.intrinsicHeight = this.bounds.height;
		this.context.cache.addImage(this.svg);
	}
};
var LIElementContainer = class extends ElementContainer {
	value;
	constructor(context, element, options = {}) {
		super(context, element, options);
		this.value = element.value;
	}
};
var OLElementContainer = class extends ElementContainer {
	start;
	reversed;
	hasStart;
	constructor(context, element, options = {}) {
		super(context, element, options);
		this.start = element.start;
		this.reversed = typeof element.reversed === "boolean" && element.reversed === true;
		this.hasStart = element.hasAttribute("start");
	}
};
var CHECKBOX_BORDER_RADIUS = [{
	type: 15,
	flags: 0,
	unit: "px",
	number: 3
}];
var RADIO_BORDER_RADIUS = [{
	type: 16,
	flags: 0,
	number: 50
}];
var reformatInputBounds = (bounds) => {
	if (bounds.width > bounds.height) return new Bounds(bounds.left + (bounds.width - bounds.height) / 2, bounds.top, bounds.height, bounds.height);
	else if (bounds.width < bounds.height) return new Bounds(bounds.left, bounds.top + (bounds.height - bounds.width) / 2, bounds.width, bounds.width);
	return bounds;
};
var getInputValue = (node) => {
	const value = node.type === "password" ? new Array(node.value.length + 1).join("•") : node.value;
	return value.length === 0 ? node.placeholder || "" : value;
};
var isPlaceholder = (node) => {
	return node.value.length === 0 && !!node.placeholder;
};
var CHECKBOX = "checkbox";
var RADIO = "radio";
var RANGE = "range";
var COLOR = "color";
var PLACEHOLDER_COLOR = 1970632191;
var InputElementContainer = class extends ElementContainer {
	type;
	checked;
	value;
	isPlaceholder;
	constructor(context, input, options = {}) {
		super(context, input, options);
		this.type = input.type.toLowerCase();
		this.checked = input.checked;
		this.value = getInputValue(input);
		this.isPlaceholder = isPlaceholder(input);
		if (this.type === "checkbox" || this.type === "radio") {
			this.styles.backgroundColor = 3739148031;
			this.styles.borderTopColor = this.styles.borderRightColor = this.styles.borderBottomColor = this.styles.borderLeftColor = 2779096575;
			this.styles.borderTopWidth = this.styles.borderRightWidth = this.styles.borderBottomWidth = this.styles.borderLeftWidth = 1;
			this.styles.borderTopStyle = this.styles.borderRightStyle = this.styles.borderBottomStyle = this.styles.borderLeftStyle = 1;
			this.styles.backgroundClip = [0];
			this.styles.backgroundOrigin = [0];
			this.bounds = reformatInputBounds(this.bounds);
		} else {
			const flatten = (style) => style === 7 ? 1 : style;
			this.styles.borderTopStyle = flatten(this.styles.borderTopStyle);
			this.styles.borderRightStyle = flatten(this.styles.borderRightStyle);
			this.styles.borderBottomStyle = flatten(this.styles.borderBottomStyle);
			this.styles.borderLeftStyle = flatten(this.styles.borderLeftStyle);
		}
		switch (this.type) {
			case CHECKBOX:
				this.styles.borderTopRightRadius = this.styles.borderTopLeftRadius = this.styles.borderBottomRightRadius = this.styles.borderBottomLeftRadius = CHECKBOX_BORDER_RADIUS;
				break;
			case RADIO: this.styles.borderTopRightRadius = this.styles.borderTopLeftRadius = this.styles.borderBottomRightRadius = this.styles.borderBottomLeftRadius = RADIO_BORDER_RADIUS;
		}
	}
};
var SelectElementContainer = class extends ElementContainer {
	value;
	constructor(context, element, options = {}) {
		super(context, element, options);
		const option = element.options[element.selectedIndex || 0];
		this.value = option ? option.text || "" : "";
	}
};
var TextareaElementContainer = class extends ElementContainer {
	value;
	constructor(context, element, options = {}) {
		super(context, element, options);
		this.value = element.value;
	}
};
var IFrameElementContainer = class extends ElementContainer {
	src;
	tree;
	backgroundColor;
	constructor(context, iframe, parseTreeFn, options = {}) {
		super(context, iframe, options);
		this.src = iframe.src;
		this.backgroundColor = this.styles.backgroundColor;
		try {
			const contentWindow = iframe.contentWindow;
			const contentDocument = contentWindow?.document;
			if (contentWindow && contentDocument && contentDocument.documentElement && parseTreeFn) {
				this.tree = parseTreeFn(context, contentDocument.documentElement);
				const documentBackgroundColor = parseColor(context, contentWindow.getComputedStyle(contentDocument.documentElement).backgroundColor);
				const bodyBackgroundColor = contentDocument.body ? parseColor(context, contentWindow.getComputedStyle(contentDocument.body).backgroundColor) : 0;
				this.backgroundColor = isTransparent(documentBackgroundColor) ? isTransparent(bodyBackgroundColor) ? this.styles.backgroundColor : bodyBackgroundColor : documentBackgroundColor;
			}
		} catch (e) {
			const error = e instanceof Error ? e : new Error(String(e));
			this.context.logger.warn(`Unable to render iframe content${this.src ? ` from ${this.src}` : ""}: ${error.message}`);
			this.context.onError?.(error);
		}
	}
	restoreTree() {
		super.restoreTree();
		this.tree?.restoreTree();
	}
};
var LIST_OWNERS = [
	"OL",
	"UL",
	"MENU"
];
var layoutBounds = (rect, zoom) => new Bounds((rect.left - zoom.x) / zoom.scale, (rect.top - zoom.y) / zoom.scale, rect.width / zoom.scale, rect.height / zoom.scale);
var applyZoom = (container, parent) => {
	const own = container.styles.zoom || 1;
	const rect = container.bounds;
	if (parent) container.bounds = layoutBounds(rect, parent);
	if (own === 1) return parent;
	const { left, top, width, height } = container.bounds;
	container.bounds = new Bounds(left, top, width / own, height / own);
	const scale = (parent?.scale ?? 1) * own;
	return {
		scale,
		x: rect.left - left * scale,
		y: rect.top - top * scale
	};
};
/**
* Browsers skip the contents of a closed `<details>` through
* `::details-content { content-visibility: hidden }`. The computed styles of
* the children do not show it, and they still report layout boxes. Authors can
* override that rule to keep the contents visible.
*/
var isCollapsedDetails = (node) => {
	if (!isElementNode(node) || !isDetailsElement(node) || node.open) return false;
	if (!globalThis.CSS?.supports?.("selector(::details-content)")) return true;
	return node.ownerDocument.defaultView?.getComputedStyle(node, "::details-content").contentVisibility !== "visible";
};
/** The first `<summary>` and the pseudo-elements of `<details>` are outside its collapsible contents. */
var isShownWhenCollapsed = (child) => isElementNode(child) && (child.tagName === "HTML2CANVASPSEUDOELEMENT" || child === child.parentElement?.querySelector(":scope > summary"));
var parseNodeTree = (context, node, parent, root, zoom, options = {}) => {
	const collapsed = isCollapsedDetails(node);
	for (let childNode = node.firstChild, nextNode; childNode; childNode = nextNode) {
		nextNode = childNode.nextSibling;
		if (collapsed && !isShownWhenCollapsed(childNode)) continue;
		parseChildNode(context, childNode, parent, root, zoom, options);
	}
};
/**
* Parse a single node as a child of `parent`.
*
* Separated from the tree walk so that nodes assigned to a `<slot>` (including
* bare text nodes, which have no child nodes) can be parsed directly. Without
* this, slotted shadow-DOM content such as web component labels was silently
* dropped because `parseNodeTree` only iterates `node.firstChild` (issue #226).
*/
var parseChildNode = (context, childNode, parent, root, zoom, options = {}) => {
	if (isTextNode(childNode) && childNode.data.length > 0) {
		const textContainer = new TextContainer(context, childNode, parent.styles);
		if (zoom) textContainer.textBounds = textContainer.textBounds.map((tb) => new TextBounds(tb.text, layoutBounds(tb.bounds, zoom)));
		parent.textNodes.push(textContainer);
	} else if (isElementNode(childNode)) if (isSlotElement(childNode) && childNode.assignedNodes) {
		const assigned = childNode.assignedNodes({ flatten: true });
		if (assigned.length) assigned.forEach((node) => parseChildNode(context, node, parent, root, zoom, options));
		else parseNodeTree(context, childNode, parent, root, zoom, options);
	} else {
		const container = createContainer(context, childNode, options);
		if (container.styles.isSubtreeVisible()) {
			const childZoom = applyZoom(container, zoom);
			if (!container.styles.zIndex.auto && parent.styles.isFlexOrGrid() || createsRealStackingContext(childNode, container, root)) container.createsRealStackingContext = true;
			else if (createsStackingContext(container.styles)) container.createsStackingContext = true;
			if (LIST_OWNERS.indexOf(childNode.tagName) !== -1) container.isListOwner = true;
			parent.elements.push(container);
			if (childNode.shadowRoot) parseNodeTree(context, childNode.shadowRoot, container, root, childZoom, options);
			else if (!isTextareaElement(childNode) && !isSVGElement(childNode) && !isSelectElement(childNode)) parseNodeTree(context, childNode, container, root, childZoom, options);
		} else container.restoreTree();
	}
};
var createContainer = (context, element, options = {}) => {
	if (isImageElement(element)) return new ImageElementContainer(context, element, options);
	if (isCanvasElement(element)) return new CanvasElementContainer(context, element, options);
	if (isSVGElement(element)) return new SVGElementContainer(context, element, options);
	if (isLIElement(element)) return new LIElementContainer(context, element, options);
	if (isOLElement(element)) return new OLElementContainer(context, element, options);
	if (isInputElement(element)) return new InputElementContainer(context, element, options);
	if (isSelectElement(element)) return new SelectElementContainer(context, element, options);
	if (isTextareaElement(element)) return new TextareaElementContainer(context, element, options);
	if (isIFrameElement(element)) return new IFrameElementContainer(context, element, (ctx, node) => parseTree(ctx, node, options), options);
	return new ElementContainer(context, element, options);
};
var parseTree = (context, element, options = {}) => {
	const container = createContainer(context, element, options);
	container.createsRealStackingContext = true;
	try {
		if (container.styles.isSubtreeVisible()) parseNodeTree(context, element.shadowRoot ?? element, container, container, applyZoom(container), options);
		return container;
	} catch (error) {
		container.restoreTree();
		throw error;
	}
};
var createsRealStackingContext = (node, container, root) => {
	return container.styles.isPositionedWithZIndex() || container.styles.opacity < 1 || Boolean(container.styles.filter) || Boolean(container.styles.backdropFilter) || container.styles.clipPath.type !== 0 || container.styles.maskImage.length > 0 || Boolean(container.styles.webkitBoxReflect) || container.styles.isolation === 1 || container.styles.willChange === 1 || container.styles.contain === 1 || container.styles.isTransformed() || isBodyElement(node) && root.styles.isTransparent();
};
var createsStackingContext = (styles) => {
	if (styles.isPositioned() || styles.isFloating()) return true;
	if (styles.mixBlendMode !== MIX_BLEND_MODE$1.NORMAL) return true;
	return contains(styles.display, 268435456) || contains(styles.display, 33554432) || contains(styles.display, 536870912) || contains(styles.display, 134217728);
};
var equalPath = (a, b) => {
	if (a.length === b.length) return a.some((v, i) => v === b[i]);
	return false;
};
var transformPath = (path, deltaX, deltaY, deltaW, deltaH) => {
	return path.map((point, index) => {
		switch (index) {
			case 0: return point.add(deltaX, deltaY);
			case 1: return point.add(deltaX + deltaW, deltaY);
			case 2: return point.add(deltaX + deltaW, deltaY + deltaH);
			case 3: return point.add(deltaX, deltaY + deltaH);
		}
		return point;
	});
};
var Vector = class Vector {
	type;
	x;
	y;
	constructor(x, y) {
		this.type = 0;
		this.x = x;
		this.y = y;
	}
	add(deltaX, deltaY) {
		return new Vector(this.x + deltaX, this.y + deltaY);
	}
};
var lerp = (a, b, t) => {
	return new Vector(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
};
var BezierCurve = class BezierCurve {
	type;
	start;
	startControl;
	endControl;
	end;
	constructor(start, startControl, endControl, end) {
		this.type = 1;
		this.start = start;
		this.startControl = startControl;
		this.endControl = endControl;
		this.end = end;
	}
	subdivide(t, firstHalf) {
		const ab = lerp(this.start, this.startControl, t);
		const bc = lerp(this.startControl, this.endControl, t);
		const cd = lerp(this.endControl, this.end, t);
		const abbc = lerp(ab, bc, t);
		const bccd = lerp(bc, cd, t);
		const dest = lerp(abbc, bccd, t);
		return firstHalf ? new BezierCurve(this.start, ab, abbc, dest) : new BezierCurve(dest, bccd, cd, this.end);
	}
	add(deltaX, deltaY) {
		return new BezierCurve(this.start.add(deltaX, deltaY), this.startControl.add(deltaX, deltaY), this.endControl.add(deltaX, deltaY), this.end.add(deltaX, deltaY));
	}
	reverse() {
		return new BezierCurve(this.end, this.endControl, this.startControl, this.start);
	}
};
var isBezierCurve = (path) => path.type === 1;
var BoundCurves = class {
	topLeftBorderDoubleOuterBox;
	topRightBorderDoubleOuterBox;
	bottomRightBorderDoubleOuterBox;
	bottomLeftBorderDoubleOuterBox;
	topLeftBorderDoubleInnerBox;
	topRightBorderDoubleInnerBox;
	bottomRightBorderDoubleInnerBox;
	bottomLeftBorderDoubleInnerBox;
	topLeftBorderStroke;
	topRightBorderStroke;
	bottomRightBorderStroke;
	bottomLeftBorderStroke;
	topLeftBorderBox;
	topRightBorderBox;
	bottomRightBorderBox;
	bottomLeftBorderBox;
	topLeftPaddingBox;
	topRightPaddingBox;
	bottomRightPaddingBox;
	bottomLeftPaddingBox;
	topLeftContentBox;
	topRightContentBox;
	bottomRightContentBox;
	bottomLeftContentBox;
	constructor(element) {
		const styles = element.styles;
		const bounds = element.bounds;
		let [tlh, tlv] = getAbsoluteValueForTuple(styles.borderTopLeftRadius, bounds.width, bounds.height);
		let [trh, trv] = getAbsoluteValueForTuple(styles.borderTopRightRadius, bounds.width, bounds.height);
		let [brh, brv] = getAbsoluteValueForTuple(styles.borderBottomRightRadius, bounds.width, bounds.height);
		let [blh, blv] = getAbsoluteValueForTuple(styles.borderBottomLeftRadius, bounds.width, bounds.height);
		const factors = [];
		factors.push((tlh + trh) / bounds.width);
		factors.push((blh + brh) / bounds.width);
		factors.push((tlv + blv) / bounds.height);
		factors.push((trv + brv) / bounds.height);
		const maxFactor = Math.max(...factors);
		if (maxFactor > 1) {
			tlh /= maxFactor;
			tlv /= maxFactor;
			trh /= maxFactor;
			trv /= maxFactor;
			brh /= maxFactor;
			brv /= maxFactor;
			blh /= maxFactor;
			blv /= maxFactor;
		}
		const topWidth = bounds.width - trh;
		const rightHeight = bounds.height - brv;
		const bottomWidth = bounds.width - brh;
		const leftHeight = bounds.height - blv;
		const borderTopWidth = styles.borderTopWidth;
		const borderRightWidth = styles.borderRightWidth;
		const borderBottomWidth = styles.borderBottomWidth;
		const borderLeftWidth = styles.borderLeftWidth;
		const paddingTop = getAbsoluteValue(styles.paddingTop, element.bounds.width);
		const paddingRight = getAbsoluteValue(styles.paddingRight, element.bounds.width);
		const paddingBottom = getAbsoluteValue(styles.paddingBottom, element.bounds.width);
		const paddingLeft = getAbsoluteValue(styles.paddingLeft, element.bounds.width);
		this.topLeftBorderDoubleOuterBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth / 3, bounds.top + borderTopWidth / 3, tlh - borderLeftWidth / 3, tlv - borderTopWidth / 3, 0) : new Vector(bounds.left + borderLeftWidth / 3, bounds.top + borderTopWidth / 3);
		this.topRightBorderDoubleOuterBox = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top + borderTopWidth / 3, trh - borderRightWidth / 3, trv - borderTopWidth / 3, 1) : new Vector(bounds.left + bounds.width - borderRightWidth / 3, bounds.top + borderTopWidth / 3);
		this.bottomRightBorderDoubleOuterBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh - borderRightWidth / 3, brv - borderBottomWidth / 3, 2) : new Vector(bounds.left + bounds.width - borderRightWidth / 3, bounds.top + bounds.height - borderBottomWidth / 3);
		this.bottomLeftBorderDoubleOuterBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth / 3, bounds.top + leftHeight, blh - borderLeftWidth / 3, blv - borderBottomWidth / 3, 3) : new Vector(bounds.left + borderLeftWidth / 3, bounds.top + bounds.height - borderBottomWidth / 3);
		this.topLeftBorderDoubleInnerBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth * 2 / 3, bounds.top + borderTopWidth * 2 / 3, tlh - borderLeftWidth * 2 / 3, tlv - borderTopWidth * 2 / 3, 0) : new Vector(bounds.left + borderLeftWidth * 2 / 3, bounds.top + borderTopWidth * 2 / 3);
		this.topRightBorderDoubleInnerBox = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top + borderTopWidth * 2 / 3, trh - borderRightWidth * 2 / 3, trv - borderTopWidth * 2 / 3, 1) : new Vector(bounds.left + bounds.width - borderRightWidth * 2 / 3, bounds.top + borderTopWidth * 2 / 3);
		this.bottomRightBorderDoubleInnerBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh - borderRightWidth * 2 / 3, brv - borderBottomWidth * 2 / 3, 2) : new Vector(bounds.left + bounds.width - borderRightWidth * 2 / 3, bounds.top + bounds.height - borderBottomWidth * 2 / 3);
		this.bottomLeftBorderDoubleInnerBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth * 2 / 3, bounds.top + leftHeight, blh - borderLeftWidth * 2 / 3, blv - borderBottomWidth * 2 / 3, 3) : new Vector(bounds.left + borderLeftWidth * 2 / 3, bounds.top + bounds.height - borderBottomWidth * 2 / 3);
		this.topLeftBorderStroke = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth / 2, bounds.top + borderTopWidth / 2, tlh - borderLeftWidth / 2, tlv - borderTopWidth / 2, 0) : new Vector(bounds.left + borderLeftWidth / 2, bounds.top + borderTopWidth / 2);
		this.topRightBorderStroke = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top + borderTopWidth / 2, trh - borderRightWidth / 2, trv - borderTopWidth / 2, 1) : new Vector(bounds.left + bounds.width - borderRightWidth / 2, bounds.top + borderTopWidth / 2);
		this.bottomRightBorderStroke = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh - borderRightWidth / 2, brv - borderBottomWidth / 2, 2) : new Vector(bounds.left + bounds.width - borderRightWidth / 2, bounds.top + bounds.height - borderBottomWidth / 2);
		this.bottomLeftBorderStroke = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth / 2, bounds.top + leftHeight, blh - borderLeftWidth / 2, blv - borderBottomWidth / 2, 3) : new Vector(bounds.left + borderLeftWidth / 2, bounds.top + bounds.height - borderBottomWidth / 2);
		this.topLeftBorderBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left, bounds.top, tlh, tlv, 0) : new Vector(bounds.left, bounds.top);
		this.topRightBorderBox = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top, trh, trv, 1) : new Vector(bounds.left + bounds.width, bounds.top);
		this.bottomRightBorderBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh, brv, 2) : new Vector(bounds.left + bounds.width, bounds.top + bounds.height);
		this.bottomLeftBorderBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left, bounds.top + leftHeight, blh, blv, 3) : new Vector(bounds.left, bounds.top + bounds.height);
		this.topLeftPaddingBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth, bounds.top + borderTopWidth, Math.max(0, tlh - borderLeftWidth), Math.max(0, tlv - borderTopWidth), 0) : new Vector(bounds.left + borderLeftWidth, bounds.top + borderTopWidth);
		this.topRightPaddingBox = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + Math.min(topWidth, bounds.width - borderRightWidth), bounds.top + borderTopWidth, topWidth > bounds.width + borderRightWidth ? 0 : Math.max(0, trh - borderRightWidth), Math.max(0, trv - borderTopWidth), 1) : new Vector(bounds.left + bounds.width - borderRightWidth, bounds.top + borderTopWidth);
		this.bottomRightPaddingBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + Math.min(bottomWidth, bounds.width - borderLeftWidth), bounds.top + Math.min(rightHeight, bounds.height - borderBottomWidth), Math.max(0, brh - borderRightWidth), Math.max(0, brv - borderBottomWidth), 2) : new Vector(bounds.left + bounds.width - borderRightWidth, bounds.top + bounds.height - borderBottomWidth);
		this.bottomLeftPaddingBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth, bounds.top + Math.min(leftHeight, bounds.height - borderBottomWidth), Math.max(0, blh - borderLeftWidth), Math.max(0, blv - borderBottomWidth), 3) : new Vector(bounds.left + borderLeftWidth, bounds.top + bounds.height - borderBottomWidth);
		this.topLeftContentBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth + paddingLeft, bounds.top + borderTopWidth + paddingTop, Math.max(0, tlh - (borderLeftWidth + paddingLeft)), Math.max(0, tlv - (borderTopWidth + paddingTop)), 0) : new Vector(bounds.left + borderLeftWidth + paddingLeft, bounds.top + borderTopWidth + paddingTop);
		this.topRightContentBox = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + Math.min(topWidth, bounds.width + borderLeftWidth + paddingLeft), bounds.top + borderTopWidth + paddingTop, topWidth > bounds.width + borderLeftWidth + paddingLeft ? 0 : trh - borderLeftWidth + paddingLeft, trv - (borderTopWidth + paddingTop), 1) : new Vector(bounds.left + bounds.width - (borderRightWidth + paddingRight), bounds.top + borderTopWidth + paddingTop);
		this.bottomRightContentBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + Math.min(bottomWidth, bounds.width - (borderLeftWidth + paddingLeft)), bounds.top + Math.min(rightHeight, bounds.height + borderTopWidth + paddingTop), Math.max(0, brh - (borderRightWidth + paddingRight)), brv - (borderBottomWidth + paddingBottom), 2) : new Vector(bounds.left + bounds.width - (borderRightWidth + paddingRight), bounds.top + bounds.height - (borderBottomWidth + paddingBottom));
		this.bottomLeftContentBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth + paddingLeft, bounds.top + leftHeight, Math.max(0, blh - (borderLeftWidth + paddingLeft)), blv - (borderBottomWidth + paddingBottom), 3) : new Vector(bounds.left + borderLeftWidth + paddingLeft, bounds.top + bounds.height - (borderBottomWidth + paddingBottom));
	}
};
var getCurvePoints = (x, y, r1, r2, position) => {
	const kappa = 4 * ((Math.sqrt(2) - 1) / 3);
	const ox = r1 * kappa;
	const oy = r2 * kappa;
	const xm = x + r1;
	const ym = y + r2;
	switch (position) {
		case 0: return new BezierCurve(new Vector(x, ym), new Vector(x, ym - oy), new Vector(xm - ox, y), new Vector(xm, y));
		case 1: return new BezierCurve(new Vector(x, y), new Vector(x + ox, y), new Vector(xm, ym - oy), new Vector(xm, ym));
		case 2: return new BezierCurve(new Vector(xm, y), new Vector(xm, y + oy), new Vector(x + ox, ym), new Vector(x, ym));
		default: return new BezierCurve(new Vector(xm, ym), new Vector(xm - ox, ym), new Vector(x, y + oy), new Vector(x, y));
	}
};
var calculateBorderBoxPath = (curves) => {
	return [
		curves.topLeftBorderBox,
		curves.topRightBorderBox,
		curves.bottomRightBorderBox,
		curves.bottomLeftBorderBox
	];
};
var calculateContentBoxPath = (curves) => {
	return [
		curves.topLeftContentBox,
		curves.topRightContentBox,
		curves.bottomRightContentBox,
		curves.bottomLeftContentBox
	];
};
var calculatePaddingBoxPath = (curves) => {
	return [
		curves.topLeftPaddingBox,
		curves.topRightPaddingBox,
		curves.bottomRightPaddingBox,
		curves.bottomLeftPaddingBox
	];
};
var TransformEffect = class {
	offsetX;
	offsetY;
	matrix;
	type = 0;
	target = 6;
	constructor(offsetX, offsetY, matrix) {
		this.offsetX = offsetX;
		this.offsetY = offsetY;
		this.matrix = matrix;
	}
};
var ClipEffect = class {
	path;
	target;
	type = 1;
	constructor(path, target) {
		this.path = path;
		this.target = target;
	}
};
var OpacityEffect = class {
	opacity;
	type = 2;
	target = 6;
	constructor(opacity) {
		this.opacity = opacity;
	}
};
/**
* Clips the element and all its descendants to an arbitrary canvas-drawn shape.
* The `applyClip` callback is responsible for calling beginPath, the shape
* operations, and ctx.clip() — giving each shape type full control over how
* the path is constructed (arc, ellipse, lineTo, Path2D, etc.).
*/
var ClipPathEffect = class {
	applyClip;
	type = 3;
	target = 6;
	constructor(applyClip) {
		this.applyClip = applyClip;
	}
};
/**
* Maps a CSS mix-blend-mode value to the corresponding Canvas {@link GlobalCompositeOperation}.
* All CSS blend mode values are supported by the Canvas 2D API except 'normal',
* which maps to the default 'source-over'.
*/
var MIX_BLEND_MODE_TO_COMPOSITE = {
	[MIX_BLEND_MODE$1.NORMAL]: "source-over",
	[MIX_BLEND_MODE$1.MULTIPLY]: "multiply",
	[MIX_BLEND_MODE$1.SCREEN]: "screen",
	[MIX_BLEND_MODE$1.OVERLAY]: "overlay",
	[MIX_BLEND_MODE$1.DARKEN]: "darken",
	[MIX_BLEND_MODE$1.LIGHTEN]: "lighten",
	[MIX_BLEND_MODE$1.COLOR_DODGE]: "color-dodge",
	[MIX_BLEND_MODE$1.COLOR_BURN]: "color-burn",
	[MIX_BLEND_MODE$1.HARD_LIGHT]: "hard-light",
	[MIX_BLEND_MODE$1.SOFT_LIGHT]: "soft-light",
	[MIX_BLEND_MODE$1.DIFFERENCE]: "difference",
	[MIX_BLEND_MODE$1.EXCLUSION]: "exclusion",
	[MIX_BLEND_MODE$1.HUE]: "hue",
	[MIX_BLEND_MODE$1.SATURATION]: "saturation",
	[MIX_BLEND_MODE$1.COLOR]: "color",
	[MIX_BLEND_MODE$1.LUMINOSITY]: "luminosity"
};
var BlendEffect = class {
	mixBlendMode;
	type = 4;
	target = 6;
	compositeOperation;
	constructor(mixBlendMode) {
		this.mixBlendMode = mixBlendMode;
		this.compositeOperation = MIX_BLEND_MODE_TO_COMPOSITE[mixBlendMode];
	}
};
var FilterEffect = class FilterEffect {
	type = 5;
	target = 6;
	/** CSS filter string with drop-shadow() stripped (safe for ctx.filter). */
	safeFilterString;
	/** Shadow params for drop-shadow(), if present and successfully parsed. */
	shadow;
	constructor(filterString) {
		const parsed = FilterEffect.parseDropShadow(filterString);
		this.shadow = parsed.shadow;
		this.safeFilterString = parsed.safeFilterString;
	}
	/**
	* Parse a CSS filter string, extracting drop-shadow() parameters for
	* rendering via ctx.shadow* (which avoids canvas taint), and producing
	* a safe filter string with all drop-shadow() calls removed.
	*
	* Uses paren-depth tracking to correctly handle nested function
	* arguments — e.g. rgba() / hsla() inside drop-shadow() — which
	* the previous regex-based approach ([^)]+) could not handle.
	*
	* Per CSS spec the shadow value is: <color>? && <length>{2,3}
	* (components can appear in any order).
	*/
	static parseDropShadow(filterString) {
		if (!filterString) return { safeFilterString: "" };
		const matches = FilterEffect.findDropShadows(filterString);
		if (matches.length === 0) return { safeFilterString: filterString };
		const shadow = FilterEffect.parseDropShadowBody(at(matches, 0).body);
		let result = "";
		let lastEnd = 0;
		for (const m of matches) {
			result += filterString.slice(lastEnd, m.start);
			lastEnd = m.end;
		}
		result += filterString.slice(lastEnd);
		return {
			shadow,
			safeFilterString: result.replace(/\s+/g, " ").trim()
		};
	}
	/**
	* Find all drop-shadow() function calls in a CSS filter string.
	* Uses paren-depth tracking to correctly skip over nested
	* parentheses (e.g. rgba(0, 0, 0, 0.15)).
	*/
	static findDropShadows(str) {
		const results = [];
		const re = /drop-shadow\(/gi;
		let m;
		while ((m = re.exec(str)) !== null) {
			const openParen = m.index + 12 - 1;
			const start = m.index;
			let depth = 1;
			let pos = openParen + 1;
			while (pos < str.length && depth > 0) {
				const ch = str[pos] ?? "";
				if (ch === "(") depth++;
				else if (ch === ")") depth--;
				pos++;
			}
			if (depth !== 0) break;
			const body = str.slice(openParen + 1, pos - 1);
			results.push({
				body,
				start,
				end: pos
			});
		}
		return results;
	}
	/**
	* Parse the body of a single drop-shadow() function.
	* Body format (order-independent): <offsetX> <offsetY> [<blur>] [<color>?]
	*/
	static parseDropShadowBody(body) {
		const tokens = FilterEffect.tokenizeFilterArgs(body.trim());
		const lengths = [];
		let color;
		for (const token of tokens) if (FilterEffect.isCSSLength(token)) lengths.push(parseFloat(token));
		else if (token) color = token;
		if (lengths.length < 2 || lengths.length > 3) return;
		return {
			offsetX: at(lengths, 0),
			offsetY: at(lengths, 1),
			blur: lengths.length > 2 ? at(lengths, 2) : 0,
			color: color ?? "rgba(0,0,0,1)"
		};
	}
	/**
	* Split whitespace-separated tokens while keeping parenthesised
	* expressions intact.
	*
	* e.g. "rgba(0, 0, 0, 0.15) 0px 1px 2px"
	*   → ["rgba(0, 0, 0, 0.15)", "0px", "1px", "2px"]
	*/
	static tokenizeFilterArgs(str) {
		const tokens = [];
		let current = "";
		let depth = 0;
		for (let i = 0; i < str.length; i++) {
			const ch = str[i] ?? "";
			if (ch === "(") {
				depth++;
				current += ch;
			} else if (ch === ")") {
				depth--;
				current += ch;
			} else if (/\s/.test(ch)) {
				if (depth > 0) current += ch;
				else if (current) {
					tokens.push(current);
					current = "";
				}
			} else current += ch;
		}
		if (current) tokens.push(current);
		return tokens;
	}
	/** True when token looks like a CSS length: number with optional unit. */
	static isCSSLength(token) {
		return /^-?[\d.]+(px|em|rem|pt|cm|mm|in|pc|ex|ch|vw|vh|vmin|vmax|%)?$/i.test(token);
	}
};
var isTransformEffect = (effect) => effect.type === 0;
var isClipEffect = (effect) => effect.type === 1;
var isOpacityEffect = (effect) => effect.type === 2;
var isClipPathEffect = (effect) => effect.type === 3;
var isBlendEffect = (effect) => effect.type === 4;
var isFilterEffect = (effect) => effect.type === 5;
var paddingBox = (element) => {
	const bounds = element.bounds;
	const styles = element.styles;
	return bounds.add(styles.borderLeftWidth, styles.borderTopWidth, -(styles.borderRightWidth + styles.borderLeftWidth), -(styles.borderTopWidth + styles.borderBottomWidth));
};
var contentBox = (element) => {
	const styles = element.styles;
	const bounds = element.bounds;
	const paddingLeft = getAbsoluteValue(styles.paddingLeft, bounds.width);
	const paddingRight = getAbsoluteValue(styles.paddingRight, bounds.width);
	const paddingTop = getAbsoluteValue(styles.paddingTop, bounds.width);
	const paddingBottom = getAbsoluteValue(styles.paddingBottom, bounds.width);
	return bounds.add(paddingLeft + styles.borderLeftWidth, paddingTop + styles.borderTopWidth, -(styles.borderRightWidth + styles.borderLeftWidth + paddingLeft + paddingRight), -(styles.borderTopWidth + styles.borderBottomWidth + paddingTop + paddingBottom));
};
var StackingContext = class {
	element;
	negativeZIndex;
	zeroOrAutoZIndexOrTransformedOrOpacity;
	positiveZIndex;
	nonPositionedFloats;
	nonPositionedInlineLevel;
	inlineLevel;
	nonInlineLevel;
	constructor(container) {
		this.element = container;
		this.inlineLevel = [];
		this.nonInlineLevel = [];
		this.negativeZIndex = [];
		this.zeroOrAutoZIndexOrTransformedOrOpacity = [];
		this.positiveZIndex = [];
		this.nonPositionedFloats = [];
		this.nonPositionedInlineLevel = [];
	}
};
var ElementPaint = class {
	container;
	parent;
	effects = [];
	curves;
	listValue;
	/** Memoised getEffects results for the plain (surfaceRoot-less) render path. */
	plainEffectsCache = null;
	constructor(container, parent) {
		this.container = container;
		this.parent = parent;
		this.curves = new BoundCurves(this.container);
		if (this.container.styles.opacity < 1) this.effects.push(new OpacityEffect(this.container.styles.opacity));
		if (this.container.styles.translate !== null) {
			const origin = this.container.styles.transformOrigin;
			const offsetX = this.container.bounds.left + getAbsoluteValue(origin[0], this.container.bounds.width);
			const offsetY = this.container.bounds.top + getAbsoluteValue(origin[1], this.container.bounds.height);
			const [tx, ty] = this.container.styles.translate;
			const dx = getAbsoluteValue(tx, this.container.bounds.width);
			const dy = getAbsoluteValue(ty, this.container.bounds.height);
			this.effects.push(new TransformEffect(offsetX, offsetY, [
				1,
				0,
				0,
				1,
				dx,
				dy
			]));
		}
		if (this.container.styles.rotate !== null) {
			const origin = this.container.styles.transformOrigin;
			const offsetX = this.container.bounds.left + getAbsoluteValue(origin[0], this.container.bounds.width);
			const offsetY = this.container.bounds.top + getAbsoluteValue(origin[1], this.container.bounds.height);
			const rad = this.container.styles.rotate * Math.PI / 180;
			const cos = Math.cos(rad);
			const sin = Math.sin(rad);
			const rotateMatrix = [
				cos,
				sin,
				-sin,
				cos,
				0,
				0
			];
			this.effects.push(new TransformEffect(offsetX, offsetY, rotateMatrix));
		}
		if (this.container.styles.scale !== null) {
			const origin = this.container.styles.transformOrigin;
			const offsetX = this.container.bounds.left + getAbsoluteValue(origin[0], this.container.bounds.width);
			const offsetY = this.container.bounds.top + getAbsoluteValue(origin[1], this.container.bounds.height);
			const [sx, sy] = this.container.styles.scale;
			this.effects.push(new TransformEffect(offsetX, offsetY, [
				sx,
				0,
				0,
				sy,
				0,
				0
			]));
		}
		if (this.container.styles.transform !== null) {
			const origin = this.container.styles.transformOrigin;
			const offsetX = this.container.bounds.left + getAbsoluteValue(origin[0], this.container.bounds.width);
			const offsetY = this.container.bounds.top + getAbsoluteValue(origin[1], this.container.bounds.height);
			const matrix = this.container.styles.transform;
			this.effects.push(new TransformEffect(offsetX, offsetY, matrix));
		}
		if (hasOverflowClip(this.container.styles)) {
			const borderBox = calculateBorderBoxPath(this.curves);
			const paddingBox = calculatePaddingBoxPath(this.curves);
			if (equalPath(borderBox, paddingBox)) this.effects.push(new ClipEffect(borderBox, 6));
			else {
				this.effects.push(new ClipEffect(borderBox, 2));
				this.effects.push(new ClipEffect(paddingBox, 4));
			}
		}
		if (this.container.styles.clipPath.type !== 0) {
			const clip = this.container.styles.clipPath;
			const clipPathEffect = buildClipPathEffect(clip, clip.box === "content-box" ? contentBox(container) : clip.box === "padding-box" ? paddingBox(container) : container.bounds);
			if (clipPathEffect) this.effects.push(clipPathEffect);
		}
		if (this.container.styles.mixBlendMode !== MIX_BLEND_MODE$1.NORMAL) this.effects.push(new BlendEffect(this.container.styles.mixBlendMode));
		if (this.container.styles.filter !== null) this.effects.push(new FilterEffect(this.container.styles.filter));
		if (this.container.styles.zoom !== 1) {
			const offsetX = this.container.bounds.left;
			const offsetY = this.container.bounds.top;
			const z = this.container.styles.zoom;
			const zoomMatrix = [
				z,
				0,
				0,
				z,
				0,
				0
			];
			this.effects.push(new TransformEffect(offsetX, offsetY, zoomMatrix));
		}
	}
	getEffects(target, surfaceRoot) {
		if (!surfaceRoot) {
			let cache = this.plainEffectsCache;
			if (!cache) {
				cache = /* @__PURE__ */ new Map();
				this.plainEffectsCache = cache;
			}
			let cached = cache.get(target);
			if (!cached) {
				cached = this.computeEffects(target);
				cache.set(target, cached);
			}
			return cached;
		}
		return this.computeEffects(target, surfaceRoot);
	}
	computeEffects(target, surfaceRoot) {
		let inFlow = [2, 3].indexOf(this.container.styles.position) === -1;
		let parent = this === surfaceRoot ? null : this.parent;
		const sourceEffects = (paint) => paint.effects.filter((effect) => paint !== surfaceRoot || !isFilterEffect(effect) && !isOpacityEffect(effect) && !isBlendEffect(effect));
		const effects = sourceEffects(this);
		while (parent) {
			const croplessEffects = sourceEffects(parent).filter((effect) => !isClipEffect(effect));
			if (inFlow || parent.container.styles.position !== 0 || !parent.parent) {
				inFlow = [2, 3].indexOf(parent.container.styles.position) === -1;
				if (hasOverflowClip(parent.container.styles)) {
					const borderBox = calculateBorderBoxPath(parent.curves);
					const paddingBox = calculatePaddingBoxPath(parent.curves);
					if (!equalPath(borderBox, paddingBox)) effects.unshift(new ClipEffect(paddingBox, 6));
				}
				effects.unshift(...croplessEffects);
			} else effects.unshift(...croplessEffects);
			parent = parent === surfaceRoot ? null : parent.parent;
		}
		return effects.filter((effect) => contains(effect.target, target));
	}
};
/** @internal – exported for testing only. */
var hasOverflowClip = (styles) => styles.overflowX !== 0 || styles.overflowY !== 0;
/**
* Resolve a `closest-side` or `farthest-side` shape-radius keyword to pixels
* for a single axis. Used by both `circle()` (per-axis) and `ellipse()`.
*
* @param r       - The ShapeRadius (keyword or length-percentage).
* @param center  - Absolute center coordinate on this axis (cx or cy).
* @param start   - Absolute start of the reference box on this axis.
* @param end     - Absolute end of the reference box on this axis.
* @param dimRef  - Reference dimension for resolving a length-percentage value.
* @internal – exported for testing only.
*/
var resolveAxisRadius = (r, center, start, end, dimRef) => {
	if (r === "closest-side") return Math.min(center - start, end - center);
	if (r === "farthest-side") return Math.max(center - start, end - center);
	return getAbsoluteValue(r, dimRef);
};
/**
* Convert a parsed ClipPathValue + element bounds into a ClipPathEffect whose
* `applyClip` callback draws the clip shape directly onto the canvas context.
*
* All coordinates are computed in page-absolute space at construction time so
* the callback itself is allocation-free and executes synchronously.
* @internal – exported for testing only.
*/
var buildClipPathEffect = (clipPath, bounds) => {
	const { left: bLeft, top: bTop, width: bWidth, height: bHeight } = bounds;
	switch (clipPath.type) {
		case 1: {
			const iLeft = getAbsoluteValue(clipPath.left, bWidth);
			const iTop = getAbsoluteValue(clipPath.top, bHeight);
			const x = bLeft + iLeft;
			const y = bTop + iTop;
			const right = getAbsoluteValue(clipPath.right, bWidth);
			const bottom = getAbsoluteValue(clipPath.bottom, bHeight);
			const w = Math.max(0, (clipPath.fromOrigin ? right : bWidth - right) - iLeft);
			const h = Math.max(0, (clipPath.fromOrigin ? bottom : bHeight - bottom) - iTop);
			return new ClipPathEffect((ctx) => {
				ctx.beginPath();
				ctx.rect(x, y, w, h);
				ctx.clip();
			});
		}
		case 2: {
			const cx = bLeft + getAbsoluteValue(clipPath.cx, bWidth);
			const cy = bTop + getAbsoluteValue(clipPath.cy, bHeight);
			let r;
			if (clipPath.radius === "closest-side") r = Math.min(cx - bLeft, cy - bTop, bLeft + bWidth - cx, bTop + bHeight - cy);
			else if (clipPath.radius === "farthest-side") r = Math.max(cx - bLeft, cy - bTop, bLeft + bWidth - cx, bTop + bHeight - cy);
			else r = getAbsoluteValue(clipPath.radius, Math.sqrt(bWidth * bWidth + bHeight * bHeight) / Math.SQRT2);
			return new ClipPathEffect((ctx) => {
				ctx.beginPath();
				ctx.arc(cx, cy, Math.max(0, r), 0, Math.PI * 2);
				ctx.clip();
			});
		}
		case 3: {
			const cx = bLeft + getAbsoluteValue(clipPath.cx, bWidth);
			const cy = bTop + getAbsoluteValue(clipPath.cy, bHeight);
			const rx = resolveAxisRadius(clipPath.rx, cx, bLeft, bLeft + bWidth, bWidth);
			const ry = resolveAxisRadius(clipPath.ry, cy, bTop, bTop + bHeight, bHeight);
			return new ClipPathEffect((ctx) => {
				ctx.beginPath();
				ctx.ellipse(cx, cy, Math.max(0, rx), Math.max(0, ry), 0, 0, Math.PI * 2);
				ctx.clip();
			});
		}
		case 4: {
			const absPoints = clipPath.points.map(([px, py]) => [bLeft + getAbsoluteValue(px, bWidth), bTop + getAbsoluteValue(py, bHeight)]);
			return new ClipPathEffect((ctx) => {
				ctx.beginPath();
				if (absPoints.length > 0) {
					ctx.moveTo(at(at(absPoints, 0), 0), at(at(absPoints, 0), 1));
					for (let i = 1; i < absPoints.length; i++) ctx.lineTo(at(at(absPoints, i), 0), at(at(absPoints, i), 1));
					ctx.closePath();
				}
				ctx.clip();
			});
		}
		case 5: {
			const { d } = clipPath;
			let cachedPath = null;
			return new ClipPathEffect((ctx) => {
				try {
					if (!cachedPath) cachedPath = new Path2D(d);
					const savedTransform = ctx.getTransform();
					ctx.translate(bLeft, bTop);
					ctx.clip(cachedPath);
					ctx.setTransform(savedTransform);
				} catch (_e) {}
			});
		}
		case 6: {
			const x = bLeft + getAbsoluteValue(clipPath.x, bWidth);
			const y = bTop + getAbsoluteValue(clipPath.y, bHeight);
			const w = Math.max(0, getAbsoluteValue(clipPath.width, bWidth));
			const h = Math.max(0, getAbsoluteValue(clipPath.height, bHeight));
			return new ClipPathEffect((ctx) => {
				ctx.beginPath();
				ctx.rect(x, y, w, h);
				ctx.clip();
			});
		}
		case 0: return null;
		default: return null;
	}
};
var paintOrder = (child) => {
	if (!child.styles.order) return 0;
	if ((child.createsRealStackingContext || child.styles.isPositioned()) && !FEATURES.SUPPORT_LAYER_ORDER) return 0;
	return child.styles.order;
};
var byZIndex = (a, b) => a.element.container.styles.zIndex.order - b.element.container.styles.zIndex.order;
var parseStackTree = (parent, stackingContext, realStackingContext, listItems) => {
	const children = parent.container.elements;
	(children.length > 1 && parent.container.styles.isFlexOrGrid() && children.some((child) => child.styles.order) ? children.slice().sort((a, b) => paintOrder(a) - paintOrder(b)) : children).forEach((child) => {
		const treatAsRealStackingContext = child.createsRealStackingContext;
		const createsStackingContext = child.createsStackingContext;
		const paintContainer = new ElementPaint(child, parent);
		if (contains(child.styles.display, 2048)) listItems.push(paintContainer);
		const listOwnerItems = child.isListOwner ? [] : listItems;
		if (treatAsRealStackingContext || createsStackingContext) {
			const parentStack = treatAsRealStackingContext || child.styles.isPositioned() ? realStackingContext : stackingContext;
			const stack = new StackingContext(paintContainer);
			if (treatAsRealStackingContext || child.styles.isPositioned() || child.styles.opacity < 1 || child.styles.isTransformed()) {
				const order = child.styles.zIndex.order;
				if (order < 0) parentStack.negativeZIndex.push(stack);
				else if (order > 0) parentStack.positiveZIndex.push(stack);
				else parentStack.zeroOrAutoZIndexOrTransformedOrOpacity.push(stack);
			} else if (child.styles.isFloating()) parentStack.nonPositionedFloats.push(stack);
			else parentStack.nonPositionedInlineLevel.push(stack);
			parseStackTree(paintContainer, stack, treatAsRealStackingContext ? stack : realStackingContext, listOwnerItems);
		} else {
			if (child.styles.isInlineLevel()) stackingContext.inlineLevel.push(paintContainer);
			else stackingContext.nonInlineLevel.push(paintContainer);
			parseStackTree(paintContainer, stackingContext, realStackingContext, listOwnerItems);
		}
		if (child.isListOwner) processListItems(child, listOwnerItems);
	});
	if (stackingContext.element === parent) {
		if (stackingContext.negativeZIndex.length > 1) stackingContext.negativeZIndex.sort(byZIndex);
		if (stackingContext.positiveZIndex.length > 1) stackingContext.positiveZIndex.sort(byZIndex);
	}
};
var processListItems = (owner, elements) => {
	let numbering = 1;
	let reversed = false;
	if (owner instanceof OLElementContainer) {
		reversed = owner.reversed;
		numbering = reversed && !owner.hasStart ? elements.length : owner.start;
	}
	for (let i = 0; i < elements.length; i++) {
		const item = at(elements, i);
		if (item.container instanceof LIElementContainer && typeof item.container.value === "number" && item.container.value !== 0) numbering = item.container.value;
		item.listValue = createCounterText(numbering, item.container.styles.listStyleType, true);
		numbering += reversed ? -1 : 1;
	}
};
var parseStackingContexts = (container) => {
	const paintContainer = new ElementPaint(container, null);
	const root = new StackingContext(paintContainer);
	const listItems = [];
	parseStackTree(paintContainer, root, root, listItems);
	processListItems(paintContainer.container, listItems);
	return root;
};
/** Shared Canvas gradient painting for backgrounds, masks and border images. */
var mix = (a, b, t) => {
	const left = (a & 255) * (1 - t);
	const right = (b & 255) * t;
	const alpha = left + right;
	if (!alpha) return 0;
	const channel = (shift) => Math.round(((a >>> shift & 255) * left + (b >>> shift & 255) * right) / alpha);
	return pack(channel(24), channel(16), channel(8), alpha / 255);
};
/** Clip in colour space as well as position, including partially visible cycles. */
var toCanvasStops = (processed, extent = 1) => {
	const stops = [];
	let previous;
	const push = (stop, color) => stops.push({
		stop,
		color: asString(color)
	});
	for (const current of processed) {
		if (previous && current.stop > 0 && previous.stop < extent && current.stop > previous.stop) {
			const from = previous.stop;
			const span = current.stop - from;
			const start = Math.max(0, from);
			const end = Math.min(extent, current.stop);
			const a = from < 0 ? mix(previous.color, current.color, -from / span) : previous.color;
			const b = current.stop > extent ? mix(previous.color, current.color, (extent - from) / span) : current.color;
			if (from < 0) push(0, a);
			if ((a & 255) !== (b & 255) && a >>> 8 !== b >>> 8) if (!(a & 255)) push(start / extent, b & 4294967040);
			else if (!(b & 255)) push(end / extent, a & 4294967040);
			else for (let i = 1; i < 8; i++) push((start + (end - start) * (i / 8)) / extent, mix(a, b, i / 8));
			if (current.stop > extent) push(1, b);
		}
		if (current.stop > extent) {
			if (!stops.length) push(1, current.color);
			break;
		}
		if (current.stop >= 0) push(current.stop / extent, current.color);
		previous = current;
	}
	if (!stops.length && previous) push(0, previous.color);
	return stops;
};
/**
* Preserve the phase of the first stop. Start one cycle before zero when
* necessary, and let toCanvasStops interpolate the two clipped edges.
*/
var stackRepeatingStops = (processed, extent = 1) => {
	const first = at(processed, 0);
	const period = at(processed, processed.length - 1).stop - first.stop;
	if (!(period > 0)) return null;
	const maxCycles = Math.min(1024, Math.max(1, Math.floor(16384 / processed.length)));
	if (extent / period > maxCycles) {
		let color = first.color;
		let weight = 0;
		for (let i = 1; i < processed.length; i++) {
			const a = at(processed, i - 1);
			const b = at(processed, i);
			const span = b.stop - a.stop;
			if (span <= 0) continue;
			weight += span;
			color = mix(color, mix(a.color, b.color, .5), span / weight);
		}
		return [{
			stop: 0,
			color: asString(color)
		}, {
			stop: 1,
			color: asString(color)
		}];
	}
	const remainder = first.stop % period;
	const start = remainder > 0 ? remainder - period : remainder;
	const cycles = Math.ceil((extent - start) / period);
	const repeated = [];
	for (let k = 0; k < cycles; k++) {
		const origin = start + k * period;
		for (const item of processed) repeated.push({
			stop: origin + (item.stop - first.stop),
			color: item.color
		});
	}
	return toCanvasStops(repeated, extent);
};
var isSolidGradient = (image) => {
	const first = image.stops[0];
	return !!first && image.interpolation?.hueMethod !== "longer" && image.stops.every((stop) => stop.hint || stop.color === first.color);
};
var addStops = (gradient, processed, repeating, extent = 1) => {
	const stops = repeating ? stackRepeatingStops(processed, extent) : toCanvasStops(processed, extent);
	if (!stops) {
		const color = asString(at(processed, processed.length - 1).color);
		gradient.addColorStop(0, color);
		gradient.addColorStop(1, color);
		return;
	}
	for (const stop of stops) gradient.addColorStop(stop.stop, stop.color);
};
/**
* The path, if any, was constructed in page coordinates before applying
* the gradient transform. Rectangular masks and border images use fillRect.
*/
var paintGradient = (ctx, image, area, useCurrentPath = false) => {
	const { left, top, width, height } = area;
	const { type } = image;
	if (isSolidGradient(image)) ctx.fillStyle = asString(at(image.stops, 0).color);
	else if (isLinearGradient(image) || isRepeatingLinearGradient(image)) {
		const [length, x0, x1, y0, y1] = calculateGradientDirection(image.angle, width, height);
		const gradient = ctx.createLinearGradient(left + x0, top + y0, left + x1, top + y1);
		addStops(gradient, processColorStops(image.stops, length || 1, image.interpolation), type === 3);
		ctx.fillStyle = gradient;
	} else {
		const cx = getAbsoluteValue(image.position[0] ?? FIFTY_PERCENT, width);
		const cy = getAbsoluteValue(image.position[1] ?? FIFTY_PERCENT, height);
		if (isConicGradient(image) || isRepeatingConicGradient(image)) {
			const gradient = ctx.createConicGradient(image.angle - Math.PI / 2, left + cx, top + cy);
			addStops(gradient, processColorStops(image.stops, 1, image.interpolation), type === 6);
			ctx.fillStyle = gradient;
		} else {
			const [rx, ry] = calculateRadius(image, cx, cy, width, height);
			if (!(rx > 0 && ry > 0)) ctx.fillStyle = asString(at(image.stops, image.stops.length - 1).color);
			else {
				const repeating = type === 4;
				const processed = processColorStops(image.stops, rx, image.interpolation);
				const extent = Math.max(1, repeating ? Math.hypot(Math.max(cx, width - cx) / rx, Math.max(cy, height - cy) / ry) : processed[processed.length - 1]?.stop ?? 1);
				ctx.save();
				try {
					ctx.translate(left + cx, top + cy);
					if (rx !== ry) ctx.scale(1, ry / rx);
					const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, rx * extent);
					addStops(gradient, processed, repeating, extent);
					ctx.fillStyle = gradient;
					if (useCurrentPath) ctx.fill();
					else ctx.fillRect(-cx, -cy * rx / ry, width, height * rx / ry);
				} finally {
					ctx.restore();
				}
				return;
			}
		}
	}
	if (useCurrentPath) ctx.fill();
	else ctx.fillRect(left, top, width, height);
};
var FilterSurfaceError = class extends Error {};
var releaseSurface = (canvas) => {
	canvas.width = canvas.height = 0;
};
var UNITLESS_NAMES = [
	"brightness",
	"contrast",
	"grayscale",
	"hue-rotate",
	"invert",
	"opacity",
	"saturate",
	"sepia"
];
var PARSED_FILTER_CACHE_MAX = 256;
var parsedFilterCache = /* @__PURE__ */ new Map();
var EMPTY_FILTER = { functions: [] };
function parseFilterChain(value) {
	if (!value || value === "none") return EMPTY_FILTER;
	const cached = parsedFilterCache.get(value);
	if (cached !== void 0) {
		parsedFilterCache.delete(value);
		parsedFilterCache.set(value, cached);
		return cached;
	}
	const parsed = computeFilterChain(value);
	if (parsedFilterCache.size >= PARSED_FILTER_CACHE_MAX) {
		const oldest = parsedFilterCache.keys().next().value;
		if (oldest !== void 0) parsedFilterCache.delete(oldest);
	}
	parsedFilterCache.set(value, parsed);
	return parsed;
}
var computeFilterChain = (value) => {
	const functions = [];
	let index = 0;
	while (index < value.length) {
		const char = value[index];
		if (char === " " || char === "\n" || char === "	") {
			index++;
			continue;
		}
		const open = value.indexOf("(", index);
		if (open === -1) return null;
		const name = value.slice(index, open).trim();
		if (!/^[a-zA-Z-]+$/.test(name)) return null;
		const bodyEnd = matchingParenthesis(value, open);
		if (bodyEnd === -1) return null;
		const fn = parseFilterFunction(name, value.slice(open + 1, bodyEnd).trim());
		if (!fn) return null;
		functions.push(fn);
		index = bodyEnd + 1;
	}
	return { functions };
};
/** Index of the ')' matching the '(' at `open`, or -1. */
var matchingParenthesis = (value, open) => {
	let depth = 1;
	for (let i = open + 1; i < value.length; i++) {
		const char = value[i];
		if (char === "(") depth++;
		else if (char === ")") {
			depth--;
			if (depth === 0) return i;
		}
	}
	return -1;
};
var PX_LENGTH_RE = /^-?\d+(?:\.\d+)?px$/;
var parseFilterFunction = (name, body) => {
	if (name === "blur") {
		if (body === "0") return {
			kind: "blur",
			value: 0
		};
		if (!PX_LENGTH_RE.test(body)) return null;
		const value = Number.parseFloat(body);
		return value < 0 ? null : {
			kind: "blur",
			value
		};
	}
	if (name === "drop-shadow") return parseDropShadowBody(body);
	if (UNITLESS_NAMES.indexOf(name) !== -1) {
		const unitless = name;
		if (unitless === "hue-rotate") {
			const degrees = parseAngleDegrees(body);
			return degrees === null ? null : {
				kind: "unitless",
				name: unitless,
				value: degrees
			};
		}
		const trimmed = body.trim();
		const percentage = trimmed.endsWith("%");
		const numeric = percentage ? trimmed.slice(0, -1) : trimmed;
		if (!/^-?\d+(?:\.\d+)?$/.test(numeric)) return null;
		return {
			kind: "unitless",
			name: unitless,
			value: Number.parseFloat(numeric) * (percentage ? .01 : 1)
		};
	}
	if (name === "url") {
		const ref = parseFilterReference(body);
		return ref ? {
			kind: "url",
			ref
		} : null;
	}
	return null;
};
/** Split on whitespace outside parentheses so rgba(...) colours stay one token. */
var splitTopLevel = (body) => {
	const parts = [];
	let depth = 0;
	let current = "";
	for (const char of body) {
		if (char === "(") depth++;
		else if (char === ")") depth--;
		if (char === " " && depth === 0) {
			if (current) parts.push(current);
			current = "";
			continue;
		}
		current += char;
	}
	if (current) parts.push(current);
	return parts;
};
var parseDropShadowBody = (body) => {
	const parts = splitTopLevel(body);
	const lengths = parts.filter((part) => PX_LENGTH_RE.test(part)).map((part) => Number.parseFloat(part));
	if (lengths.length < 2 || lengths.length > 3) return null;
	const colors = parts.filter((part) => !PX_LENGTH_RE.test(part));
	if (parts.length - colors.length !== lengths.length) return null;
	return {
		kind: "drop-shadow",
		x: lengths[0],
		y: lengths[1],
		blur: lengths[2] ?? 0,
		color: colors.join(" ") || "rgba(0, 0, 0, 0)"
	};
};
var parseAngleDegrees = (body) => {
	const trimmed = body.trim();
	if (trimmed === "0") return 0;
	const numeric = Number.parseFloat(trimmed);
	if (Number.isNaN(numeric)) return null;
	if (trimmed.endsWith("deg")) return numeric;
	if (trimmed.endsWith("grad")) return numeric * .9;
	if (trimmed.endsWith("rad")) return numeric * 180 / Math.PI;
	if (trimmed.endsWith("turn")) return numeric * 360;
	return null;
};
/**
* Render the chain as a canvas ctx.filter string, scaling all device-space
* lengths (blur radii, shadow offsets) by the capture scale. Unitless
* functions and hue angles are scale-invariant.
*/
var nativeFilterString = (filter, scale) => filter.functions.map((fn) => {
	switch (fn.kind) {
		case "blur": return `blur(${fn.value * scale}px)`;
		case "drop-shadow": return `drop-shadow(${fn.x * scale}px ${fn.y * scale}px ${fn.blur * scale}px ${fn.color})`;
		case "unitless": return fn.name === "hue-rotate" ? `hue-rotate(${fn.value}deg)` : `${fn.name}(${fn.value})`;
		case "url": return `url("${fn.ref}")`;
	}
}).join(" ");
/**
* Outset (in CSS pixels) a surface must grow so blur/shadow spillover is not
* cropped. Unitless functions never spread beyond the bounds. Consecutive
* blurs compound, so their radii sum. A url() reference can paint up to its
* filter region, which may extend beyond the border box.
*/
function filterOutset(filter, references) {
	let blurSum = 0;
	let maxShadowOffset = 0;
	let referenceOutset = 0;
	for (const fn of filter.functions) if (fn.kind === "blur") blurSum += fn.value;
	else if (fn.kind === "drop-shadow") {
		blurSum += fn.blur;
		maxShadowOffset = Math.max(maxShadowOffset, Math.abs(fn.x), Math.abs(fn.y));
	} else if (fn.kind === "url") referenceOutset += references?.get(fn.ref)?.outset ?? 0;
	return Math.ceil(3 * blurSum + maxShadowOffset + referenceOutset);
}
function canvasLike(source) {
	const canvas = (source.ownerDocument ?? document).createElement("canvas");
	canvas.width = source.width;
	canvas.height = source.height;
	return canvas;
}
var decodeSurface = (image, signal) => new Promise((resolve, reject) => {
	let settled = false;
	let drawTimer;
	const finish = (error) => {
		settled = true;
		clearTimeout(timer);
		clearTimeout(drawTimer);
		signal?.removeEventListener("abort", abort);
		if (error) reject(error);
		else resolve();
	};
	const abort = () => finish(new DOMException("The operation was aborted.", "AbortError"));
	const timer = setTimeout(() => finish(new FilterSurfaceError("Filter surface image decode timed out")), 1e4);
	signal?.addEventListener("abort", abort, { once: true });
	if (signal?.aborted) return abort();
	const decoded = () => {
		if (settled) return;
		const prototype = image.ownerDocument.defaultView?.CanvasRenderingContext2D?.prototype;
		if (prototype && !("filter" in prototype)) drawTimer = setTimeout(finish, 4);
		else finish();
	};
	const failed = () => finish(new FilterSurfaceError("Filter surface image decode failed"));
	try {
		image.decode().then(decoded, failed);
	} catch {
		failed();
	}
});
var canvasFilterSupport = /* @__PURE__ */ new WeakMap();
function supportsNativeFilters(owner = document) {
	const cached = canvasFilterSupport.get(owner);
	if (cached !== void 0) return cached;
	const source = owner.createElement("canvas");
	const target = owner.createElement("canvas");
	let supported = false;
	try {
		source.width = source.height = target.width = target.height = 32;
		const input = source.getContext("2d");
		const context = target.getContext("2d");
		if (input && context && "filter" in context) {
			input.fillStyle = "#fff";
			input.fillRect(8, 8, 8, 8);
			context.filter = "blur(2px)";
			context.drawImage(source, 0, 0);
			const blurred = (context.getImageData(6, 12, 1, 1).data[3] ?? 0) > 0;
			context.clearRect(0, 0, 32, 32);
			context.filter = "drop-shadow(12px 0px 0px rgba(255, 0, 0, 0.5))";
			context.drawImage(source, 0, 0);
			const shadow = context.getImageData(24, 12, 1, 1).data;
			supported = blurred && (shadow[0] ?? 0) > 240 && (shadow[1] ?? 0) < 10 && (shadow[3] ?? 0) >= 126 && (shadow[3] ?? 0) <= 129;
		}
	} catch {} finally {
		releaseSurface(source);
		releaseSurface(target);
	}
	canvasFilterSupport.set(owner, supported);
	return supported;
}
function tryNativeFilterSurface(source, filter, opacity, scale, signal) {
	let filtered;
	let output;
	let complete = false;
	try {
		throwIfAborted(signal);
		filtered = canvasLike(source);
		const context = filtered.getContext("2d");
		if (!context || !("filter" in context)) return null;
		context.filter = nativeFilterString(filter, scale);
		if (context.filter === "none" || context.filter === "") return null;
		context.drawImage(source, 0, 0);
		throwIfAborted(signal);
		output = canvasLike(source);
		const composite = output.getContext("2d");
		if (!composite) return null;
		composite.globalAlpha = opacity;
		composite.drawImage(filtered, 0, 0);
		throwIfAborted(signal);
		complete = true;
		return output;
	} catch {
		throwIfAborted(signal);
		return null;
	} finally {
		if (filtered) releaseSurface(filtered);
		if (output && !complete) releaseSurface(output);
	}
}
/**
* The SVG fallback predates the ordered-chain parser and only expresses the
* blur + single drop-shadow subset (at most one of each, blur before the
* shadow). Chains outside that subset reject with FilterSurfaceError so the
* caller keeps its legacy renderer instead of rendering a wrong filter.
*/
var isSvgExpressible = (filter) => {
	let blurs = 0;
	let shadows = 0;
	for (const fn of filter.functions) if (fn.kind === "blur") blurs++;
	else if (fn.kind === "drop-shadow") shadows++;
	else return false;
	if (blurs > 1 || shadows > 1) return false;
	if (blurs > 0 && shadows > 0) return filter.functions.findIndex((fn) => fn.kind === "blur") < filter.functions.findIndex((fn) => fn.kind === "drop-shadow");
	return true;
};
async function renderFilterSurface(source, filter, opacity, scale, signal, references) {
	throwIfAborted(signal);
	if (filter.functions.some((fn) => fn.kind === "url")) return renderReferencedFilterSurface(source, filter, opacity, scale, signal, references);
	if (filter.functions.length > 0 && supportsNativeFilters(source.ownerDocument ?? document)) {
		const output = tryNativeFilterSurface(source, filter, opacity, scale, signal);
		if (output) return output;
	}
	if (!isSvgExpressible(filter)) throw new FilterSurfaceError("Filter chain requires native canvas filters");
	return renderSvgFilterSurface(source, filter, opacity, scale, signal);
}
/**
* Split a chain at its url() references: each reference is one SVG pass, and
* the standard functions between them run through the usual backends. Every
* step filters the previous step's complete output at alpha 1, then CSS
* opacity is applied once, as for any other chain.
*/
async function renderReferencedFilterSurface(source, filter, opacity, scale, signal, context) {
	const steps = [];
	for (const fn of filter.functions) {
		if (fn.kind === "url") {
			const reference = context?.references?.get(fn.ref);
			if (!reference) throw new FilterSurfaceError(`Filter reference ${fn.ref} cannot be resolved`);
			steps.push(reference);
			continue;
		}
		const last = steps[steps.length - 1];
		if (Array.isArray(last)) last.push(fn);
		else steps.push([fn]);
	}
	const origin = context?.origin ?? {
		x: 0,
		y: 0
	};
	const last = steps[steps.length - 1];
	const opacityApplied = Array.isArray(last);
	let current = source;
	try {
		for (const step of steps) {
			const next = Array.isArray(step) ? await renderFilterSurface(current, { functions: step }, step === last ? opacity : 1, scale, signal) : await renderReferenceSurface(current, step, origin, scale, signal);
			if (current !== source) releaseSurface(current);
			current = next;
		}
		if (opacityApplied || opacity === 1) {
			const output = current;
			current = source;
			return output;
		}
		return drawWithOpacity(current, opacity);
	} finally {
		if (current !== source) releaseSurface(current);
	}
}
function drawWithOpacity(source, opacity) {
	const output = canvasLike(source);
	const context = output.getContext("2d");
	if (!context) {
		releaseSurface(output);
		throw new FilterSurfaceError("Filter surface canvas is unavailable");
	}
	context.globalAlpha = opacity;
	try {
		context.drawImage(source, 0, 0);
		return output;
	} catch {
		releaseSurface(output);
		throw new FilterSurfaceError("Filter surface image cannot be drawn");
	}
}
var SVG_NS = "http://www.w3.org/2000/svg";
function createSvgElement(owner, tag, attributes = {}) {
	const node = owner.createElementNS(SVG_NS, tag);
	Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, String(value)));
	return node;
}
function serializeSurface(source) {
	try {
		const url = source.toDataURL("image/png");
		if (url === "data:,") throw new Error("Canvas size is unsupported");
		return url;
	} catch {
		throw new FilterSurfaceError("Filter surface pixels cannot be serialized");
	}
}
/** Decode a filtered SVG image and draw it onto a surface-sized canvas. */
async function drawSvgSurface(svg, source, opacity, signal) {
	const imageWindow = (source.ownerDocument ?? document).defaultView;
	const image = imageWindow?.Image ? new imageWindow.Image() : new Image();
	let output;
	try {
		image.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
		await decodeSurface(image, signal);
		throwIfAborted(signal);
		output = canvasLike(source);
		const context = output.getContext("2d");
		if (!context) throw new FilterSurfaceError("Filter surface canvas is unavailable");
		context.globalAlpha = opacity;
		context.drawImage(image, 0, 0);
		return output;
	} catch (error) {
		if (output) releaseSurface(output);
		if (signal?.aborted) throwIfAborted(signal);
		throw error instanceof FilterSurfaceError ? error : new FilterSurfaceError("Filter surface image cannot be drawn");
	} finally {
		image.removeAttribute("src");
	}
}
/**
* Apply a referenced SVG filter to the complete surface. The viewBox is in CSS
* pixels, so the filter's user units scale with the capture, and the image is
* placed so user space starts at the element's border box, as it does for the
* live element. Canvas filters cannot express either: their lengths are in
* device pixels and their bounding box is the whole canvas.
*/
async function renderReferenceSurface(source, reference, origin, scale, signal) {
	throwIfAborted(signal);
	const owner = source.ownerDocument ?? document;
	const width = source.width / scale;
	const height = source.height / scale;
	const svg = createSvgElement(owner, "svg", {
		width: source.width,
		height: source.height,
		viewBox: `0 0 ${width} ${height}`
	});
	const defs = createSvgElement(owner, "defs");
	const filterElement = owner.importNode(reference.element, true);
	filterElement.setAttribute("id", "composited-reference");
	defs.appendChild(filterElement);
	svg.appendChild(defs);
	const group = createSvgElement(owner, "g", { transform: `translate(${origin.x} ${origin.y})` });
	group.appendChild(createSvgElement(owner, "image", {
		x: -origin.x,
		y: -origin.y,
		width,
		height,
		href: serializeSurface(source),
		filter: "url(#composited-reference)"
	}));
	svg.appendChild(group);
	return drawSvgSurface(svg, source, 1, signal);
}
async function renderSvgFilterSurface(source, filter, opacity, scale, signal) {
	throwIfAborted(signal);
	const blur = filter.functions.find((fn) => fn.kind === "blur");
	const shadow = filter.functions.find((fn) => fn.kind === "drop-shadow");
	const blurValue = blur && blur.kind === "blur" ? blur.value : 0;
	const shadowValue = shadow && shadow.kind === "drop-shadow" ? {
		x: shadow.x,
		y: shadow.y,
		blur: shadow.blur,
		color: shadow.color
	} : void 0;
	if (!blurValue && !shadowValue) return drawWithOpacity(source, opacity);
	const svgDocument = source.ownerDocument ?? document;
	const element = (tag, attributes = {}) => createSvgElement(svgDocument, tag, attributes);
	const svg = element("svg", {
		width: source.width,
		height: source.height,
		viewBox: `0 0 ${source.width} ${source.height}`
	});
	const defs = element("defs");
	const filterElement = element("filter", {
		id: "composited-filter",
		filterUnits: "userSpaceOnUse",
		x: 0,
		y: 0,
		width: source.width,
		height: source.height,
		"color-interpolation-filters": "sRGB"
	});
	if (blurValue) filterElement.appendChild(element("feGaussianBlur", {
		stdDeviation: blurValue * scale,
		result: "blurred-source"
	}));
	if (shadowValue) {
		filterElement.appendChild(element("feGaussianBlur", {
			in: blurValue ? "blurred-source" : "SourceAlpha",
			stdDeviation: shadowValue.blur * scale
		}));
		filterElement.appendChild(element("feOffset", {
			dx: shadowValue.x * scale,
			dy: shadowValue.y * scale,
			result: "offset-shadow"
		}));
		filterElement.appendChild(element("feFlood", { "flood-color": shadowValue.color }));
		filterElement.appendChild(element("feComposite", {
			in2: "offset-shadow",
			operator: "in"
		}));
		const merge = element("feMerge");
		merge.appendChild(element("feMergeNode"));
		merge.appendChild(element("feMergeNode", { in: blurValue ? "blurred-source" : "SourceGraphic" }));
		filterElement.appendChild(merge);
	}
	defs.appendChild(filterElement);
	svg.appendChild(defs);
	svg.appendChild(element("image", {
		width: source.width,
		height: source.height,
		href: serializeSurface(source),
		filter: "url(#composited-filter)"
	}));
	return drawSvgSurface(svg, source, opacity, signal);
}
var MAX_SURFACE_PIXELS = 16777216;
var MAX_SURFACE_SIDE = 8192;
function reserveSurface(budget, width, height) {
	const pixels = width * height * 4;
	if (!Number.isFinite(pixels) || width <= 0 || height <= 0 || width > 8192 || height > 8192 || budget.pixels + pixels > 16777216) return 0;
	budget.pixels += pixels;
	return pixels;
}
var expand = (b, margin) => b.add(-margin, -margin, margin * 2, margin * 2);
var union = (a, b) => new Bounds(Math.min(a.left, b.left), Math.min(a.top, b.top), Math.max(a.left + a.width, b.left + b.width) - Math.min(a.left, b.left), Math.max(a.top + a.height, b.top + b.height) - Math.min(a.top, b.top));
function surfaceBounds(container) {
	const styles = container.styles;
	let bounds = container.bounds;
	for (const shadow of styles.boxShadow) if (!shadow.inset) {
		const spread = Math.max(0, shadow.spread.number) + 3 * shadow.blur.number;
		bounds = union(bounds, expand(container.bounds.add(shadow.offsetX.number, shadow.offsetY.number, 0, 0), spread));
	}
	for (const text of container.textNodes) for (const part of text.textBounds) {
		const ink = expand(part.bounds, 2 * getAbsoluteValue(styles.fontSize, container.bounds.height) + styles.webkitTextStrokeWidth);
		bounds = union(bounds, ink);
		for (const shadow of styles.textShadow) bounds = union(bounds, expand(ink.add(shadow.offsetX.number, shadow.offsetY.number, 0, 0), 3 * shadow.blur.number));
	}
	for (const child of container.elements) if (child.styles.isVisible()) bounds = union(bounds, surfaceBounds(child));
	const filter = parseFilterChain(styles.filter);
	return expand(bounds, filter ? filterOutset(filter, container.filterReferences) : 0);
}
function cropSurface(bounds, viewport, margin, scale) {
	const area = expand(viewport, margin);
	const left = Math.floor(Math.max(bounds.left, area.left) * scale) / scale;
	const top = Math.floor(Math.max(bounds.top, area.top) * scale) / scale;
	const right = Math.ceil(Math.min(bounds.left + bounds.width, area.left + area.width) * scale) / scale;
	const bottom = Math.ceil(Math.min(bounds.top + bounds.height, area.top + area.height) * scale) / scale;
	return new Bounds(left, top, Math.max(0, right - left), Math.max(0, bottom - top));
}
var repeatMode = (repeat) => {
	switch (repeat) {
		case 1: return "no-repeat";
		case 2: return "repeat-x";
		case 3: return "repeat-y";
		default: return "repeat";
	}
};
var hasTileSize = (width, height) => width > 0 && height > 0 && Number.isFinite(width * height);
var imageTileScale = (scale, width, height, sourceWidth, sourceHeight) => Math.max(1, Math.min(scale, sourceWidth / width, sourceHeight / height));
var rasterizeTile = (owner, width, height, paint, pixelRatio = 1) => {
	if (!hasTileSize(width, height)) return;
	const scale = Math.min(pixelRatio, MAX_SURFACE_SIDE / width, MAX_SURFACE_SIDE / height, Math.sqrt(MAX_SURFACE_PIXELS / (width * height)));
	const canvas = owner.createElement("canvas");
	try {
		canvas.width = Math.max(1, Math.floor(width * scale));
		canvas.height = Math.max(1, Math.floor(height * scale));
		const tile = canvas.getContext("2d");
		if (!tile) {
			releaseSurface(canvas);
			return;
		}
		if (canvas.width !== width || canvas.height !== height) tile.scale(canvas.width / width, canvas.height / height);
		paint(tile);
		return canvas;
	} catch (error) {
		releaseSurface(canvas);
		throw error;
	}
};
/**
* CSS tile dimensions can be fractional or much larger than the output.
* Bound the backing store and restore the CSS period on the pattern itself.
* The pattern captures a snapshot, so the scratch canvas can be released
* immediately even when the pattern will be reused.
*/
var createTilePattern = (ctx, owner, width, height, repeat, paint, pixelRatio = 1) => {
	const canvas = rasterizeTile(owner, width, height, paint, pixelRatio);
	if (!canvas) return;
	try {
		const pattern = ctx.createPattern(canvas, repeat);
		if (!pattern) return;
		if (canvas.width !== width || canvas.height !== height) pattern.setTransform({
			a: width / canvas.width,
			d: height / canvas.height
		});
		return pattern;
	} finally {
		releaseSurface(canvas);
	}
};
/**
* 2D affine matrix utilities for the composited-surface render path.
*
* Matrices use the canvas `transform(a, b, c, d, e, f)` column-vector
* convention:
*
*     | a c e |       | x' |   | a·x + c·y + e |
*     | b d f |  ×    | y' | = | b·x + d·y + f |
*     | 0 0 1 |       |  1 |   |       1       |
*
* `TransformEffect` carries the same tuple order, so effects and bounds can
* share these helpers. Composition follows the canvas post-multiply rule:
* `multiplyMatrix(ancestor, own)` equals `ancestor` followed by `own`.
*/
var IDENTITY_MATRIX = [
	1,
	0,
	0,
	1,
	0,
	0
];
var isIdentityMatrix = (m) => m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1 && m[4] === 0 && m[5] === 0;
/**
* Compose two transforms: the result applies `a` first, then `b`
* (canvas post-multiply, matching successive `ctx.transform` calls).
*/
var multiplyMatrix = (a, b) => [
	a[0] * b[0] + a[2] * b[1],
	a[1] * b[0] + a[3] * b[1],
	a[0] * b[2] + a[2] * b[3],
	a[1] * b[2] + a[3] * b[3],
	a[0] * b[4] + a[2] * b[5] + a[4],
	a[1] * b[4] + a[3] * b[5] + a[5]
];
/** Apply a matrix to a point, returning the mapped [x, y]. */
var applyMatrixToPoint = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
/**
* Map a layout-space Bounds through the matrix and return the axis-aligned
* bounding box of the four transformed corners. Non-uniform scales and
* rotations grow the box; this is intentionally conservative.
*/
var transformBoundsToAabb = (m, bounds) => {
	const corners = [
		applyMatrixToPoint(m, bounds.left, bounds.top),
		applyMatrixToPoint(m, bounds.left + bounds.width, bounds.top),
		applyMatrixToPoint(m, bounds.left, bounds.top + bounds.height),
		applyMatrixToPoint(m, bounds.left + bounds.width, bounds.top + bounds.height)
	];
	const left = Math.min(...corners.map((p) => p[0]));
	const right = Math.max(...corners.map((p) => p[0]));
	const top = Math.min(...corners.map((p) => p[1]));
	const bottom = Math.max(...corners.map((p) => p[1]));
	return new Bounds(left, top, right - left, bottom - top);
};
/**
* Invert an affine matrix. Returns null for singular matrices
* (zero-scale transforms have no meaningful inverse).
*/
var invertMatrix = (m) => {
	const det = m[0] * m[3] - m[1] * m[2];
	if (!Number.isFinite(det) || det === 0) return null;
	const invDet = 1 / det;
	return [
		m[3] * invDet,
		-m[1] * invDet,
		-m[2] * invDet,
		m[0] * invDet,
		(m[2] * m[5] - m[3] * m[4]) * invDet,
		(m[1] * m[4] - m[0] * m[5]) * invDet
	];
};
/**
* Map a visual-space viewport back into the layout space of `m`'s inputs.
* Used where a crop window (visual coordinates) must select content measured
* in layout coordinates: the conservative answer is the AABB of the inverse
* viewport corners.
*/
var inverseTransformBoundsToAabb = (m, bounds) => {
	const inverse = invertMatrix(m);
	if (!inverse) return null;
	return transformBoundsToAabb(inverse, bounds);
};
var TextDecorationRenderer = class {
	ctx;
	constructor(ctx) {
		this.ctx = ctx;
	}
	render(bounds, styles) {
		this.ctx.fillStyle = asString(styles.textDecorationColor ?? styles.color);
		let thickness = 1;
		if (typeof styles.textDecorationThickness === "number") thickness = styles.textDecorationThickness;
		else if (styles.textDecorationThickness === "from-font") thickness = Math.max(1, Math.floor(styles.fontSize.number * .05));
		let underlineOffset = 0;
		if (typeof styles.textUnderlineOffset === "number") underlineOffset = styles.textUnderlineOffset;
		const decorationStyle = styles.textDecorationStyle;
		styles.textDecorationLine.forEach((line) => {
			let y = 0;
			switch (line) {
				case 1:
					y = bounds.top + bounds.height - thickness + underlineOffset;
					break;
				case 2:
					y = bounds.top;
					break;
				case 3:
					y = bounds.top + (bounds.height / 2 - thickness / 2);
					break;
				default: return;
			}
			this.draw(bounds.left, y, bounds.width, thickness, decorationStyle);
		});
	}
	draw(x, y, width, thickness, style) {
		switch (style) {
			case 0:
				this.ctx.fillRect(x, y, width, thickness);
				break;
			case 1: {
				const gap = Math.max(1, thickness);
				this.ctx.fillRect(x, y, width, thickness);
				this.ctx.fillRect(x, y + thickness + gap, width, thickness);
				break;
			}
			case 2:
				this.drawPattern(x, y, width, thickness, [thickness, thickness * 2]);
				break;
			case 3:
				this.drawPattern(x, y, width, thickness, [thickness * 3, thickness * 2]);
				break;
			case 4:
				this.drawWavy(x, y, width, thickness);
				break;
			default: this.ctx.fillRect(x, y, width, thickness);
		}
	}
	drawPattern(x, y, width, thickness, dash) {
		this.ctx.save();
		this.ctx.beginPath();
		this.ctx.setLineDash(dash);
		this.ctx.lineWidth = thickness;
		this.ctx.strokeStyle = this.ctx.fillStyle;
		this.ctx.moveTo(x, y + thickness / 2);
		this.ctx.lineTo(x + width, y + thickness / 2);
		this.ctx.stroke();
		this.ctx.restore();
	}
	drawWavy(x, y, width, thickness) {
		this.ctx.save();
		this.ctx.beginPath();
		this.ctx.lineWidth = thickness;
		this.ctx.strokeStyle = this.ctx.fillStyle;
		const amplitude = thickness * 2;
		const wavelength = thickness * 4;
		let currentX = x;
		this.ctx.moveTo(currentX, y + thickness / 2);
		while (currentX < x + width) {
			const nextX = Math.min(currentX + wavelength / 2, x + width);
			this.ctx.quadraticCurveTo(currentX + wavelength / 4, y + thickness / 2 - amplitude, nextX, y + thickness / 2);
			currentX = nextX;
			if (currentX < x + width) {
				const nextX2 = Math.min(currentX + wavelength / 2, x + width);
				this.ctx.quadraticCurveTo(currentX + wavelength / 4, y + thickness / 2 + amplitude, nextX2, y + thickness / 2);
				currentX = nextX2;
			}
		}
		this.ctx.stroke();
		this.ctx.restore();
	}
};
/**
* Font measurement utility
*
* Provides Canvas API-based font measurement that works correctly with webfonts
* (which may not be loaded in the original document) and system fonts.
*
* Fallback chain:
*   1. fontBoundingBoxAscent — font-level metric (Chrome 99+, FF 116+, Safari 17.4+)
*   2. actualBoundingBoxAscent — glyph-level metric (widely supported)
*   3. fallback value — coarse CSS fallback
*/
var SAMPLE_TEXT = "Mg";
var isValidMetric = (value) => value !== void 0 && !Number.isNaN(value);
/**
* Measure the baseline ascent and full font box for the currently set font.
*/
var measureFontMetrics = (ctx, fallback) => {
	const tm = ctx.measureText(SAMPLE_TEXT);
	const fontMetrics = tm;
	return {
		baseline: isValidMetric(fontMetrics.fontBoundingBoxAscent) ? fontMetrics.fontBoundingBoxAscent : isValidMetric(tm.actualBoundingBoxAscent) ? tm.actualBoundingBoxAscent : fallback,
		height: isValidMetric(fontMetrics.fontBoundingBoxAscent) && isValidMetric(fontMetrics.fontBoundingBoxDescent) ? fontMetrics.fontBoundingBoxAscent + fontMetrics.fontBoundingBoxDescent : isValidMetric(tm.actualBoundingBoxAscent) && isValidMetric(tm.actualBoundingBoxDescent) ? tm.actualBoundingBoxAscent + tm.actualBoundingBoxDescent : fallback
	};
};
/**
* Measure the baseline ascent for the currently set font.
*
* @param ctx - Canvas 2D rendering context with ctx.font already set
* @param fallback - Fallback value when no metrics are available (e.g. fontSize.number)
* @returns The distance from the text baseline to the top of the bounding box
*/
var measureBaseline = (ctx, fallback) => {
	return measureFontMetrics(ctx, fallback).baseline;
};
/** Keep fills, strokes and background-clip masks on the same shaped run. */
var drawCursiveRun = (ctx, text, letterSpacing, x, y, draw) => {
	if (typeof ctx.letterSpacing !== "string") {
		draw(ctx, text.text, x, y);
		return;
	}
	const previous = ctx.letterSpacing;
	try {
		ctx.letterSpacing = "0px";
		const plain = text.bounds.width - ctx.measureText(text.text).width;
		ctx.letterSpacing = `${letterSpacing}px`;
		const spaced = text.bounds.width - ctx.measureText(text.text).width;
		const usePlain = Math.abs(plain) <= Math.abs(spaced);
		if (usePlain) ctx.letterSpacing = "0px";
		const delta = usePlain ? plain : spaced;
		const dx = ctx.direction === "rtl" && Math.abs(delta) <= Math.max(1, Math.abs(letterSpacing)) ? delta : 0;
		draw(ctx, text.text, x + dx, y);
	} finally {
		ctx.letterSpacing = previous;
	}
};
var TEXT_OVERFLOW_EPSILON = 1;
/**
* Detect CJK (Chinese, Japanese, Korean) characters in a string.
* Vertical writing modes use it to keep CJK glyphs upright and on the
* ideographic baseline while other scripts are rotated.
*
* Covers:
*   U+2E80–U+2FFF  CJK Radicals Supplement, Kangxi Radicals
*   U+3000–U+30FF  CJK Symbols & Punctuation (。、「」…), Hiragana, Katakana
*   U+3400–U+4DBF  CJK Extension A
*   U+4E00–U+9FFF  CJK Unified Ideographs (most common Chinese/Japanese/Korean)
*   U+AC00–U+D7AF  Hangul Syllables
*   U+F900–U+FAFF  CJK Compatibility Ideographs
*   U+FF01–U+FFEF  Halfwidth and Fullwidth Forms (Ａ Ｂ １ ２ ！ ？ etc.)
*/
var CJK_CHAR_REGEX = /[\u2E80-\u2FFF\u3000-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF01-\uFFEF]/;
var hasCJKCharacters = (text) => CJK_CHAR_REGEX.test(text);
/**
* Chromium-based engines render stroked text with visibly sharper joins when
* `miter` is requested, closely matching their own -webkit-text-stroke
* output; other engines need `round` joins to avoid glyph spikes. No CSS or
* platform API expresses this behavioural difference, so engine detection is
* the only reliable signal: `navigator.userAgentData` is Chromium-only, with
* the legacy `window.chrome` marker as a fallback for older webviews.
*/
var isChromiumEngine = () => {
	if (typeof navigator === "undefined") return false;
	if (navigator.userAgentData !== void 0) return true;
	return (typeof window !== "undefined" ? window : void 0)?.chrome !== void 0;
};
var getTextStrokeLineJoin = () => isChromiumEngine() ? "miter" : "round";
/**
* Text Renderer
*
* Specialized renderer for text content.
* Extracted from CanvasRenderer to improve code organization and maintainability.
*/
var TextRenderer = class {
	ctx;
	options;
	decorationRenderer;
	/**
	* Baseline ascent per font string. Consecutive text nodes overwhelmingly
	* share a font, and each measureBaseline call issues a canvas measureText,
	* so repeated fonts are memoised (bounded; cleared if the working set
	* exceeds the cap).
	*/
	baselineCache = /* @__PURE__ */ new Map();
	/**
	* Per-render glyph width cache. Keyed by glyph + font string,
	* avoids redundant `measureText` calls when letter-spacing is non-zero.
	* Cleared at the start of each renderTextNode call.
	*/
	glyphWidthCache = null;
	constructor(deps) {
		this.ctx = deps.ctx;
		this.options = deps.options;
		this.decorationRenderer = new TextDecorationRenderer(deps.ctx);
	}
	/**
	* Returns the cached width for a glyph+font pair, measuring via
	* measureText if not yet cached. Only used when letterSpacing !== 0
	* (the zero-spacing path handles whole words directly).
	*/
	cachedMeasureText(glyph, fontString) {
		let cache = this.glyphWidthCache;
		if (!cache) {
			cache = /* @__PURE__ */ new Map();
			this.glyphWidthCache = cache;
		}
		const key = glyph + fontString;
		let w = cache.get(key);
		if (w === void 0) {
			w = this.ctx.measureText(glyph).width;
			cache.set(key, w);
		}
		return w;
	}
	/**
	* Iterate grapheme clusters one-by-one, applying correct letter-spacing.
	*
	* Issue #73: When letter-spacing is non-zero, text must be rendered character by
	* character, adding `letterSpacing` to each character's advance width.
	*
	* In horizontal text every glyph keeps the alphabetic baseline, CJK included:
	* inline layout aligns a whole line on its alphabetic baseline regardless of
	* script, and `baseline` was measured for that. Drawing CJK graphemes at the
	* same y with `textBaseline = 'ideographic'` lifts them above the Latin text
	* next to them, and away from where the `letterSpacing === 0` whole-string
	* path draws them.
	*
	* The `renderFn` callback receives (letter, x, y) and performs the actual draw
	* call (fillText or strokeText), allowing fill and stroke paths to share one
	* implementation.
	*/
	iterateLettersWithLetterSpacing(text, letterSpacing, baseline, writingMode, renderFn) {
		if (isVerticalWritingMode(writingMode)) {
			this.iterateVerticalGlyphs(text, letterSpacing, baseline, writingMode, renderFn);
			return;
		}
		const letters = segmentGraphemes(text.text);
		const y = text.bounds.top + baseline;
		const fontString = this.ctx.font;
		let left = text.bounds.left;
		for (let i = 0; i < letters.length; i++) {
			const letter = at(letters, i);
			renderFn(letter, left, y);
			if (i + 1 < letters.length) left += this.cachedMeasureText(letter, fontString) + letterSpacing;
		}
	}
	iterateVerticalGlyphs(text, letterSpacing, baseline, writingMode, renderFn) {
		const letters = segmentGraphemes(text.text);
		const fontString = this.ctx.font;
		const rotationAngle = writingMode === 4 ? -Math.PI / 2 : Math.PI / 2;
		let top = text.bounds.top;
		for (let i = 0; i < letters.length;) {
			const letter = letters[i];
			if (!(isSidewaysWritingMode(writingMode) || !hasCJKCharacters(letter) && letter.trim().length > 0)) {
				const savedBaseline = this.ctx.textBaseline;
				if (hasCJKCharacters(letter)) this.ctx.textBaseline = "ideographic";
				renderFn(letter, text.bounds.left, top + baseline);
				this.ctx.textBaseline = savedBaseline;
				i++;
				if (i < letters.length) top += this.cachedMeasureText(letter, fontString) + letterSpacing;
				continue;
			}
			const runStart = i;
			while (i < letters.length) {
				const ch = letters[i];
				if (!isSidewaysWritingMode(writingMode) && !hasCJKCharacters(ch) && ch.trim().length === 0) break;
				if (isSidewaysWritingMode(writingMode) || !hasCJKCharacters(ch) && ch.trim().length > 0) i++;
				else break;
			}
			this.ctx.save();
			this.ctx.translate(text.bounds.left + baseline, top);
			this.ctx.rotate(rotationAngle);
			let runOffset = 0;
			for (let j = runStart; j < i; j++) {
				const glyph = letters[j];
				renderFn(glyph, 0, runOffset);
				if (j + 1 < letters.length) runOffset += this.cachedMeasureText(glyph, fontString) + letterSpacing;
			}
			this.ctx.restore();
			top += runOffset;
		}
	}
	/**
	* Render text with letter-spacing applied (fill pass).
	* When letterSpacing is 0 the whole string is drawn in one call; otherwise each
	* grapheme is drawn individually so spacing is applied correctly.
	*/
	renderTextWithLetterSpacing(text, letterSpacing, baseline, writingMode = 0) {
		this.paintText("fillText", text, letterSpacing, baseline, writingMode);
	}
	paintText(operation, text, letterSpacing, baseline, writingMode) {
		const { ctx } = this;
		const { left, top } = text.bounds;
		if (isVerticalWritingMode(writingMode) || letterSpacing !== 0 && text.text.length > 1 && !hasCursiveCharacters(text.text)) {
			this.iterateLettersWithLetterSpacing(text, letterSpacing, baseline, writingMode, (letter, x, y) => {
				ctx[operation](letter, x, y);
			});
			return;
		}
		if (letterSpacing === 0 || text.text.length <= 1) {
			ctx[operation](text.text, left, top + baseline);
			return;
		}
		drawCursiveRun(ctx, text, letterSpacing, left, top + baseline, (target, run, x, y) => {
			target[operation](run, x, y);
		});
	}
	renderTextStrokeWithStyle(text, styles, baseline) {
		if (!styles.webkitTextStrokeWidth || !text.text.trim().length) return;
		this.ctx.strokeStyle = asString(styles.webkitTextStrokeColor);
		this.ctx.lineWidth = styles.webkitTextStrokeWidth;
		this.ctx.lineJoin = getTextStrokeLineJoin();
		this.paintText("strokeText", text, styles.letterSpacing, baseline, styles.writingMode);
		this.ctx.strokeStyle = "";
		this.ctx.lineWidth = 0;
		this.ctx.lineJoin = "miter";
	}
	renderTextFillWithShadows(text, styles, baseline) {
		this.ctx.fillStyle = this.resolveFillColor(styles);
		this.renderTextWithLetterSpacing(text, styles.letterSpacing, baseline, styles.writingMode);
		const textShadows = styles.textShadow;
		if (textShadows.length && text.text.trim().length) {
			textShadows.slice(0).reverse().forEach((textShadow) => {
				this.ctx.shadowColor = asString(textShadow.color);
				this.ctx.shadowOffsetX = textShadow.offsetX.number * this.options.scale;
				this.ctx.shadowOffsetY = textShadow.offsetY.number * this.options.scale;
				this.ctx.shadowBlur = textShadow.blur.number * this.options.scale;
				this.renderTextWithLetterSpacing(text, styles.letterSpacing, baseline, styles.writingMode);
			});
			this.ctx.shadowColor = "";
			this.ctx.shadowOffsetX = 0;
			this.ctx.shadowOffsetY = 0;
			this.ctx.shadowBlur = 0;
		}
	}
	/**
	* Helper method to render text with paint order support
	* Reduces code duplication in line-clamp and normal rendering
	*/
	renderTextBoundWithPaintOrder(textBound, styles, paintOrderLayers, baseline) {
		paintOrderLayers.forEach((paintOrderLayer) => {
			switch (paintOrderLayer) {
				case 0:
					this.ctx.fillStyle = this.resolveFillColor(styles);
					this.renderTextWithLetterSpacing(textBound, styles.letterSpacing, baseline, styles.writingMode);
					break;
				case 1: this.renderTextStrokeWithStyle(textBound, styles, baseline);
			}
		});
	}
	renderTextDecoration(bounds, styles) {
		this.decorationRenderer.render(bounds, styles);
	}
	truncateTextWithEllipsis(text, maxWidth, letterSpacing) {
		const ellipsis = "…";
		const ellipsisWidth = this.ctx.measureText(ellipsis).width;
		const graphemes = segmentGraphemes(text);
		if (letterSpacing === 0) {
			const fits = (n) => this.ctx.measureText(graphemes.slice(0, n).join("")).width + ellipsisWidth <= maxWidth;
			let lo = 0;
			let hi = graphemes.length;
			while (lo < hi) {
				const mid = lo + hi + 1 >> 1;
				if (fits(mid)) lo = mid;
				else hi = mid - 1;
			}
			return graphemes.slice(0, lo).join("") + ellipsis;
		} else {
			const fontString = this.ctx.font;
			let width = ellipsisWidth;
			const result = [];
			for (const letter of graphemes) {
				const glyphWidth = this.cachedMeasureText(letter, fontString);
				if (width + glyphWidth > maxWidth) break;
				result.push(letter);
				width += glyphWidth + letterSpacing;
			}
			return result.join("") + ellipsis;
		}
	}
	/**
	* Create font style array
	* Public method used by list rendering
	*/
	createFontStyle(styles) {
		const fontVariant = styles.fontVariant.filter((variant) => variant === "normal" || variant === "small-caps").join("");
		const fontFamily = styles.fontFamily.join(", ");
		const fontSize = isDimensionToken(styles.fontSize) ? `${styles.fontSize.number}${styles.fontSize.unit}` : `${styles.fontSize.number}px`;
		return [
			[
				styles.fontStyle,
				fontVariant,
				styles.fontWeight,
				fontSize,
				fontFamily
			].join(" "),
			fontFamily,
			fontSize
		];
	}
	/**
	* -webkit-text-fill-color overrides the fill colour while leaving
	* decorations and strokes on `color` (e.g. the classic transparent-fill
	* gradient text). Falls back to `color` when the computed value could not
	* be resolved (currentcolor).
	*/
	resolveFillColor(styles) {
		return asString(styles.webkitTextFillColor ?? styles.color);
	}
	/**
	* Render text with -webkit-line-clamp truncation.
	* Groups text bounds by their Y position into visual lines, then renders
	* only the first N-1 complete lines followed by an ellipsis on the Nth line.
	*/
	renderLineClampedText(text, styles, paintOrder, baseline, containerBounds) {
		const lineHeight = computeLineHeight(styles.lineHeight, styles.fontSize.number);
		const lines = [];
		let currentLine = [];
		let currentLineTop = at(text.textBounds, 0).bounds.top;
		text.textBounds.forEach((tb) => {
			if (Math.abs(tb.bounds.top - currentLineTop) >= lineHeight * .5) {
				if (currentLine.length > 0) lines.push(currentLine);
				currentLine = [tb];
				currentLineTop = tb.bounds.top;
			} else currentLine.push(tb);
		});
		if (currentLine.length > 0) lines.push(currentLine);
		const maxLines = styles.webkitLineClamp;
		if (lines.length <= maxLines) return false;
		for (let i = 0; i < maxLines - 1; i++) at(lines, i).forEach((tb) => this.renderTextBoundWithPaintOrder(tb, styles, paintOrder, baseline));
		const lastLine = lines[maxLines - 1];
		if (lastLine?.length && containerBounds) {
			const textStr = lastLine.map((tb) => tb.text).join("");
			const first = at(lastLine, 0);
			const avail = containerBounds.width - (first.bounds.left - containerBounds.left);
			const bounds = new TextBounds(this.truncateTextWithEllipsis(textStr, avail, styles.letterSpacing), first.bounds);
			for (const layer of paintOrder) if (layer === 0) {
				this.ctx.fillStyle = this.resolveFillColor(styles);
				this.renderTextWithLetterSpacing(bounds, styles.letterSpacing, baseline, styles.writingMode);
			} else if (layer === 1) this.renderTextStrokeWithStyle(bounds, styles, baseline);
		}
		return true;
	}
	/**
	* Render single-line text with text-overflow: ellipsis.
	* Returns true if ellipsis was applied (caller should skip normal rendering).
	*/
	renderEllipsisText(text, styles, paintOrder, baseline, containerBounds) {
		const lineHeight = computeLineHeight(styles.lineHeight, styles.fontSize.number);
		const firstTop = at(text.textBounds, 0).bounds.top;
		if (!text.textBounds.every((tb) => Math.abs(tb.bounds.top - firstTop) < lineHeight * .5)) return false;
		let fullText = text.textBounds.map((tb) => tb.text).join("").replace(/\s+/g, " ").trim();
		if (this.ctx.measureText(fullText).width <= containerBounds.width + TEXT_OVERFLOW_EPSILON) return false;
		const bounds = new TextBounds(this.truncateTextWithEllipsis(fullText, containerBounds.width, styles.letterSpacing), at(text.textBounds, 0).bounds);
		for (const layer of paintOrder) if (layer === 0) this.renderTextFillWithShadows(bounds, styles, baseline);
		else if (layer === 1) this.renderTextStrokeWithStyle(bounds, styles, baseline);
		return true;
	}
	measureBaselineCached(fontString, fallback) {
		let baseline = this.baselineCache.get(fontString);
		if (baseline === void 0) {
			baseline = measureBaseline(this.ctx, fallback);
			if (this.baselineCache.size >= 64) this.baselineCache.clear();
			this.baselineCache.set(fontString, baseline);
		}
		return baseline;
	}
	renderTextNode(text, styles, containerBounds) {
		if (!text.textBounds.length) return;
		this.glyphWidthCache = null;
		const [fontString] = this.createFontStyle(styles);
		this.ctx.font = fontString ?? "";
		this.ctx.direction = styles.direction === 1 ? "rtl" : "ltr";
		this.ctx.textAlign = "left";
		this.ctx.textBaseline = "alphabetic";
		const paintOrder = styles.paintOrder;
		const baseline = this.measureBaselineCached(fontString ?? "", styles.fontSize.number);
		if (styles.webkitLineClamp > 0 && (styles.display & 34) !== 0 && styles.overflowY === 1 && text.textBounds.length > 0) {
			if (this.renderLineClampedText(text, styles, paintOrder, baseline, containerBounds)) return;
		}
		if (this.options.textOverflow !== "clip" && styles.textOverflow === 1 && containerBounds && styles.overflowX === 1 && text.textBounds.length > 0 && this.renderEllipsisText(text, styles, paintOrder, baseline, containerBounds)) return;
		text.textBounds.forEach((tb) => {
			paintOrder.forEach((layer) => {
				if (layer === 0) {
					this.renderTextFillWithShadows(tb, styles, baseline);
					if (styles.textDecorationLine.length) this.renderTextDecoration(tb.bounds, styles);
				} else if (layer === 1) this.renderTextStrokeWithStyle(tb, styles, baseline);
			});
		});
		if (styles.textEmphasisStyle) this.renderTextEmphasis(text, styles, baseline);
	}
	/**
	* Draw text-emphasis marks over (or under) each grapheme cluster.
	*
	* Vertical writing modes are skipped in the current scope: marks would
	* need to sit beside vertical glyph runs rather than above them.
	*/
	renderTextEmphasis(text, styles, baseline) {
		if (isVerticalWritingMode(styles.writingMode)) return;
		const style = styles.textEmphasisStyle;
		if (!style) return;
		const fontSize = styles.fontSize.number;
		const markDiameter = fontSize * .5;
		const color = asString(styles.textEmphasisColor ?? styles.color);
		const position = styles.textEmphasisPosition;
		const drawShapeMark = (centerX, centerY) => {
			if (typeof style === "string") {
				const savedFont = this.ctx.font;
				this.ctx.font = savedFont.replace(/^\S+/, `${markDiameter}px`);
				this.ctx.textAlign = "center";
				this.ctx.fillText(style, centerX, centerY + markDiameter / 3);
				this.ctx.font = savedFont;
				this.ctx.textAlign = "left";
				return;
			}
			const { fill, shape } = style;
			const radius = markDiameter * (shape === "dot" ? .3 : shape === "sesame" ? .26 : .34);
			this.ctx.beginPath();
			if (shape === "sesame") this.ctx.ellipse(centerX, centerY, radius * 1.3, radius * .8, Math.PI / 4, 0, Math.PI * 2);
			else if (shape === "triangle") {
				this.ctx.moveTo(centerX, centerY - radius);
				this.ctx.lineTo(centerX + radius * 1.1, centerY + radius * .8);
				this.ctx.lineTo(centerX - radius * 1.1, centerY + radius * .8);
				this.ctx.closePath();
			} else this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
			if (fill) if (shape === "double-circle") {
				this.ctx.lineWidth = radius * .7;
				this.ctx.stroke();
				this.ctx.beginPath();
				this.ctx.arc(centerX, centerY, radius * .4, 0, Math.PI * 2);
				this.ctx.lineWidth = radius * .35;
				this.ctx.stroke();
			} else this.ctx.fill();
			else {
				this.ctx.lineWidth = Math.max(1, radius * .35);
				this.ctx.stroke();
				if (shape === "double-circle") {
					this.ctx.beginPath();
					this.ctx.arc(centerX, centerY, radius * .5, 0, Math.PI * 2);
					this.ctx.stroke();
				}
			}
		};
		const fontString = this.ctx.font;
		for (const tb of text.textBounds) {
			const baselineY = tb.bounds.top + baseline;
			const centerY = position.over ? baselineY - fontSize - markDiameter * .4 : baselineY + markDiameter * .9;
			let left = tb.bounds.left;
			for (const letter of segmentGraphemes(tb.text)) {
				const width = this.cachedMeasureText(letter, fontString);
				this.ctx.save();
				try {
					this.ctx.fillStyle = color;
					this.ctx.strokeStyle = color;
					this.ctx.lineWidth = 1;
					drawShapeMark(left + width / 2 + styles.letterSpacing / 2, centerY);
				} finally {
					this.ctx.restore();
				}
				left += width + styles.letterSpacing;
			}
		}
	}
};
var calculateBackgroundPositioningArea = (backgroundOrigin, element) => {
	if (backgroundOrigin === 0) return element.bounds;
	if (backgroundOrigin === 2) return contentBox(element);
	return paddingBox(element);
};
var calculateBackgroundPaintingArea = (backgroundClip, element) => {
	if (backgroundClip === 0) return element.bounds;
	if (backgroundClip === 2) return contentBox(element);
	return paddingBox(element);
};
var calculateBackgroundRendering = (container, index, intrinsicSize) => {
	const backgroundPositioningArea = calculateBackgroundPositioningArea(getBackgroundValueForIndex(container.styles.backgroundOrigin, index), container);
	const backgroundPaintingArea = calculateBackgroundPaintingArea(getBackgroundValueForIndex(container.styles.backgroundClip, index), container);
	const backgroundImageSize = calculateBackgroundSize(getBackgroundValueForIndex(container.styles.backgroundSize, index), intrinsicSize, backgroundPositioningArea);
	const [sizeWidth, sizeHeight] = backgroundImageSize;
	const position = getAbsoluteValueForTuple(getBackgroundValueForIndex(container.styles.backgroundPosition, index), backgroundPositioningArea.width - sizeWidth, backgroundPositioningArea.height - sizeHeight);
	return [
		calculateBackgroundRepeatPath(getBackgroundValueForIndex(container.styles.backgroundRepeat, index), position, backgroundImageSize, backgroundPositioningArea, backgroundPaintingArea),
		Math.round(backgroundPositioningArea.left + position[0]),
		Math.round(backgroundPositioningArea.top + position[1]),
		sizeWidth,
		sizeHeight
	];
};
var isAuto = (token) => isIdentToken(token) && token.value === "auto";
var hasIntrinsicValue = (value) => typeof value === "number";
var calculateBackgroundSize = (size, [intrinsicWidth, intrinsicHeight, intrinsicProportion], bounds) => {
	const [first, second] = size;
	if (!first) return [0, 0];
	if (isLengthPercentage(first) && second && isLengthPercentage(second)) return [getAbsoluteValue(first, bounds.width), getAbsoluteValue(second, bounds.height)];
	const hasIntrinsicProportion = hasIntrinsicValue(intrinsicProportion);
	if (isIdentToken(first) && (first.value === "contain" || first.value === "cover")) {
		if (hasIntrinsicValue(intrinsicProportion)) return bounds.width / bounds.height < intrinsicProportion !== (first.value === "cover") ? [bounds.width, bounds.width / intrinsicProportion] : [bounds.height * intrinsicProportion, bounds.height];
		return [bounds.width, bounds.height];
	}
	const hasIntrinsicWidth = hasIntrinsicValue(intrinsicWidth);
	const hasIntrinsicHeight = hasIntrinsicValue(intrinsicHeight);
	const hasIntrinsicDimensions = hasIntrinsicWidth || hasIntrinsicHeight;
	if (isAuto(first) && (!second || isAuto(second))) {
		if (hasIntrinsicWidth && hasIntrinsicHeight) return [intrinsicWidth, intrinsicHeight];
		if (!hasIntrinsicProportion && !hasIntrinsicDimensions) return [bounds.width, bounds.height];
		if (hasIntrinsicDimensions && hasIntrinsicProportion) return [hasIntrinsicWidth ? intrinsicWidth : intrinsicHeight * intrinsicProportion, hasIntrinsicHeight ? intrinsicHeight : intrinsicWidth / intrinsicProportion];
		return [hasIntrinsicWidth ? intrinsicWidth : bounds.width, hasIntrinsicHeight ? intrinsicHeight : bounds.height];
	}
	if (hasIntrinsicProportion) {
		let width = 0;
		let height = 0;
		if (isLengthPercentage(first)) width = getAbsoluteValue(first, bounds.width);
		else if (second && isLengthPercentage(second)) height = getAbsoluteValue(second, bounds.height);
		if (isAuto(first)) width = height * intrinsicProportion;
		else if (!second || isAuto(second)) height = width / intrinsicProportion;
		return [width, height];
	}
	let width = null;
	let height = null;
	if (isLengthPercentage(first)) width = getAbsoluteValue(first, bounds.width);
	else if (second && isLengthPercentage(second)) height = getAbsoluteValue(second, bounds.height);
	if (width !== null && (!second || isAuto(second))) height = hasIntrinsicWidth && hasIntrinsicHeight ? width / intrinsicWidth * intrinsicHeight : bounds.height;
	if (height !== null && isAuto(first)) width = hasIntrinsicWidth && hasIntrinsicHeight ? height / intrinsicHeight * intrinsicWidth : bounds.width;
	if (width !== null && height !== null) return [width, height];
	throw new Error(`Unable to calculate background-size for element`);
};
var getBackgroundValueForIndex = (values, index) => {
	return at(values, index % values.length);
};
var calculateBackgroundRepeatPath = (repeat, [x, y], [width, height], backgroundPositioningArea, backgroundPaintingArea) => {
	const repeatX = repeat === 0 || repeat === 2;
	const repeatY = repeat === 0 || repeat === 3;
	const left = repeatX ? backgroundPaintingArea.left : backgroundPositioningArea.left + x;
	const top = repeatY ? backgroundPaintingArea.top : backgroundPositioningArea.top + y;
	const right = left + (repeatX ? backgroundPaintingArea.width : width);
	const bottom = top + (repeatY ? backgroundPaintingArea.height : height);
	return [
		new Vector(Math.round(left), Math.round(top)),
		new Vector(Math.round(right), Math.round(top)),
		new Vector(Math.round(right), Math.round(bottom)),
		new Vector(Math.round(left), Math.round(bottom))
	];
};
var formatCanvasPath = (ctx, paths) => {
	paths.forEach((point, index) => {
		const start = isBezierCurve(point) ? point.start : point;
		if (index === 0) ctx.moveTo(start.x, start.y);
		else ctx.lineTo(start.x, start.y);
		if (isBezierCurve(point)) ctx.bezierCurveTo(point.startControl.x, point.startControl.y, point.endControl.x, point.endControl.y, point.end.x, point.end.y);
	});
};
var createCanvasPath = (ctx, paths) => {
	ctx.beginPath();
	formatCanvasPath(ctx, paths);
	ctx.closePath();
};
var MAX_CACHED_TILE_PIXELS = MAX_SURFACE_PIXELS / 50;
/**
* Background Renderer
*
* Specialized renderer for element backgrounds.
* Extracted from CanvasRenderer to improve code organization and maintainability.
*/
var BackgroundRenderer = class BackgroundRenderer {
	ctx;
	context;
	canvas;
	scale;
	/**
	* Instance-level LRU cache for background-image patterns.
	* CanvasPatterns are tied to the rendering context and must not be
	* shared across different render passes. This cache lives for the
	* duration of one html2canvas() call.
	*/
	patternCache = new LRUMap(50);
	constructor(deps) {
		this.ctx = deps.ctx;
		this.context = deps.context;
		this.canvas = deps.canvas;
		this.scale = deps.options.scale;
	}
	async renderBackground(container, curves, budget) {
		const { styles, bounds } = container;
		if (!(styles.backgroundImage.length > 0 && (styles.backgroundImage.length > 1 || !isTransparent(styles.backgroundColor)) && styles.backgroundBlendMode.some((mode) => mode !== "normal"))) return this.paintBackground(container, curves);
		const scale = this.scale;
		const width = Math.ceil(bounds.width * scale);
		const height = Math.ceil(bounds.height * scale);
		const reserved = reserveSurface(budget, width, height);
		if (reserved) {
			let canvas;
			try {
				canvas = this.canvas.ownerDocument.createElement("canvas");
				canvas.width = width;
				canvas.height = height;
				const ctx = canvas.getContext("2d");
				if (ctx) {
					ctx.scale(scale, scale);
					ctx.translate(-bounds.left, -bounds.top);
					ctx.imageSmoothingEnabled = this.ctx.imageSmoothingEnabled;
					ctx.imageSmoothingQuality = this.ctx.imageSmoothingQuality;
					await new BackgroundRenderer({
						ctx,
						canvas,
						context: this.context,
						options: {
							width,
							height,
							scale
						}
					}).paintBackground(container, curves);
					this.ctx.drawImage(canvas, bounds.left, bounds.top, width / scale, height / scale);
					return;
				}
			} finally {
				if (canvas) releaseSurface(canvas);
				budget.pixels -= reserved;
			}
		}
		await this.paintBackground(container, curves, false);
	}
	async paintBackground(container, curves, blend = true) {
		const { backgroundImage, backgroundClip, backgroundColor } = container.styles;
		const separateClips = backgroundImage.length > 1 && backgroundClip.length > 1;
		const colorClip = getBackgroundValueForIndex(backgroundClip, Math.max(0, backgroundImage.length - 1));
		this.ctx.save();
		try {
			if (!separateClips || !isTransparent(backgroundColor)) {
				this.path(calculateBackgroundCurvedPaintingArea(colorClip, curves));
				if (!separateClips) this.ctx.clip();
				if (!isTransparent(backgroundColor)) {
					this.ctx.fillStyle = asString(backgroundColor);
					this.ctx.fill();
				}
			}
			if (backgroundImage.length) await this.renderBackgroundImage(container, separateClips ? curves : void 0, blend);
		} finally {
			this.ctx.restore();
		}
	}
	async renderBackgroundImage(container, curves, blend = true) {
		const { backgroundImage: images, backgroundBlendMode: modes, backgroundClip, backgroundColor } = container.styles;
		for (let index = images.length - 1; index >= 0; index--) {
			const backgroundImage = at(images, index);
			if (backgroundImage.type === 7) continue;
			const hasBackdrop = index < images.length - 1 || !isTransparent(backgroundColor);
			const mode = blend && hasBackdrop && modes.length ? getBackgroundValueForIndex(modes, index) : "normal";
			const save = !!curves || mode !== "normal";
			if (save) this.ctx.save();
			try {
				if (curves) {
					this.path(calculateBackgroundCurvedPaintingArea(getBackgroundValueForIndex(backgroundClip, index), curves));
					this.ctx.clip();
				}
				if (mode !== "normal") this.ctx.globalCompositeOperation = mode;
				if (backgroundImage.type === 0) await this.renderBackgroundURLImage(container, backgroundImage, index);
				else if (isGradient(backgroundImage)) this.renderGradient(container, backgroundImage, index);
			} finally {
				if (save) this.ctx.restore();
			}
		}
	}
	/**
	* Render a URL-based background image
	*/
	async renderBackgroundURLImage(container, backgroundImage, index) {
		let image;
		const url = backgroundImage.url;
		try {
			image = await this.context.cache.match(url);
		} catch (e) {
			this.context.logger.error(`Error loading background-image ${url}`);
		}
		if (image) {
			const imageWidth = isNaN(image.width) || image.width === 0 ? 1 : image.width;
			const imageHeight = isNaN(image.height) || image.height === 0 ? 1 : image.height;
			const density = backgroundImage.resolution ?? 1;
			const [path, x, y, width, height] = calculateBackgroundRendering(container, index, [
				imageWidth / density,
				imageHeight / density,
				imageWidth / imageHeight
			]);
			if (!hasTileSize(width, height)) return;
			const mode = repeatMode(getBackgroundValueForIndex(container.styles.backgroundRepeat, index));
			const rendering = container.styles.imageRendering;
			if (mode === "no-repeat") {
				this.ctx.save();
				try {
					this.configureSmoothing(this.ctx, rendering);
					this.ctx.drawImage(image, x, y, width, height);
				} finally {
					this.ctx.restore();
				}
				return;
			}
			const pattern = this.backgroundPattern(container.bounds, width, height, mode, `url|${url}|${rendering}`, (tile) => {
				this.configureSmoothing(tile, rendering);
				tile.drawImage(image, 0, 0, imageWidth, imageHeight, 0, 0, width, height);
			}, imageTileScale(this.scale, width, height, imageWidth, imageHeight));
			if (pattern) this.renderRepeat(path, pattern, x, y);
		}
	}
	renderGradient(container, image, index) {
		const [path, left, top, width, height] = calculateBackgroundRendering(container, index, [
			null,
			null,
			null
		]);
		if (!hasTileSize(width, height)) return;
		const tiled = getBackgroundValueForIndex(container.styles.backgroundRepeat, index) !== 1 && (width < container.bounds.width || height < container.bounds.height || left !== container.bounds.left || top !== container.bounds.top);
		if (isSolidGradient(image) || !tiled && (image.type !== 1 || width * height * this.scale * this.scale > MAX_CACHED_TILE_PIXELS)) {
			this.path(path);
			paintGradient(this.ctx, image, {
				left,
				top,
				width,
				height
			}, true);
			return;
		}
		const pattern = this.backgroundPattern(container.bounds, width, height, "repeat", image, (ctx) => paintGradient(ctx, image, {
			left: 0,
			top: 0,
			width,
			height
		}));
		if (pattern) this.renderRepeat(path, pattern, left, top);
	}
	backgroundPattern(bounds, width, height, mode, source, paint, pixelRatio = Math.max(1, this.scale)) {
		const w = width >= 1 && width >= bounds.width ? Math.round(width * pixelRatio) / pixelRatio : width;
		const h = height >= 1 && height >= bounds.height ? Math.round(height * pixelRatio) / pixelRatio : height;
		if (w * h * pixelRatio * pixelRatio > MAX_CACHED_TILE_PIXELS) return createTilePattern(this.ctx, this.canvas.ownerDocument, w, h, mode, paint, pixelRatio);
		const key = `${typeof source === "string" ? source : JSON.stringify(source)}|${mode}|${width}x${height}|${w}x${h}`;
		const cached = this.patternCache.get(key);
		if (cached) return cached;
		const pattern = createTilePattern(this.ctx, this.canvas.ownerDocument, w, h, mode, paint, pixelRatio);
		if (pattern) this.patternCache.set(key, pattern);
		return pattern;
	}
	/**
	* Render a repeating pattern with offset
	*
	* @param path - Path to fill
	* @param pattern - Canvas pattern or gradient
	* @param offsetX - X offset for pattern
	* @param offsetY - Y offset for pattern
	*/
	renderRepeat(path, pattern, offsetX, offsetY) {
		this.path(path);
		this.ctx.fillStyle = pattern;
		this.ctx.translate(offsetX, offsetY);
		try {
			this.ctx.fill();
		} finally {
			this.ctx.translate(-offsetX, -offsetY);
		}
	}
	configureSmoothing(ctx, imageRendering) {
		if (imageRendering === 2 || imageRendering === 1) {
			this.context.logger.debug(`Disabling image smoothing for background image due to CSS image-rendering`);
			ctx.imageSmoothingEnabled = false;
		} else if (imageRendering === 3) {
			this.context.logger.debug(`Enabling image smoothing for background image due to CSS image-rendering: smooth`);
			ctx.imageSmoothingEnabled = true;
		} else ctx.imageSmoothingEnabled = this.ctx.imageSmoothingEnabled;
		if (this.ctx.imageSmoothingQuality) ctx.imageSmoothingQuality = this.ctx.imageSmoothingQuality;
	}
	/**
	* Create a canvas path from path array
	*
	* @param paths - Array of path points
	*/
	path(paths) {
		createCanvasPath(this.ctx, paths);
	}
};
var calculateBackgroundCurvedPaintingArea = (clip, curves) => {
	switch (clip) {
		case 0: return calculateBorderBoxPath(curves);
		case 2: return calculateContentBoxPath(curves);
		default: return calculatePaddingBoxPath(curves);
	}
};
var parsePathForBorder = (curves, borderSide) => {
	switch (borderSide) {
		case 0: return createPathFromCurves(curves.topLeftBorderBox, curves.topLeftPaddingBox, curves.topRightBorderBox, curves.topRightPaddingBox);
		case 1: return createPathFromCurves(curves.topRightBorderBox, curves.topRightPaddingBox, curves.bottomRightBorderBox, curves.bottomRightPaddingBox);
		case 2: return createPathFromCurves(curves.bottomRightBorderBox, curves.bottomRightPaddingBox, curves.bottomLeftBorderBox, curves.bottomLeftPaddingBox);
		default: return createPathFromCurves(curves.bottomLeftBorderBox, curves.bottomLeftPaddingBox, curves.topLeftBorderBox, curves.topLeftPaddingBox);
	}
};
var parsePathForBorderDoubleOuter = (curves, borderSide) => {
	switch (borderSide) {
		case 0: return createPathFromCurves(curves.topLeftBorderBox, curves.topLeftBorderDoubleOuterBox, curves.topRightBorderBox, curves.topRightBorderDoubleOuterBox);
		case 1: return createPathFromCurves(curves.topRightBorderBox, curves.topRightBorderDoubleOuterBox, curves.bottomRightBorderBox, curves.bottomRightBorderDoubleOuterBox);
		case 2: return createPathFromCurves(curves.bottomRightBorderBox, curves.bottomRightBorderDoubleOuterBox, curves.bottomLeftBorderBox, curves.bottomLeftBorderDoubleOuterBox);
		default: return createPathFromCurves(curves.bottomLeftBorderBox, curves.bottomLeftBorderDoubleOuterBox, curves.topLeftBorderBox, curves.topLeftBorderDoubleOuterBox);
	}
};
var parsePathForBorderDoubleInner = (curves, borderSide) => {
	switch (borderSide) {
		case 0: return createPathFromCurves(curves.topLeftBorderDoubleInnerBox, curves.topLeftPaddingBox, curves.topRightBorderDoubleInnerBox, curves.topRightPaddingBox);
		case 1: return createPathFromCurves(curves.topRightBorderDoubleInnerBox, curves.topRightPaddingBox, curves.bottomRightBorderDoubleInnerBox, curves.bottomRightPaddingBox);
		case 2: return createPathFromCurves(curves.bottomRightBorderDoubleInnerBox, curves.bottomRightPaddingBox, curves.bottomLeftBorderDoubleInnerBox, curves.bottomLeftPaddingBox);
		default: return createPathFromCurves(curves.bottomLeftBorderDoubleInnerBox, curves.bottomLeftPaddingBox, curves.topLeftBorderDoubleInnerBox, curves.topLeftPaddingBox);
	}
};
var parsePathForBorderOuterHalf = (curves, borderSide) => {
	switch (borderSide) {
		case 0: return createPathFromCurves(curves.topLeftBorderBox, curves.topLeftBorderStroke, curves.topRightBorderBox, curves.topRightBorderStroke);
		case 1: return createPathFromCurves(curves.topRightBorderBox, curves.topRightBorderStroke, curves.bottomRightBorderBox, curves.bottomRightBorderStroke);
		case 2: return createPathFromCurves(curves.bottomRightBorderBox, curves.bottomRightBorderStroke, curves.bottomLeftBorderBox, curves.bottomLeftBorderStroke);
		default: return createPathFromCurves(curves.bottomLeftBorderBox, curves.bottomLeftBorderStroke, curves.topLeftBorderBox, curves.topLeftBorderStroke);
	}
};
var parsePathForBorderInnerHalf = (curves, borderSide) => {
	switch (borderSide) {
		case 0: return createPathFromCurves(curves.topLeftBorderStroke, curves.topLeftPaddingBox, curves.topRightBorderStroke, curves.topRightPaddingBox);
		case 1: return createPathFromCurves(curves.topRightBorderStroke, curves.topRightPaddingBox, curves.bottomRightBorderStroke, curves.bottomRightPaddingBox);
		case 2: return createPathFromCurves(curves.bottomRightBorderStroke, curves.bottomRightPaddingBox, curves.bottomLeftBorderStroke, curves.bottomLeftPaddingBox);
		default: return createPathFromCurves(curves.bottomLeftBorderStroke, curves.bottomLeftPaddingBox, curves.topLeftBorderStroke, curves.topLeftPaddingBox);
	}
};
var parsePathForBorderStroke = (curves, borderSide) => {
	switch (borderSide) {
		case 0: return createStrokePathFromCurves(curves.topLeftBorderStroke, curves.topRightBorderStroke);
		case 1: return createStrokePathFromCurves(curves.topRightBorderStroke, curves.bottomRightBorderStroke);
		case 2: return createStrokePathFromCurves(curves.bottomRightBorderStroke, curves.bottomLeftBorderStroke);
		default: return createStrokePathFromCurves(curves.bottomLeftBorderStroke, curves.topLeftBorderStroke);
	}
};
var createStrokePathFromCurves = (outer1, outer2) => {
	const path = [];
	if (isBezierCurve(outer1)) path.push(outer1.subdivide(.5, false));
	else path.push(outer1);
	if (isBezierCurve(outer2)) path.push(outer2.subdivide(.5, true));
	else path.push(outer2);
	return path;
};
var createPathFromCurves = (outer1, inner1, outer2, inner2) => {
	const path = [];
	if (isBezierCurve(outer1)) path.push(outer1.subdivide(.5, false));
	else path.push(outer1);
	if (isBezierCurve(outer2)) path.push(outer2.subdivide(.5, true));
	else path.push(outer2);
	if (isBezierCurve(inner2)) path.push(inner2.subdivide(.5, true).reverse());
	else path.push(inner2);
	if (isBezierCurve(inner1)) path.push(inner1.subdivide(.5, false).reverse());
	else path.push(inner1);
	return path;
};
/**
* Border Renderer
*
* Specialized renderer for element borders.
* Extracted from CanvasRenderer to improve code organization and maintainability.
*/
var BorderRenderer = class {
	ctx;
	pathCallbacks;
	constructor(deps, pathCallbacks) {
		this.ctx = deps.ctx;
		this.pathCallbacks = pathCallbacks;
	}
	/**
	* Render a solid border
	*
	* @param color - Border color
	* @param side - Border side (0=top, 1=right, 2=bottom, 3=left)
	* @param curvePoints - Border curve points
	*/
	async renderSolidBorder(color, side, curvePoints) {
		this.pathCallbacks.path(parsePathForBorder(curvePoints, side));
		this.ctx.fillStyle = asString(color);
		this.ctx.fill();
	}
	/**
	* Render a double border
	* Falls back to solid border if width is too small
	*
	* @param color - Border color
	* @param width - Border width
	* @param side - Border side (0=top, 1=right, 2=bottom, 3=left)
	* @param curvePoints - Border curve points
	*/
	async renderDoubleBorder(color, width, side, curvePoints) {
		if (width < 3) {
			await this.renderSolidBorder(color, side, curvePoints);
			return;
		}
		const outerPaths = parsePathForBorderDoubleOuter(curvePoints, side);
		this.pathCallbacks.path(outerPaths);
		this.ctx.fillStyle = asString(color);
		this.ctx.fill();
		const innerPaths = parsePathForBorderDoubleInner(curvePoints, side);
		this.pathCallbacks.path(innerPaths);
		this.ctx.fill();
	}
	/**
	* Render a groove, ridge, inset or outset border
	*
	* @param color - Border color
	* @param width - Border width
	* @param side - Border side (0=top, 1=right, 2=bottom, 3=left)
	* @param curvePoints - Border curve points
	* @param style - Border style (GROOVE, RIDGE, INSET or OUTSET)
	*/
	async render3DBorder(color, width, side, curvePoints, style) {
		const halved = style === 5 || style === 6;
		if (halved && width < 2) {
			await this.renderSolidBorder(color, side, curvePoints);
			return;
		}
		const { dark, light } = getBorderShades(color);
		const outerColor = (side === 0 || side === 3) === (style === 5 || style === 7) ? dark : light;
		if (!halved) {
			await this.renderSolidBorder(outerColor, side, curvePoints);
			return;
		}
		this.pathCallbacks.path(parsePathForBorderOuterHalf(curvePoints, side));
		this.ctx.fillStyle = asString(outerColor);
		this.ctx.fill();
		this.pathCallbacks.path(parsePathForBorderInnerHalf(curvePoints, side));
		this.ctx.fillStyle = asString(outerColor === dark ? light : dark);
		this.ctx.fill();
	}
	/**
	* Render a dashed or dotted border
	*
	* @param color - Border color
	* @param width - Border width
	* @param side - Border side (0=top, 1=right, 2=bottom, 3=left)
	* @param curvePoints - Border curve points
	* @param style - Border style (DASHED or DOTTED)
	*/
	async renderDashedDottedBorder(color, width, side, curvePoints, style) {
		this.ctx.save();
		const strokePaths = parsePathForBorderStroke(curvePoints, side);
		const boxPaths = parsePathForBorder(curvePoints, side);
		if (style === 2) {
			this.pathCallbacks.path(boxPaths);
			this.ctx.clip();
		}
		let startX, startY, endX, endY;
		if (isBezierCurve(at(boxPaths, 0))) {
			startX = at(boxPaths, 0).start.x;
			startY = at(boxPaths, 0).start.y;
		} else {
			startX = at(boxPaths, 0).x;
			startY = at(boxPaths, 0).y;
		}
		if (isBezierCurve(at(boxPaths, 1))) {
			endX = at(boxPaths, 1).end.x;
			endY = at(boxPaths, 1).end.y;
		} else {
			endX = at(boxPaths, 1).x;
			endY = at(boxPaths, 1).y;
		}
		let length;
		if (side === 0 || side === 2) length = Math.abs(startX - endX);
		else length = Math.abs(startY - endY);
		this.ctx.beginPath();
		if (style === 3) this.pathCallbacks.formatPath(strokePaths);
		else this.pathCallbacks.formatPath(boxPaths.slice(0, 2));
		let dashLength = width < 3 ? width * 3 : width * 2;
		let spaceLength = width < 3 ? width * 2 : width;
		if (style === 3) {
			dashLength = width;
			spaceLength = width;
		}
		let useLineDash = true;
		if (length <= dashLength * 2) useLineDash = false;
		else if (length <= dashLength * 2 + spaceLength) {
			const multiplier = length / (2 * dashLength + spaceLength);
			dashLength *= multiplier;
			spaceLength *= multiplier;
		} else {
			const numberOfDashes = Math.floor((length + spaceLength) / (dashLength + spaceLength));
			const minSpace = (length - numberOfDashes * dashLength) / (numberOfDashes - 1);
			const maxSpace = (length - (numberOfDashes + 1) * dashLength) / numberOfDashes;
			spaceLength = maxSpace <= 0 || Math.abs(spaceLength - minSpace) < Math.abs(spaceLength - maxSpace) ? minSpace : maxSpace;
		}
		if (useLineDash) if (style === 3) this.ctx.setLineDash([0, dashLength + spaceLength]);
		else this.ctx.setLineDash([dashLength, spaceLength]);
		if (style === 3) {
			this.ctx.lineCap = "round";
			this.ctx.lineWidth = width;
		} else this.ctx.lineWidth = width * 2 + 1.1;
		this.ctx.strokeStyle = asString(color);
		this.ctx.stroke();
		this.ctx.setLineDash([]);
		if (style === 2) {
			if (isBezierCurve(at(boxPaths, 0))) {
				const path1 = at(boxPaths, 3);
				const path2 = at(boxPaths, 0);
				this.ctx.beginPath();
				this.pathCallbacks.formatPath([new Vector(path1.end.x, path1.end.y), new Vector(path2.start.x, path2.start.y)]);
				this.ctx.stroke();
			}
			if (isBezierCurve(at(boxPaths, 1))) {
				const path1 = at(boxPaths, 1);
				const path2 = at(boxPaths, 2);
				this.ctx.beginPath();
				this.pathCallbacks.formatPath([new Vector(path1.end.x, path1.end.y), new Vector(path2.start.x, path2.start.y)]);
				this.ctx.stroke();
			}
		}
		this.ctx.restore();
	}
};
var SHADE_STEP = .33;
var DARKEST_SHADED_LUMINANCE = .014;
var LIGHTEST_SHADED_LUMINANCE = .83;
var shadeColor = (color, step) => {
	const channels = [
		color >>> 24 & 255,
		color >>> 16 & 255,
		color >>> 8 & 255
	];
	const alpha = (color & 255) / 255;
	const brightest = Math.max(...channels) / 255;
	if (brightest === 0) {
		const gray = Math.round(Math.max(0, step) * 255);
		return pack(gray, gray, gray, alpha);
	}
	const ratio = Math.min(1, Math.max(0, brightest + step)) / brightest;
	return pack(Math.round(at(channels, 0) * ratio), Math.round(at(channels, 1) * ratio), Math.round(at(channels, 2) * ratio), alpha);
};
/**
* Shades for the edges of a 3D border that face away from the light and towards it
*/
var getBorderShades = (color) => {
	const [, luminance] = rgbLinear2xyz(rgb2rgbLinear([
		(color >>> 24 & 255) / 255,
		(color >>> 16 & 255) / 255,
		(color >>> 8 & 255) / 255
	]));
	if (luminance < DARKEST_SHADED_LUMINANCE) {
		const dark = shadeColor(color, SHADE_STEP);
		return {
			dark,
			light: shadeColor(dark, SHADE_STEP)
		};
	}
	return {
		dark: shadeColor(color, -.33),
		light: luminance > LIGHTEST_SHADED_LUMINANCE ? color : shadeColor(color, SHADE_STEP)
	};
};
var MAX_DIRECT_TILES = 1024;
/**
* Resolve border-image-width to per-side pixel widths. `auto` uses the
* intrinsic slice width when available. Numbers multiply the corresponding
* border width, lengths are absolute and
* percentages refer to the border image area (width for left/right, height
* for top/bottom).
*/
var resolveBorderImageWidths = (width, borderWidths, area, intrinsicSlices) => {
	const sides = width ? [
		width.top,
		width.right,
		width.bottom,
		width.left
	] : null;
	return [
		0,
		1,
		2,
		3
	].map((i) => {
		const side = sides ? sides[i] : null;
		const borderWidth = borderWidths[i] ?? 0;
		if (!side) return borderWidth;
		if (side.kind === "auto") return intrinsicSlices?.[i] ?? borderWidth;
		if (side.kind === "number") return borderWidth * (side.value ?? 1);
		if (side.kind === "length") return side.value ?? 0;
		return (side.value ?? 0) / 100 * (i === 0 || i === 2 ? area.height : area.width);
	});
};
/** Resolve border-image-outset to per-side pixel offsets (numbers multiply the border width). */
var resolveBorderImageOutset = (outset, borderWidths) => {
	const sides = outset ? [
		outset.top,
		outset.right,
		outset.bottom,
		outset.left
	] : null;
	const px = (i) => {
		const side = sides ? sides[i] : null;
		if (!side) return 0;
		if (side.kind === "number") return (borderWidths[i] ?? 0) * (side.value ?? 0);
		return side.value ?? 0;
	};
	return {
		top: px(0),
		right: px(1),
		bottom: px(2),
		left: px(3)
	};
};
var strips = (length, start, end, position, size, before, after) => [
	{
		source: 0,
		extent: start,
		target: position,
		size: before
	},
	{
		source: start,
		extent: length - start - end,
		target: position + before,
		size: size - before - after
	},
	{
		source: length - end,
		extent: end,
		target: position + size - after,
		size: after
	}
];
var tiles = (mode, size, span) => {
	switch (mode) {
		case 2: {
			const count = Math.max(1, Math.round(span / size));
			return {
				size: span / count,
				step: span / count,
				offset: 0,
				count
			};
		}
		case 3: {
			const count = Math.floor(span / size);
			const gap = (span - count * size) / (count + 1);
			return {
				size,
				step: size + gap,
				offset: gap,
				count
			};
		}
		case 1: {
			const middle = (span - size) / 2;
			const offset = middle - Math.max(0, Math.ceil(middle / size)) * size;
			return {
				size,
				step: size,
				offset,
				count: Math.ceil((span - offset) / size)
			};
		}
		default: return {
			size: span,
			step: span,
			offset: 0,
			count: 1
		};
	}
};
var fit = (width, slice) => width > 0 && slice > 0 ? width / slice : 0;
var BorderImageRenderer = class {
	ctx;
	constructor(ctx) {
		this.ctx = ctx;
	}
	renderBorderImage(area, image, slice, repeat, borderTopWidth, borderRightWidth, borderBottomWidth, borderLeftWidth, width = null) {
		if (!hasTileSize(area.width, area.height)) return;
		const intrinsic = "naturalWidth" in image;
		const w = intrinsic ? image.naturalWidth || image.width : Math.ceil(area.width);
		const h = intrinsic ? image.naturalHeight || image.height : Math.ceil(area.height);
		if (!hasTileSize(w, h)) return;
		const cut = (side, length, index) => Math.min(length, (slice.units?.[index] ?? slice.unit) === "percent" ? side * length / 100 : side);
		const slices = [
			cut(slice.top, h, 0),
			cut(slice.right, w, 1),
			cut(slice.bottom, h, 2),
			cut(slice.left, w, 3)
		];
		const [sT, sR, sB, sL] = slices;
		const [top, right, bottom, left] = resolveBorderImageWidths(width, [
			borderTopWidth,
			borderRightWidth,
			borderBottomWidth,
			borderLeftWidth
		], area, intrinsic ? slices : void 0);
		const ratio = Math.min(1, area.width / (left + right), area.height / (top + bottom));
		const dT = top * ratio, dR = right * ratio, dB = bottom * ratio, dL = left * ratio;
		const columns = strips(w, sL, sR, area.left, area.width, dL, dR);
		const rows = strips(h, sT, sB, area.top, area.height, dT, dB);
		const scaleX = intrinsic ? 1 : image.width / w;
		const scaleY = intrinsic ? 1 : image.height / h;
		for (const [row, y] of rows.entries()) {
			if (y.extent <= 0 || y.size <= 0) continue;
			for (const [col, x] of columns.entries()) {
				if (x.extent <= 0 || x.size <= 0 || row === 1 && col === 1 && !slice.fill) continue;
				const xScale = row === 1 ? fit(dT, sT) || fit(dB, sB) || 1 : y.size / y.extent;
				const yScale = col === 1 ? fit(dL, sL) || fit(dR, sR) || 1 : x.size / x.extent;
				const horizontal = tiles(col === 1 ? repeat.horizontal : 0, x.extent * xScale, x.size);
				const vertical = tiles(row === 1 ? repeat.vertical : 0, y.extent * yScale, y.size);
				this.drawRegion(image, x, y, horizontal, vertical, scaleX, scaleY);
			}
		}
	}
	drawRegion(image, x, y, columns, rows, scaleX, scaleY) {
		if (!columns.count || !rows.count || !hasTileSize(columns.step, rows.step)) return;
		const { ctx } = this;
		const draw = (target, left, top) => target.drawImage(image, x.source * scaleX, y.source * scaleY, x.extent * scaleX, y.extent * scaleY, left, top, columns.size, rows.size);
		if (columns.size === x.size && rows.size === y.size) {
			draw(ctx, x.target, y.target);
			return;
		}
		ctx.save();
		try {
			ctx.beginPath();
			ctx.rect(x.target, y.target, x.size, y.size);
			ctx.clip();
			const left = x.target + columns.offset;
			const top = y.target + rows.offset;
			if (columns.count * rows.count > MAX_DIRECT_TILES) {
				const pattern = createTilePattern(ctx, ctx.canvas.ownerDocument, columns.step, rows.step, "repeat", (tile) => {
					tile.imageSmoothingEnabled = ctx.imageSmoothingEnabled;
					draw(tile, 0, 0);
				});
				if (pattern) {
					ctx.translate(left, top);
					ctx.fillStyle = pattern;
					ctx.fillRect(-columns.offset, -rows.offset, x.size, y.size);
				}
				return;
			}
			for (let row = 0; row < rows.count; row++) for (let col = 0; col < columns.count; col++) draw(ctx, left + col * columns.step, top + row * rows.step);
		} finally {
			ctx.restore();
		}
	}
};
/**
* Effects Renderer
*
* Handles rendering effects including:
* - Opacity effects
* - Transform effects (matrix transformations)
* - Clip effects (overflow / border-radius clipping via Path[])
* - Clip-path effects (CSS clip-path shapes: inset, circle, ellipse, polygon, path)
* - Blend effects (mix-blend-mode)
* - Filter effects (CSS filter functions)
*/
/**
* Scale `blur(<n>px)` radii in a ctx.filter string by the device-pixel
* ratio. Other filter functions (brightness, saturate, …) take
* unitless values and are unaffected.
*/
var BLUR_PX_RE = /blur\((\d+(?:\.\d+)?)px\)/gi;
var scaleFilterBlur = (filter, scale) => scale === 1 ? filter : filter.replace(BLUR_PX_RE, (_match, value) => `blur(${parseFloat(value) * scale}px)`);
/**
* Effects Renderer
*
* Manages rendering effects stack including opacity, transforms, and clipping.
* Extracted from CanvasRenderer to improve code organization and maintainability.
*
* ## Save/restore optimisation
*
* Canvas `save()` / `restore()` snapshot and restore the entire canvas state
* (transform matrix, clip region, compositing mode, filter, shadow, …) which
* is relatively expensive. The old implementation called `save()` / `restore()`
* for every single effect unconditionally.
*
* This implementation does a **batch pre-scan** before applying effects:
*
* | Effect type        | Modifies             | Reversible?   | Needs save? |
* |--------------------|----------------------|---------------|-------------|
* | TransformEffect     | transform matrix     | ❌ irreversible | **YES**     |
* | ClipEffect         | clip region          | ❌ cumulative   | **YES**     |
* | ClipPathEffect     | clip region          | ❌ cumulative   | **YES**     |
* | OpacityEffect      | globalAlpha          | ✅ scalar       | NO          |
* | BlendEffect        | globalCompositeOp    | ✅ scalar       | NO          |
* | FilterEffect       | filter + shadow      | ✅ string+vec   | NO          |
*
* When the batch contains *only* lightweight effects (opacity / blend / filter)
* we skip `save()` entirely and manually reset properties on pop.
*
* When the batch contains at least one heavyweight effect (transform / clip /
* clip-path) we call `save()` **once** before the first heavyweight effect and
* `restore()` **once** when that effect is popped.
*/
var EffectsRenderer = class {
	ctx;
	pathCallback;
	scale;
	activeEffects = [];
	/** Whether a canvas state save was performed for the current batch. */
	didSave = false;
	/** Index (0-based, from start of activeEffects array) of the last
	*  heavyweight effect in the batch — the one whose pop triggers
	*  restore(). Set to -1 when no save was performed. */
	saveAtDepth = -1;
	constructor(deps, pathCallback) {
		this.ctx = deps.ctx;
		this.pathCallback = pathCallback;
		this.scale = deps.scale ?? 1;
	}
	/**
	* Apply multiple effects.
	* Clears existing effects and applies new ones.
	*/
	applyEffects(effects) {
		while (this.activeEffects.length) this.popEffect();
		this.didSave = false;
		this.saveAtDepth = -1;
		const isHeavy = (e) => isTransformEffect(e) || isClipEffect(e) || isClipPathEffect(e);
		const lastHeavyIdx = effects.reduceRight((found, e, idx) => found !== -1 ? found : isHeavy(e) ? idx : -1, -1);
		for (let i = 0; i < effects.length; i++) {
			const effect = at(effects, i);
			if (isHeavy(effect)) {
				if (!this.didSave) {
					this.ctx.save();
					this.didSave = true;
				}
				if (i === lastHeavyIdx) this.saveAtDepth = this.activeEffects.length;
			}
			this.applyEffect(effect);
		}
	}
	/**
	* Apply a single effect (called internally by applyEffects).
	*/
	applyEffect(effect) {
		if (isTransformEffect(effect)) {
			this.ctx.translate(effect.offsetX, effect.offsetY);
			this.ctx.transform(effect.matrix[0], effect.matrix[1], effect.matrix[2], effect.matrix[3], effect.matrix[4], effect.matrix[5]);
			this.ctx.translate(-effect.offsetX, -effect.offsetY);
		} else if (isClipEffect(effect)) {
			this.pathCallback.path(effect.path);
			this.ctx.clip();
		} else if (isClipPathEffect(effect)) effect.applyClip(this.ctx);
		else if (isOpacityEffect(effect)) this.ctx.globalAlpha *= effect.opacity;
		else if (isBlendEffect(effect)) this.ctx.globalCompositeOperation = effect.compositeOperation;
		else if (isFilterEffect(effect)) {
			this.ctx.filter = scaleFilterBlur(effect.safeFilterString, this.scale) || "none";
			if (effect.shadow) {
				this.ctx.shadowOffsetX = effect.shadow.offsetX * this.scale;
				this.ctx.shadowOffsetY = effect.shadow.offsetY * this.scale;
				this.ctx.shadowBlur = effect.shadow.blur * this.scale;
				this.ctx.shadowColor = effect.shadow.color;
			}
		}
		this.activeEffects.push(effect);
	}
	/**
	* Remove the most recent effect.
	* Restores canvas state if needed.
	*/
	popEffect() {
		if (this.activeEffects.length === 0) return;
		if (this.didSave && this.activeEffects.length - 1 === this.saveAtDepth) {
			this.ctx.restore();
			this.didSave = false;
			this.saveAtDepth = -1;
		}
		this.activeEffects.pop();
		if (!this.didSave && this.activeEffects.length === 0) {
			this.ctx.globalAlpha = 1;
			this.ctx.globalCompositeOperation = "source-over";
			this.ctx.filter = "none";
			this.ctx.shadowOffsetX = 0;
			this.ctx.shadowOffsetY = 0;
			this.ctx.shadowBlur = 0;
			this.ctx.shadowColor = "rgba(0, 0, 0, 0)";
		}
	}
	/**
	* Get the current number of active effects.
	*/
	getActiveEffectCount() {
		return this.activeEffects.length;
	}
	/**
	* Check if there are any active effects.
	*/
	hasActiveEffects() {
		return this.activeEffects.length > 0;
	}
};
/**
* Mask Renderer
*
* Paints CSS mask-image layers into a mask surface (alpha mask) which the
* caller composites onto the element surface via `destination-in`.
*
* Value grammars are shared with background-image (position/size/repeat), so
* the layer maths mirrors the background renderer but works in the local
* coordinate space of the mask positioning area (default: border box) and
* always fills the whole area — a mask surface is about alpha coverage, not
* about what is visible underneath.
*
* Gradient layers share the background and border painter. Mask mode is
* alpha-only and layers composite with source-over (the default add mode).
*/
/**
* CSS layer lists cycle: a single mask-size applies to every mask-image
* layer, so index access must wrap instead of throwing.
*/
var valueForIndex = (values, index) => values.length ? getBackgroundValueForIndex(values, index) : void 0;
/** Paint alpha masks in page coordinates, clipped to the mask border box. */
var paintMaskLayers = async (ctx, layers, styles, area, matchImage, scale = 1) => {
	if (!hasTileSize(area.width, area.height)) return;
	for (let i = layers.length - 1; i >= 0; i--) {
		const layer = at(layers, i);
		const image = layer.type === 0 ? await matchImage(layer.url) : void 0;
		if (!image && !isGradient(layer)) continue;
		const naturalWidth = image?.naturalWidth || image?.width || area.width;
		const naturalHeight = image?.naturalHeight || image?.height || area.height;
		const density = image ? layer.resolution ?? 1 : 1;
		const size = valueForIndex(styles.maskSize, i);
		const [width, height] = size?.length ? calculateBackgroundSize(size, image ? [
			naturalWidth / density,
			naturalHeight / density,
			naturalWidth / naturalHeight
		] : [
			null,
			null,
			null
		], area) : [naturalWidth / density, naturalHeight / density];
		if (!hasTileSize(width, height)) continue;
		const [x, y] = getAbsoluteValueForTuple(valueForIndex(styles.maskPosition, i) ?? [ZERO_LENGTH], area.width - width, area.height - height);
		const left = area.left + x;
		const top = area.top + y;
		const repeat = valueForIndex(styles.maskRepeat, i) ?? 0;
		if (repeat === 1 || x <= 0 && y <= 0 && x + width >= area.width && y + height >= area.height) {
			const clip = x < 0 || y < 0 || x + width > area.width || y + height > area.height;
			if (clip) {
				ctx.save();
				ctx.beginPath();
				ctx.rect(area.left, area.top, area.width, area.height);
				ctx.clip();
			}
			try {
				if (image) ctx.drawImage(image, left, top, width, height);
				else if (isGradient(layer)) paintGradient(ctx, layer, {
					left,
					top,
					width,
					height
				});
			} finally {
				if (clip) ctx.restore();
			}
			continue;
		}
		const mode = repeatMode(repeat);
		let pattern;
		if (image && width === naturalWidth && height === naturalHeight) pattern = ctx.createPattern(image, mode);
		else {
			const ratio = image ? imageTileScale(scale, width, height, naturalWidth, naturalHeight) : scale;
			pattern = createTilePattern(ctx, ctx.canvas.ownerDocument, width, height, mode, (tile) => {
				if (image) tile.drawImage(image, 0, 0, width, height);
				else if (isGradient(layer)) paintGradient(tile, layer, {
					left: 0,
					top: 0,
					width,
					height
				});
			}, ratio);
		}
		if (pattern) {
			ctx.save();
			try {
				ctx.translate(left, top);
				ctx.fillStyle = pattern;
				ctx.fillRect(-x, -y, area.width, area.height);
			} finally {
				ctx.restore();
			}
		}
	}
};
var calculateObjectFitRendering = (intrinsicWidth, intrinsicHeight, box, objectFit, objectPosition) => {
	if (!(intrinsicWidth > 0 && intrinsicHeight > 0 && box.width > 0 && box.height > 0)) return {
		sx: 0,
		sy: 0,
		sw: 0,
		sh: 0,
		dx: box.left,
		dy: box.top,
		dw: 0,
		dh: 0
	};
	let width = box.width;
	let height = box.height;
	if (objectFit === 8) {
		width = intrinsicWidth;
		height = intrinsicHeight;
	} else if (objectFit === 2 || objectFit === 4 || objectFit === 16) {
		const x = box.width / intrinsicWidth;
		const y = box.height / intrinsicHeight;
		let scale = objectFit === 4 ? Math.max(x, y) : Math.min(x, y);
		if (objectFit === 16) scale = Math.min(1, scale);
		width = intrinsicWidth * scale;
		height = intrinsicHeight * scale;
	}
	const freeX = box.width - width;
	const freeY = box.height - height;
	const x = objectPosition ? getAbsoluteValue(objectPosition[0], freeX) : freeX / 2;
	const y = objectPosition ? getAbsoluteValue(objectPosition[1], freeY) : freeY / 2;
	const left = Math.max(0, x);
	const top = Math.max(0, y);
	const dw = Math.max(0, Math.min(box.width, x + width) - left);
	const dh = Math.max(0, Math.min(box.height, y + height) - top);
	const scaleX = intrinsicWidth / width;
	const scaleY = intrinsicHeight / height;
	return {
		sx: (left - x) * scaleX,
		sy: (top - y) * scaleY,
		sw: dw * scaleX,
		sh: dh * scaleY,
		dx: box.left + left,
		dy: box.top + top,
		dw,
		dh
	};
};
/**
* Render replaced elements: Image, Canvas, SVG, IFrame.
*/
async function renderReplacedElements(ctx, context, options, iframeRendererFactory, container, curves, styles, renderReplacedElementFn) {
	if (container instanceof ImageElementContainer) {
		const prevSmoothing = ctx.imageSmoothingEnabled;
		try {
			const image = await context.cache.match(container.src);
			if (!image) return;
			if (styles.imageRendering === 2 || styles.imageRendering === 1) ctx.imageSmoothingEnabled = false;
			else if (styles.imageRendering === 3) ctx.imageSmoothingEnabled = true;
			renderReplacedElementFn(container, curves, image);
		} catch (e) {
			context.logger.error(`Error rendering image ${container.src.slice(0, 255)}`);
		} finally {
			ctx.imageSmoothingEnabled = prevSmoothing;
		}
	}
	if (container instanceof CanvasElementContainer) renderReplacedElementFn(container, curves, container.canvas);
	if (container instanceof SVGElementContainer) try {
		const image = await context.cache.match(container.svg);
		if (image) renderReplacedElementFn(container, curves, image);
	} catch (e) {
		context.logger.error(`Error loading svg ${container.svg.substring(0, 255)}`);
	}
	if (container instanceof IFrameElementContainer && container.tree) {
		const box = contentBox(container);
		if (box.width <= 0 || box.height <= 0) return;
		const canvas = await iframeRendererFactory(context, {
			scale: options.scale,
			signal: options.signal,
			imageSmoothing: options.imageSmoothing,
			imageSmoothingQuality: options.imageSmoothingQuality,
			textOverflow: options.textOverflow,
			backgroundColor: container.backgroundColor,
			x: context.windowBounds.left,
			y: context.windowBounds.top,
			width: box.width,
			height: box.height
		}).render(container.tree);
		try {
			if (canvas.width && canvas.height) ctx.drawImage(canvas, box.left, box.top, box.width, box.height);
		} finally {
			releaseSurface(canvas);
		}
	}
}
/**
* Native widgets that never display their value as text. Checkbox and radio
* are drawn as controls; range and color must not be painted as their raw
* value over the widget (issue #260).
*/
var INPUT_TYPES_WITHOUT_VALUE_TEXT = /* @__PURE__ */ new Set([
	CHECKBOX,
	RADIO,
	RANGE,
	COLOR
]);
/**
* Render form element content: checkbox, radio, text input.
*/
function renderFormElements(ctx, textRenderer, pathFn, container, styles) {
	if (container instanceof InputElementContainer) {
		const size = Math.min(container.bounds.width, container.bounds.height);
		if (container.type === "checkbox" && container.checked) {
			ctx.save();
			pathFn([
				new Vector(container.bounds.left + size * .39363, container.bounds.top + size * .79),
				new Vector(container.bounds.left + size * .16, container.bounds.top + size * .5549),
				new Vector(container.bounds.left + size * .27347, container.bounds.top + size * .44071),
				new Vector(container.bounds.left + size * .39694, container.bounds.top + size * .5649),
				new Vector(container.bounds.left + size * .72983, container.bounds.top + size * .23),
				new Vector(container.bounds.left + size * .84, container.bounds.top + size * .34085),
				new Vector(container.bounds.left + size * .39363, container.bounds.top + size * .79)
			]);
			ctx.fillStyle = asString(container.styles.accentColor ?? 7733247);
			ctx.fill();
			ctx.restore();
		} else if (container.type === "radio" && container.checked) {
			ctx.save();
			ctx.beginPath();
			ctx.arc(container.bounds.left + size / 2, container.bounds.top + size / 2, size / 4, 0, Math.PI * 2, true);
			ctx.fillStyle = asString(container.styles.accentColor ?? 7733247);
			ctx.fill();
			ctx.restore();
		}
	}
	if (isTextInputElement(container) && container.value.length) {
		const [font] = textRenderer.createFontStyle(styles);
		ctx.font = font ?? "";
		const fontSizeValue = getAbsoluteValue(styles.fontSize, 0);
		ctx.textBaseline = "alphabetic";
		const { baseline, height: fontHeight } = measureFontMetrics(ctx, fontSizeValue);
		ctx.fillStyle = container instanceof InputElementContainer && container.isPlaceholder ? asString(PLACEHOLDER_COLOR) : asString(styles.color);
		ctx.textAlign = "left";
		const bounds = contentBox(container);
		const clipBounds = container instanceof InputElementContainer ? inputTextClipBounds(bounds, paddingBox(container), fontHeight) : bounds;
		let verticalOffset = 0;
		if (container instanceof InputElementContainer) verticalOffset = (bounds.height - fontHeight) / 2;
		const textBounds = bounds.add(0, verticalOffset, 0, 0);
		ctx.save();
		pathFn([
			new Vector(clipBounds.left, clipBounds.top),
			new Vector(clipBounds.left + clipBounds.width, clipBounds.top),
			new Vector(clipBounds.left + clipBounds.width, clipBounds.top + clipBounds.height),
			new Vector(clipBounds.left, clipBounds.top + clipBounds.height)
		]);
		ctx.clip();
		const lines = wrapTextToWidth(ctx, container.value, bounds.width, styles.whiteSpace === "pre" || styles.whiteSpace === "nowrap");
		const lineHeight = computeLineHeight(styles.lineHeight, fontSizeValue);
		lines.forEach((line, index) => {
			let lineX = textBounds.left;
			const lineWidth = ctx.measureText(line).width;
			switch (styles.textAlign) {
				case 1:
					lineX += (bounds.width - lineWidth) / 2;
					break;
				case 2: lineX += bounds.width - lineWidth;
			}
			const lineBounds = new Bounds(lineX, textBounds.top + index * lineHeight, 0, 0);
			textRenderer.renderTextWithLetterSpacing(new TextBounds(line, lineBounds), styles.letterSpacing, baseline, styles.writingMode);
		});
		ctx.restore();
		ctx.textBaseline = "alphabetic";
		ctx.textAlign = "left";
	}
}
/**
* Native single-line inputs may paint value text into their padding area when
* fixed height and vertical padding leave a content box shorter than the font.
* Preserve the content box horizontally, but avoid clipping those glyphs to the
* collapsed vertical content box.
* @internal exported for testing
*/
var inputTextClipBounds = (contentBounds, inputPaddingBox, fontHeight) => contentBounds.height < fontHeight ? new Bounds(contentBounds.left, inputPaddingBox.top, contentBounds.width, inputPaddingBox.height) : contentBounds;
/**
* Split text into lines that fit the given pixel width, preserving hard line
* breaks and (when wrapping is enabled) breaking at word boundaries — mirroring
* how a <textarea> lays out its value.
* @internal exported for testing
*/
var wrapTextToWidth = (ctx, text, maxWidth, noWrap) => {
	const lines = [];
	const paragraphs = text.split("\n");
	for (const paragraph of paragraphs) {
		if (noWrap) {
			lines.push(paragraph);
			continue;
		}
		const words = paragraph.split(/(\s+)/);
		let line = "";
		for (const word of words) {
			const candidate = line + word;
			if (ctx.measureText(candidate).width <= maxWidth || line === "") line = candidate;
			else {
				lines.push(line);
				line = word;
			}
		}
		lines.push(line);
	}
	return lines;
};
/**
* Render list-item marker (image or text).
*/
async function renderListMarker(ctx, context, textRenderer, paint, container, styles) {
	if (container.styles.listStyleImage !== null) {
		const img = container.styles.listStyleImage;
		if (img.type === 0) {
			const url = img.url;
			try {
				const image = await context.cache.match(url);
				if (!image) return;
				const fontSize = getAbsoluteValue(styles.fontSize, 0);
				const naturalWidth = image.naturalWidth || image.width;
				const naturalHeight = image.naturalHeight || image.height;
				if (naturalWidth <= 0 || naturalHeight <= 0) return;
				const markerScale = Math.min(fontSize / naturalWidth, fontSize / naturalHeight);
				const markerWidth = naturalWidth * markerScale;
				const markerHeight = naturalHeight * markerScale;
				const markerCenterY = container.bounds.top + getAbsoluteValue(container.styles.paddingTop, container.bounds.width) + computeLineHeight(styles.lineHeight, styles.fontSize.number) / 2;
				ctx.drawImage(image, container.bounds.left - (markerWidth + 10), markerCenterY - markerHeight / 2, markerWidth, markerHeight);
			} catch (e) {
				context.logger.error(`Error loading list-style-image ${url}`);
			}
		}
	} else if (paint.listValue && container.styles.listStyleType !== -1) {
		const type = container.styles.listStyleType;
		if (type === 0 || type === 1 || type === 2) {
			const size = styles.fontSize.number * .45;
			const cx = container.bounds.left - size * .9;
			const cy = container.bounds.top + getAbsoluteValue(container.styles.paddingTop, container.bounds.width) + computeLineHeight(styles.lineHeight, styles.fontSize.number) / 2;
			ctx.save();
			ctx.fillStyle = asString(styles.color);
			ctx.beginPath();
			if (type === 2) ctx.rect(cx - size / 2, cy - size / 2, size, size);
			else {
				ctx.arc(cx, cy, size / 2, 0, Math.PI * 2);
				if (type === 1) {
					ctx.strokeStyle = asString(styles.color);
					ctx.lineWidth = size * .18;
				}
			}
			if (type === 1) ctx.stroke();
			else ctx.fill();
			ctx.restore();
		} else {
			const [font] = textRenderer.createFontStyle(styles);
			ctx.font = font ?? "";
			ctx.fillStyle = asString(styles.color);
			ctx.textBaseline = "middle";
			ctx.textAlign = "right";
			const bounds = new Bounds(container.bounds.left, container.bounds.top + getAbsoluteValue(container.styles.paddingTop, container.bounds.width), container.bounds.width, computeLineHeight(styles.lineHeight, styles.fontSize.number) / 2 + 1);
			textRenderer.renderTextWithLetterSpacing(new TextBounds(paint.listValue, bounds), styles.letterSpacing, computeLineHeight(styles.lineHeight, styles.fontSize.number) / 2 + 2, styles.writingMode);
			ctx.textBaseline = "bottom";
			ctx.textAlign = "left";
		}
	}
}
/**
* Type guard for text input containers.
*/
var isTextInputElement = (container) => {
	if (container instanceof TextareaElementContainer) return true;
	else if (container instanceof SelectElementContainer) return true;
	else if (container instanceof InputElementContainer && !INPUT_TYPES_WITHOUT_VALUE_TEXT.has(container.type)) return true;
	return false;
};
var shadowRadius = (radius, spread) => {
	const delta = spread > radius ? spread * (1 + Math.pow(radius / spread - 1, 3)) : spread;
	return Math.max(0, radius + delta);
};
var spreadShadowPath = (paths, spread) => {
	if (spread === 0) return paths;
	const corners = paths.map((point, index) => {
		if (!isBezierCurve(point)) return {
			x: point.x,
			y: point.y,
			rx: 0,
			ry: 0
		};
		return {
			x: index % 2 === 0 ? point.start.x : point.end.x,
			y: index % 2 === 0 ? point.end.y : point.start.y,
			rx: Math.abs(point.end.x - point.start.x),
			ry: Math.abs(point.end.y - point.start.y)
		};
	});
	const width = at(corners, 1).x - at(corners, 0).x + 2 * spread;
	const height = at(corners, 3).y - at(corners, 0).y + 2 * spread;
	if (width <= 0 || height <= 0) return [];
	const radii = corners.map((c) => ({
		x: shadowRadius(c.rx, spread),
		y: shadowRadius(c.ry, spread)
	}));
	const ratio = (size, sum) => sum > 0 ? size / sum : 1;
	const factor = Math.min(1, ratio(width, at(radii, 0).x + at(radii, 1).x), ratio(width, at(radii, 3).x + at(radii, 2).x), ratio(height, at(radii, 0).y + at(radii, 3).y), ratio(height, at(radii, 1).y + at(radii, 2).y));
	return paths.map((point, index) => {
		const corner = at(corners, index);
		const x = corner.x + (index === 1 || index === 2 ? spread : -spread);
		const y = corner.y + (index >= 2 ? spread : -spread);
		if (!isBezierCurve(point)) return new Vector(x, y);
		const rx = at(radii, index).x * factor;
		const ry = at(radii, index).y * factor;
		if (!rx || !ry) return new Vector(x, y);
		const sx = rx / corner.rx;
		const sy = ry / corner.ry;
		const resize = (v) => new Vector(x + (v.x - corner.x) * sx, y + (v.y - corner.y) * sy);
		return new BezierCurve(resize(point.start), resize(point.startControl), resize(point.endControl), resize(point.end));
	});
};
var shadowSpace = (matrix, width, height) => {
	const { a, b, c, d, e, f } = matrix;
	if (![
		a,
		b,
		c,
		d,
		e,
		f,
		width,
		height
	].every(Number.isFinite)) return null;
	const determinant = a * d - b * c;
	if (!Number.isFinite(determinant) || determinant === 0) return null;
	const inversePoint = (x, y) => ({
		x: (d * (x - e) - c * (y - f)) / determinant,
		y: (-b * (x - e) + a * (y - f)) / determinant
	});
	const corners = [
		inversePoint(0, 0),
		inversePoint(width, 0),
		inversePoint(width, height),
		inversePoint(0, height)
	];
	if (!corners.every((point) => Number.isFinite(point.x) && Number.isFinite(point.y))) return null;
	const left = Math.min(...corners.map((point) => point.x));
	const top = Math.min(...corners.map((point) => point.y));
	const right = Math.max(...corners.map((point) => point.x));
	const bottom = Math.max(...corners.map((point) => point.y));
	const xx = a * a + b * b;
	const yy = c * c + d * d;
	const xy = a * c + b * d;
	const scale = Math.sqrt((xx + yy + Math.hypot(xx - yy, 2 * xy)) / 2);
	if (!Number.isFinite(scale) || scale <= 0) return null;
	const tolerance = 1e-10 * Math.max(xx, yy);
	return {
		matrix,
		viewport: new Bounds(left, top, right - left, bottom - top),
		scale,
		uniform: Math.abs(xx - yy) <= tolerance && Math.abs(xy) <= tolerance
	};
};
var complement = (ctx, rect, hole) => {
	ctx.beginPath();
	ctx.rect(rect.left, rect.top, rect.width, rect.height);
	if (hole.length) {
		formatCanvasPath(ctx, hole);
		ctx.closePath();
	}
};
var insetHole = (paint, shadow) => {
	const spread = shadow.spread.number;
	const box = paddingBox(paint.container);
	if (box.width - 2 * spread <= 0 || box.height - 2 * spread <= 0) return [];
	return spreadShadowPath(calculatePaddingBoxPath(paint.curves), -spread);
};
var paintShadowSurface = async (ctx, paint, shadow, options, budget, space) => {
	const padding = paddingBox(paint.container);
	const blur = shadow.blur.number / 2;
	const margin = Math.ceil(3 * blur) + 2;
	const spread = shadow.spread.number;
	const bounds = cropSurface((shadow.inset ? padding : paint.container.bounds.add(shadow.offsetX.number - spread, shadow.offsetY.number - spread, 2 * spread, 2 * spread)).add(-margin, -margin, 2 * margin, 2 * margin), space.viewport, margin, space.scale);
	if (!bounds.width || !bounds.height) return true;
	const width = Math.ceil(bounds.width * space.scale);
	const height = Math.ceil(bounds.height * space.scale);
	const reserved = reserveSurface(budget, width, height);
	if (!reserved) return false;
	let source;
	let filtered;
	try {
		source = ctx.canvas.ownerDocument.createElement("canvas");
		source.width = width;
		source.height = height;
		const sourceCtx = source.getContext("2d");
		if (!sourceCtx) return false;
		sourceCtx.scale(space.scale, space.scale);
		sourceCtx.translate(-bounds.left, -bounds.top);
		const path = transformPath(shadow.inset ? insetHole(paint, shadow) : spreadShadowPath(calculateBorderBoxPath(paint.curves), spread), shadow.offsetX.number, shadow.offsetY.number, 0, 0);
		if (shadow.inset) complement(sourceCtx, bounds, path);
		else createCanvasPath(sourceCtx, path);
		sourceCtx.fillStyle = asString(shadow.color);
		sourceCtx.fill(shadow.inset ? "evenodd" : "nonzero");
		filtered = await renderFilterSurface(source, { functions: [{
			kind: "blur",
			value: blur
		}] }, 1, space.scale, options.signal);
		ctx.save();
		try {
			if (shadow.inset) {
				createCanvasPath(ctx, calculatePaddingBoxPath(paint.curves));
				ctx.clip();
			} else {
				complement(ctx, space.viewport, calculateBorderBoxPath(paint.curves));
				ctx.clip("evenodd");
			}
			ctx.drawImage(filtered, bounds.left, bounds.top, filtered.width / space.scale, filtered.height / space.scale);
		} finally {
			ctx.restore();
		}
		return true;
	} catch (error) {
		if (!(error instanceof FilterSurfaceError)) throw error;
		return false;
	} finally {
		if (filtered && filtered !== source) releaseSurface(filtered);
		if (source) releaseSurface(source);
		budget.pixels -= reserved;
	}
};
var paintBoxShadow = async (ctx, paint, shadow, options, budget) => {
	if (options.signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
	if (isTransparent(shadow.color)) return;
	const spread = shadow.spread.number;
	if (!shadow.inset && (paint.container.bounds.width + 2 * spread <= 0 || paint.container.bounds.height + 2 * spread <= 0)) return;
	const knownTransform = typeof ctx.getTransform === "function";
	const matrix = knownTransform ? ctx.getTransform() : {
		a: options.scale,
		b: 0,
		c: 0,
		d: options.scale,
		e: -options.x * options.scale,
		f: -options.y * options.scale
	};
	const space = shadowSpace(matrix, ctx.canvas.width, ctx.canvas.height);
	if (!space) return;
	const { viewport } = space;
	if (shadow.blur.number > 0 && (shadow.inset || !space.uniform) && await paintShadowSurface(ctx, paint, shadow, options, budget, space)) return;
	const padding = paddingBox(paint.container);
	ctx.save();
	try {
		if (shadow.inset && shadow.blur.number === 0) {
			createCanvasPath(ctx, calculatePaddingBoxPath(paint.curves));
			ctx.clip();
			complement(ctx, padding, transformPath(insetHole(paint, shadow), shadow.offsetX.number, shadow.offsetY.number, 0, 0));
			ctx.fillStyle = asString(shadow.color);
			ctx.fill("evenodd");
			return;
		}
		const margin = Math.ceil(shadow.blur.number * 2 + Math.abs(spread) + Math.abs(shadow.offsetX.number) + Math.abs(shadow.offsetY.number)) + 2;
		const sourceBounds = shadow.inset ? padding.add(-margin, -margin, 2 * margin, 2 * margin) : paint.container.bounds.add(-spread, -spread, 2 * spread, 2 * spread);
		const { a, b, c, d, e, f } = matrix;
		const right = sourceBounds.left + sourceBounds.width;
		const bottom = sourceBounds.top + sourceBounds.height;
		const maxX = Math.max(a * sourceBounds.left + c * sourceBounds.top + e, a * right + c * sourceBounds.top + e, a * right + c * bottom + e, a * sourceBounds.left + c * bottom + e);
		const displacement = Math.max(SHADOW_MASK_OFFSET, maxX + margin * space.scale + 2);
		if (shadow.inset) {
			createCanvasPath(ctx, calculatePaddingBoxPath(paint.curves));
			ctx.clip();
		} else {
			complement(ctx, viewport, calculateBorderBoxPath(paint.curves));
			ctx.clip("evenodd");
		}
		if (knownTransform) ctx.setTransform(a, b, c, d, e - displacement, f);
		else ctx.translate(-displacement / a, 0);
		if (shadow.inset) complement(ctx, sourceBounds, insetHole(paint, shadow));
		else createCanvasPath(ctx, spreadShadowPath(calculateBorderBoxPath(paint.curves), spread));
		if (knownTransform) ctx.setTransform(a, b, c, d, e, f);
		else ctx.translate(displacement / a, 0);
		const offsetX = displacement + a * shadow.offsetX.number + c * shadow.offsetY.number;
		const offsetY = b * shadow.offsetX.number + d * shadow.offsetY.number;
		const snap = shadow.blur.number === 0 && (!Number.isInteger(offsetX) || !Number.isInteger(offsetY)) && FEATURES.SNAPS_SHADOW_OFFSETS;
		ctx.shadowOffsetX = snap ? Math.round(offsetX) : offsetX;
		ctx.shadowOffsetY = snap ? Math.round(offsetY) : offsetY;
		ctx.shadowBlur = shadow.blur.number * space.scale;
		ctx.shadowColor = asString(shadow.color);
		ctx.fillStyle = "rgb(0, 0, 0)";
		ctx.fill(shadow.inset ? "evenodd" : "nonzero");
	} finally {
		ctx.restore();
	}
};
var TextClipRenderer = class {
	ctx;
	context;
	scale;
	createFontStyle;
	constructor(deps) {
		this.ctx = deps.ctx;
		this.context = deps.context;
		this.scale = deps.scale;
		this.createFontStyle = deps.createFontStyle;
	}
	async render(paint) {
		const container = paint.container;
		const styles = container.styles;
		const bounds = container.bounds;
		const scale = this.scale;
		if (bounds.width <= 0 || bounds.height <= 0) return;
		const ownerDocument = this.ctx.canvas.ownerDocument ?? document;
		const width = Math.ceil(bounds.width);
		const height = Math.ceil(bounds.height);
		const deviceWidth = Math.ceil(bounds.width * scale);
		const deviceHeight = Math.ceil(bounds.height * scale);
		const offscreen = this.createLayer(ownerDocument, deviceWidth, deviceHeight);
		if (!offscreen) return;
		let mask = null;
		let composite = null;
		let shadowCanvases = null;
		try {
			offscreen.ctx.scale(scale, scale);
			const [fontString] = this.createFontStyle(styles);
			offscreen.ctx.font = fontString ?? "";
			offscreen.ctx.textBaseline = "alphabetic";
			offscreen.ctx.textAlign = "left";
			offscreen.ctx.direction = styles.direction === 1 ? "rtl" : "ltr";
			const baseline = measureBaseline(offscreen.ctx, styles.fontSize.number);
			const bgRenderer = new BackgroundRenderer({
				ctx: offscreen.ctx,
				context: this.context,
				canvas: offscreen.canvas,
				options: {
					width,
					height,
					scale: 1
				}
			});
			if (!isTransparent(styles.backgroundColor)) {
				offscreen.ctx.fillStyle = asString(styles.backgroundColor);
				offscreen.ctx.fillRect(0, 0, width, height);
			}
			offscreen.ctx.save();
			offscreen.ctx.translate(-bounds.left, -bounds.top);
			await bgRenderer.renderBackgroundImage(container);
			offscreen.ctx.restore();
			const drawOptions = {
				bounds,
				baseline,
				letterSpacing: styles.letterSpacing,
				writingMode: styles.writingMode
			};
			mask = this.createGlyphLayer(ownerDocument, deviceWidth, deviceHeight, offscreen.ctx);
			if (!mask) return;
			const hasStroke = !!styles.webkitTextStrokeWidth;
			if (hasStroke) {
				mask.ctx.strokeStyle = asString(styles.webkitTextStrokeColor);
				mask.ctx.lineWidth = styles.webkitTextStrokeWidth;
				mask.ctx.lineJoin = getTextStrokeLineJoin();
			}
			for (const textNode of container.textNodes) for (const textBound of textNode.textBounds) this.drawGlyphs(mask, textBound, drawOptions, (ctx, text, x, y) => {
				ctx.fillText(text, x, y);
				if (hasStroke) ctx.strokeText(text, x, y);
			});
			offscreen.ctx.globalCompositeOperation = "destination-in";
			offscreen.ctx.drawImage(mask.canvas, 0, 0, width, height);
			shadowCanvases = this.renderShadowSilhouettes(paint, ownerDocument, deviceWidth, deviceHeight, offscreen.ctx, styles, drawOptions);
			if (shadowCanvases) {
				composite = this.createLayer(ownerDocument, deviceWidth, deviceHeight);
				if (!composite) return;
				for (const shadowCanvas of shadowCanvases) composite.ctx.drawImage(shadowCanvas, 0, 0);
				composite.ctx.drawImage(offscreen.canvas, 0, 0);
				this.ctx.drawImage(composite.canvas, bounds.left, bounds.top, bounds.width, bounds.height);
			} else this.ctx.drawImage(offscreen.canvas, bounds.left, bounds.top, bounds.width, bounds.height);
		} finally {
			releaseSurface(offscreen.canvas);
			if (mask) releaseSurface(mask.canvas);
			if (composite) releaseSurface(composite.canvas);
			if (shadowCanvases) shadowCanvases.forEach(releaseSurface);
		}
	}
	createLayer(ownerDocument, width, height) {
		const canvas = ownerDocument.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext("2d");
		if (!ctx) return null;
		return {
			canvas,
			ctx
		};
	}
	createGlyphLayer(ownerDocument, width, height, fontSource) {
		const layer = this.createLayer(ownerDocument, width, height);
		if (!layer) return null;
		layer.ctx.scale(this.scale, this.scale);
		layer.ctx.font = fontSource.font;
		layer.ctx.textBaseline = fontSource.textBaseline;
		layer.ctx.textAlign = fontSource.textAlign;
		layer.ctx.direction = fontSource.direction;
		layer.ctx.fillStyle = "#000";
		return layer;
	}
	/**
	* Draw one text bound onto a glyph layer, splitting into per-glyph draws
	* when letter-spacing is in effect so the layout matches the main text
	* renderer. Vertical writing modes fall back to a single draw call.
	*/
	drawGlyphs(layer, textBound, drawOptions, draw) {
		const x = textBound.bounds.left - drawOptions.bounds.left;
		const y = textBound.bounds.top - drawOptions.bounds.top + drawOptions.baseline;
		const { letterSpacing, writingMode } = drawOptions;
		if (letterSpacing === 0 || textBound.text.length <= 1 || isVerticalWritingMode(writingMode)) {
			draw(layer.ctx, textBound.text, x, y);
			return;
		}
		if (hasCursiveCharacters(textBound.text)) {
			drawCursiveRun(layer.ctx, textBound, letterSpacing, x, y, draw);
			return;
		}
		let offset = x;
		for (const letter of segmentGraphemes(textBound.text)) {
			draw(layer.ctx, letter, offset, y);
			offset += layer.ctx.measureText(letter).width + letterSpacing;
		}
	}
	/**
	* Paint the text-shadow silhouettes for every glyph, one canvas per
	* shadow, returned front-to-back (the last shadow sits deepest). Returns
	* null when the element has no text shadows.
	*/
	renderShadowSilhouettes(paint, ownerDocument, deviceWidth, deviceHeight, fontSource, styles, drawOptions) {
		const textShadows = styles.textShadow;
		if (!textShadows.length) return null;
		const canvases = [];
		for (let i = textShadows.length - 1; i >= 0; i--) {
			const textShadow = at(textShadows, i);
			const layer = this.createGlyphLayer(ownerDocument, deviceWidth, deviceHeight, fontSource);
			if (!layer) continue;
			layer.ctx.shadowColor = asString(textShadow.color);
			layer.ctx.shadowOffsetX = textShadow.offsetX.number * this.scale;
			layer.ctx.shadowOffsetY = textShadow.offsetY.number * this.scale;
			layer.ctx.shadowBlur = textShadow.blur.number * this.scale;
			layer.ctx.fillStyle = asString(textShadow.color);
			for (const textNode of paint.container.textNodes) for (const textBound of textNode.textBounds) this.drawGlyphs(layer, textBound, drawOptions, (ctx, text, x, y) => {
				ctx.fillText(text, x, y);
			});
			canvases.push(layer.canvas);
		}
		return canvases.length ? canvases : null;
	}
};
var CanvasRenderer = class CanvasRenderer {
	surfaceRoot;
	surfaceBudget;
	canvas;
	ctx;
	context;
	options;
	backgroundRenderer;
	borderRenderer;
	borderImageRenderer;
	effectsRenderer;
	textRenderer;
	textClipRenderer;
	legacySubtree = false;
	constructor(context, options, surfaceRoot, surfaceBudget = { pixels: 0 }) {
		this.surfaceRoot = surfaceRoot;
		this.surfaceBudget = surfaceBudget;
		this.context = context;
		this.options = options;
		this.canvas = options.canvas ? options.canvas : context.resourceDocument.createElement("canvas");
		const ctx = this.canvas.getContext("2d");
		if (!ctx) {
			if (!options.canvas) releaseSurface(this.canvas);
			if (surfaceRoot) throw new FilterSurfaceError("Filter surface canvas is unavailable");
			throw new Error("Failed to get 2D rendering context from canvas");
		}
		this.ctx = ctx;
		if (!options.canvas) {
			this.canvas.width = Math.floor(options.width * options.scale);
			this.canvas.height = Math.floor(options.height * options.scale);
			this.canvas.style.width = `${options.width}px`;
			this.canvas.style.height = `${options.height}px`;
		}
		if (!options.canvas || surfaceRoot) this.initializeContext();
		this.backgroundRenderer = new BackgroundRenderer({
			ctx: this.ctx,
			context: this.context,
			canvas: this.canvas,
			options: {
				width: options.width,
				height: options.height,
				scale: options.scale
			}
		});
		this.borderRenderer = new BorderRenderer({ ctx: this.ctx }, {
			path: (paths) => this.path(paths),
			formatPath: (paths) => this.formatPath(paths)
		});
		this.borderImageRenderer = new BorderImageRenderer(this.ctx);
		this.effectsRenderer = new EffectsRenderer({
			ctx: this.ctx,
			scale: options.scale
		}, { path: (paths) => this.path(paths) });
		this.textRenderer = new TextRenderer({
			ctx: this.ctx,
			options: {
				scale: options.scale,
				textOverflow: options.textOverflow
			}
		});
		this.textClipRenderer = new TextClipRenderer({
			ctx: this.ctx,
			context: this.context,
			scale: options.scale,
			createFontStyle: (styles) => this.textRenderer.createFontStyle(styles)
		});
		this.context.logger.debug(`Canvas renderer initialized (${options.width}x${options.height}) with scale ${options.scale}`);
	}
	initializeContext() {
		const { options } = this;
		this.ctx.scale(this.options.scale, this.options.scale);
		this.ctx.translate(-options.x, -options.y);
		this.ctx.textBaseline = "bottom";
		if (options.imageSmoothing !== void 0) this.ctx.imageSmoothingEnabled = options.imageSmoothing;
		if (options.imageSmoothingQuality) this.ctx.imageSmoothingQuality = options.imageSmoothingQuality;
	}
	async renderStack(stack) {
		const styles = stack.element.container.styles;
		if (styles.isSubtreeVisible()) {
			const filter = parseFilterChain(styles.filter);
			const hasFilter = filter !== null && filter.functions.length > 0;
			const hasMask = styles.maskImage.length > 0;
			const reflect = styles.webkitBoxReflect;
			const hasBlend = styles.mixBlendMode !== MIX_BLEND_MODE$1.NORMAL;
			const reflectTransformed = reflect && !isIdentityMatrix(this.ancestorTransform(stack.element));
			if (reflectTransformed) this.context.logger.warn("-webkit-box-reflect under an ancestor transform is not supported; the reflection is skipped for this subtree");
			if (stack.element !== this.surfaceRoot && !this.legacySubtree && !reflectTransformed && (hasMask || reflect || hasBlend || filter !== null && (hasFilter || styles.opacity < 1)) && this.canComposite(stack.element)) {
				if (!await this.renderCompositedStack(stack, filter, hasMask, reflect, hasBlend)) {
					this.legacySubtree = true;
					try {
						await this.renderStackContent(stack);
					} finally {
						this.legacySubtree = false;
					}
				}
				return;
			}
			await this.renderStackContent(stack);
		}
	}
	canComposite(paint) {
		const supported = (container) => {
			const styles = container.styles;
			return styles.clipPath.type === 0 && !contains(styles.display, 2048) && parseFilterChain(styles.filter) !== null;
		};
		const subtree = (container) => supported(container) && container.elements.every(subtree);
		let ancestor = paint.parent;
		while (ancestor && ancestor !== this.surfaceRoot) {
			if (!supported(ancestor.container)) return false;
			ancestor = ancestor.parent;
		}
		return subtree(paint.container);
	}
	/**
	* Root-to-element transform accumulated from the ancestor chain's
	* TransformEffects (including zoom), stopping at the surface root. The
	* element's own TransformEffect is intentionally excluded: inside the
	* offscreen surface it is still applied by the normal effects pass, and
	* at composition time it is filtered from the recomposed effect list.
	*/
	ancestorTransform(paint) {
		const chain = [];
		let node = paint;
		while (node && node !== this.surfaceRoot) {
			for (const effect of node.effects) if (isTransformEffect(effect)) chain.push(effect);
			node = node.parent;
		}
		if (chain.length === 0) return IDENTITY_MATRIX;
		let matrix = IDENTITY_MATRIX;
		for (let i = chain.length - 1; i >= 0; i--) {
			const effect = at(chain, i);
			const anchored = multiplyMatrix(multiplyMatrix([
				1,
				0,
				0,
				1,
				effect.offsetX,
				effect.offsetY
			], effect.matrix), [
				1,
				0,
				0,
				1,
				-effect.offsetX,
				-effect.offsetY
			]);
			matrix = multiplyMatrix(matrix, anchored);
		}
		return matrix;
	}
	async renderCompositedStack(stack, filter, hasMask, reflect, hasBlend = false) {
		const signal = this.options.signal;
		if (signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
		const container = stack.element.container;
		const ancestorMatrix = this.ancestorTransform(stack.element);
		const ownTransforms = stack.element.effects.filter(isTransformEffect);
		let chainMatrix = ancestorMatrix;
		for (const effect of ownTransforms) chainMatrix = multiplyMatrix(chainMatrix, multiplyMatrix(multiplyMatrix([
			1,
			0,
			0,
			1,
			effect.offsetX,
			effect.offsetY
		], effect.matrix), [
			1,
			0,
			0,
			1,
			-effect.offsetX,
			-effect.offsetY
		]));
		const layoutBounds = surfaceBounds(container);
		const bounds = cropSurface(isIdentityMatrix(chainMatrix) ? layoutBounds : transformBoundsToAabb(chainMatrix, layoutBounds), new Bounds(this.options.x, this.options.y, this.options.width, this.options.height), filter ? filterOutset(filter, container.filterReferences) : 0, this.options.scale);
		if (!bounds.width || !bounds.height) return true;
		const reserved = reserveSurface(this.surfaceBudget, Math.ceil(bounds.width * this.options.scale), Math.ceil(bounds.height * this.options.scale));
		if (!reserved) {
			this.context.logger.warn("Filter surface budget exceeded; mask/filter/blend effects are dropped for this subtree");
			return false;
		}
		const surfaceWindow = isIdentityMatrix(ancestorMatrix) || !hasMask ? bounds : inverseTransformBoundsToAabb(ancestorMatrix, bounds) ?? bounds;
		const options = {
			...this.options,
			canvas: void 0,
			backgroundColor: null,
			x: surfaceWindow.left,
			y: surfaceWindow.top,
			width: surfaceWindow.width,
			height: surfaceWindow.height
		};
		let source;
		let filtered;
		try {
			source = new CanvasRenderer(this.context, options, stack.element, this.surfaceBudget);
			await source.renderStackContent(stack);
			source.effectsRenderer.applyEffects([]);
			if (filter) filtered = await renderFilterSurface(source.canvas, filter, container.styles.opacity, options.scale, signal, {
				references: container.filterReferences,
				origin: {
					x: container.bounds.left - surfaceWindow.left,
					y: container.bounds.top - surfaceWindow.top
				}
			});
			const composited = filtered ?? source.canvas;
			if (hasMask) await this.applyMask(composited, stack.element.container.styles, surfaceWindow, container.bounds, ownTransforms);
			if (signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
			const own = stack.element.effects;
			const effects = stack.element.getEffects(4, this.surfaceRoot).filter((effect) => !own.includes(effect) || !isFilterEffect(effect) && !isOpacityEffect(effect) && !isBlendEffect(effect) && !isClipEffect(effect) && !isTransformEffect(effect));
			this.effectsRenderer.applyEffects(effects);
			if (hasBlend) {
				this.ctx.save();
				this.ctx.globalCompositeOperation = stack.element.container.styles.mixBlendMode;
				this.ctx.drawImage(composited, options.x, options.y, composited.width / options.scale, composited.height / options.scale);
				this.ctx.restore();
			} else this.ctx.drawImage(composited, options.x, options.y, composited.width / options.scale, composited.height / options.scale);
			if (reflect) await this.drawReflection(composited, stack.element.container.bounds, bounds, reflect);
			return true;
		} catch (error) {
			if (!(error instanceof FilterSurfaceError)) throw error;
			this.context.logger.info(`${error.message}; using the existing renderer`);
			return false;
		} finally {
			if (source) releaseSurface(source.canvas);
			if (filtered) releaseSurface(filtered);
			this.surfaceBudget.pixels -= reserved;
		}
	}
	/**
	* Composite an alpha mask onto a finished element surface: all mask
	* layers are painted additively into a mask surface, then kept pixels are
	* selected with destination-in.
	*
	* Coordinate spaces: the source surface paints in LAYOUT space (the
	* ancestor TransformEffects stay active on the main canvas and transform
	* the draw-back), so the mask must be painted in layout space too —
	* anchored to the element's border box (containerBounds) — riding ONLY
	* the element's own transform effects, which apply inside the surface
	* rather than at draw-back.
	*/
	async applyMask(surface, styles, surfaceWindow, containerBounds, ownTransforms) {
		const ctx = surface.getContext("2d");
		if (!ctx) return;
		const maskCanvas = this.context.resourceDocument.createElement("canvas");
		maskCanvas.width = surface.width;
		maskCanvas.height = surface.height;
		const maskCtx = maskCanvas.getContext("2d");
		if (!maskCtx) {
			releaseSurface(maskCanvas);
			return;
		}
		maskCtx.scale(this.options.scale, this.options.scale);
		maskCtx.translate(-surfaceWindow.left, -surfaceWindow.top);
		for (let i = ownTransforms.length - 1; i >= 0; i--) {
			const effect = at(ownTransforms, i);
			maskCtx.translate(effect.offsetX, effect.offsetY);
			maskCtx.transform(...effect.matrix);
			maskCtx.translate(-effect.offsetX, -effect.offsetY);
		}
		const layoutArea = {
			left: containerBounds.left,
			top: containerBounds.top,
			width: containerBounds.width,
			height: containerBounds.height
		};
		try {
			await paintMaskLayers(maskCtx, styles.maskImage, styles, layoutArea, async (url) => await this.context.cache.match(url), this.options.scale);
		} catch (error) {
			this.context.logger.error(`Error rendering mask-image: ${error instanceof Error ? error.message : error}`);
			releaseSurface(maskCanvas);
			return;
		}
		ctx.save();
		try {
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.globalCompositeOperation = "destination-in";
			ctx.drawImage(maskCanvas, 0, 0);
		} finally {
			ctx.restore();
			releaseSurface(maskCanvas);
		}
	}
	/**
	* Mirror the element surface in the given direction and offset, optionally
	* masked (the -webkit-box-reflect mask applies in element space, so it is
	* composited in the mirrored space where the reflection was drawn).
	*/
	async drawReflection(composited, elementBounds, surfaceBoundsObj, reflect) {
		const scale = this.options.scale;
		const w = Math.ceil(elementBounds.width * scale);
		const h = Math.ceil(elementBounds.height * scale);
		if (w <= 0 || h <= 0) return;
		const reserved = reserveSurface(this.surfaceBudget, w, h);
		if (!reserved) return;
		let refCanvas;
		let maskCanvas;
		try {
			refCanvas = this.context.resourceDocument.createElement("canvas");
			refCanvas.width = w;
			refCanvas.height = h;
			const ctx = refCanvas.getContext("2d");
			if (!ctx) return;
			const offX = Math.round((elementBounds.left - surfaceBoundsObj.left) * scale);
			const offY = Math.round((elementBounds.top - surfaceBoundsObj.top) * scale);
			const horizontal = reflect.direction === "left" || reflect.direction === "right";
			ctx.save();
			try {
				if (horizontal) {
					ctx.translate(w, 0);
					ctx.scale(-1, 1);
				} else {
					ctx.translate(0, h);
					ctx.scale(1, -1);
				}
				ctx.drawImage(composited, -offX, -offY);
			} finally {
				ctx.restore();
			}
			if (reflect.mask) {
				maskCanvas = this.context.resourceDocument.createElement("canvas");
				maskCanvas.width = w;
				maskCanvas.height = h;
				const mctx = maskCanvas.getContext("2d");
				if (mctx) {
					mctx.scale(scale, scale);
					await paintMaskLayers(mctx, [reflect.mask], {
						maskPosition: [],
						maskRepeat: [],
						maskSize: []
					}, {
						left: 0,
						top: 0,
						width: elementBounds.width,
						height: elementBounds.height
					}, async (url) => await this.context.cache.match(url), this.options.scale);
					ctx.save();
					try {
						if (horizontal) {
							ctx.translate(w, 0);
							ctx.scale(-1, 1);
						} else {
							ctx.translate(0, h);
							ctx.scale(1, -1);
						}
						ctx.globalCompositeOperation = "destination-in";
						ctx.drawImage(maskCanvas, 0, 0, w, h);
					} finally {
						ctx.restore();
					}
				}
			}
			const offset = reflect.offset;
			let x = elementBounds.left;
			let y = elementBounds.top;
			if (reflect.direction === "below") y = elementBounds.top + elementBounds.height + offset;
			else if (reflect.direction === "above") y = elementBounds.top - elementBounds.height - offset;
			else if (reflect.direction === "right") x = elementBounds.left + elementBounds.width + offset;
			else x = elementBounds.left - elementBounds.width - offset;
			this.ctx.save();
			try {
				this.ctx.filter = "none";
				this.ctx.drawImage(refCanvas, x, y, elementBounds.width, elementBounds.height);
			} finally {
				this.ctx.restore();
			}
		} finally {
			if (refCanvas) releaseSurface(refCanvas);
			if (maskCanvas) releaseSurface(maskCanvas);
			this.surfaceBudget.pixels -= reserved;
		}
	}
	async renderNode(paint) {
		if (paint.container.debugRender) debugger;
		if (paint.container.styles.isVisible()) {
			await this.renderNodeBackgroundAndBorders(paint);
			await this.renderNodeContent(paint);
		}
	}
	renderReplacedElement(container, curves, image) {
		const sourceWidth = image.naturalWidth || container.intrinsicWidth;
		const sourceHeight = image.naturalHeight || container.intrinsicHeight;
		const intrinsicWidth = container.intrinsicWidth || sourceWidth;
		const intrinsicHeight = container.intrinsicHeight || sourceHeight;
		const { sx, sy, sw, sh, dx, dy, dw, dh } = calculateObjectFitRendering(intrinsicWidth, intrinsicHeight, contentBox(container), container.styles.objectFit, container.styles.objectPosition);
		if (dw <= 0 || dh <= 0) return;
		const scaleX = sourceWidth / intrinsicWidth;
		const scaleY = sourceHeight / intrinsicHeight;
		this.path(calculatePaddingBoxPath(curves));
		this.ctx.save();
		try {
			this.ctx.clip();
			this.ctx.drawImage(image, sx * scaleX, sy * scaleY, sw * scaleX, sh * scaleY, dx, dy, dw, dh);
		} finally {
			this.ctx.restore();
		}
	}
	async renderNodeContent(paint) {
		this.effectsRenderer.applyEffects(paint.getEffects(4, this.surfaceRoot));
		const container = paint.container;
		const curves = paint.curves;
		const styles = container.styles;
		if (container.textNodes.length) {
			const textBounds = contentBox(container);
			for (const child of container.textNodes) this.textRenderer.renderTextNode(child, styles, textBounds);
		}
		await renderReplacedElements(this.ctx, this.context, this.options, (ctx, opts) => new CanvasRenderer(ctx, opts, void 0, this.surfaceBudget), container, curves, styles, (c, cv, img) => this.renderReplacedElement(c, cv, img));
		renderFormElements(this.ctx, this.textRenderer, this.path.bind(this), container, styles);
		if (contains(styles.display, 2048)) await renderListMarker(this.ctx, this.context, this.textRenderer, paint, container, styles);
	}
	async renderStackContent(stack) {
		if (stack.element.container.debugRender) debugger;
		const signal = this.options.signal;
		const visible = stack.element.container.styles.isVisible();
		if (visible) await this.renderNodeBackgroundAndBorders(stack.element);
		for (const child of stack.negativeZIndex) {
			if (signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
			await this.renderStack(child);
		}
		if (signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
		if (visible) await this.renderNodeContent(stack.element);
		for (const child of stack.nonInlineLevel) await this.renderNode(child);
		for (const child of stack.nonPositionedFloats) {
			if (signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
			await this.renderStack(child);
		}
		for (const child of stack.nonPositionedInlineLevel) {
			if (signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
			await this.renderStack(child);
		}
		for (const child of stack.inlineLevel) await this.renderNode(child);
		for (const child of stack.zeroOrAutoZIndexOrTransformedOrOpacity) {
			if (signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
			await this.renderStack(child);
		}
		for (const child of stack.positiveZIndex) {
			if (signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
			await this.renderStack(child);
		}
	}
	path(paths) {
		createCanvasPath(this.ctx, paths);
	}
	formatPath(paths) {
		formatCanvasPath(this.ctx, paths);
	}
	async renderSurfaceBoxShadow(paint, shadow) {
		const spread = shadow.spread.number;
		const blur = shadow.blur.number / 2;
		const margin = Math.ceil(3 * blur) + 1;
		const box = paint.container.bounds.add(-spread, -spread, 2 * spread, 2 * spread);
		if (box.width <= 0 || box.height <= 0) return;
		const scale = this.options.scale;
		const bounds = cropSurface(box.add(-margin, -margin, 2 * margin, 2 * margin), new Bounds(this.options.x - shadow.offsetX.number, this.options.y - shadow.offsetY.number, this.options.width, this.options.height), margin, scale);
		if (!bounds.width || !bounds.height) return;
		const width = Math.ceil(bounds.width * scale), height = Math.ceil(bounds.height * scale);
		const reserved = reserveSurface(this.surfaceBudget, width, height);
		if (!reserved) throw new FilterSurfaceError("Box shadow surface budget exceeded");
		let source;
		let filtered;
		try {
			source = this.context.resourceDocument.createElement("canvas");
			source.width = width;
			source.height = height;
			const ctx = source.getContext("2d");
			if (!ctx) throw new FilterSurfaceError("Box shadow surface canvas is unavailable");
			ctx.scale(scale, scale);
			ctx.translate(-bounds.left, -bounds.top);
			createCanvasPath(ctx, transformPath(calculateBorderBoxPath(paint.curves), -spread, -spread, 2 * spread, 2 * spread));
			ctx.fillStyle = asString(shadow.color);
			ctx.fill();
			filtered = await renderFilterSurface(source, { functions: [{
				kind: "blur",
				value: blur
			}] }, 1, scale, this.options.signal);
			this.ctx.save();
			try {
				this.ctx.beginPath();
				this.ctx.rect(this.options.x, this.options.y, this.options.width, this.options.height);
				formatCanvasPath(this.ctx, calculateBorderBoxPath(paint.curves));
				this.ctx.closePath();
				this.ctx.clip("evenodd");
				this.ctx.drawImage(filtered, bounds.left + shadow.offsetX.number, bounds.top + shadow.offsetY.number, filtered.width / scale, filtered.height / scale);
			} finally {
				this.ctx.restore();
			}
		} finally {
			if (source) releaseSurface(source);
			if (filtered) releaseSurface(filtered);
			this.surfaceBudget.pixels -= reserved;
		}
	}
	async renderNodeBackgroundAndBorders(paint) {
		this.effectsRenderer.applyEffects(paint.getEffects(2, this.surfaceRoot));
		if (!this.surfaceRoot && paint.container.styles.backdropFilter) await this.renderBackdropFilter(paint);
		const styles = paint.container.styles;
		const hasBackground = !isTransparent(styles.backgroundColor) || styles.backgroundImage.length;
		const borders = [
			{
				style: styles.borderTopStyle,
				color: styles.borderTopColor,
				width: styles.borderTopWidth
			},
			{
				style: styles.borderRightStyle,
				color: styles.borderRightColor,
				width: styles.borderRightWidth
			},
			{
				style: styles.borderBottomStyle,
				color: styles.borderBottomColor,
				width: styles.borderBottomWidth
			},
			{
				style: styles.borderLeftStyle,
				color: styles.borderLeftColor,
				width: styles.borderLeftWidth
			}
		];
		if (hasBackground) if (paint.container.textNodes.length && hasTextBackgroundClip(styles)) await this.textClipRenderer.render(paint);
		else await this.backgroundRenderer.renderBackground(paint.container, paint.curves, this.surfaceBudget);
		for (let i = styles.boxShadow.length - 1; i >= 0; i--) {
			const shadow = at(styles.boxShadow, i);
			if (this.surfaceRoot && !shadow.inset) {
				await this.renderSurfaceBoxShadow(paint, shadow);
				continue;
			}
			await paintBoxShadow(this.ctx, paint, shadow, this.options, this.surfaceBudget);
		}
		if (styles.borderImageSource) {
			const source = styles.borderImageSource;
			const bounds = paint.container.bounds;
			const borderWidths = [
				Math.max(0, styles.borderTopWidth),
				Math.max(0, styles.borderRightWidth),
				Math.max(0, styles.borderBottomWidth),
				Math.max(0, styles.borderLeftWidth)
			];
			const outset = resolveBorderImageOutset(styles.borderImageOutset, borderWidths);
			const area = bounds.add(-outset.left, -outset.top, outset.left + outset.right, outset.top + outset.bottom);
			let image;
			if (source.type === 0) {
				const url = source.url;
				try {
					image = await this.context.cache.match(url);
				} catch (e) {
					this.context.logger.error(`Error loading border-image ${url}`);
				}
			} else if (isGradient(source)) {
				const width = Math.ceil(area.width);
				const height = Math.ceil(area.height);
				image = rasterizeTile(this.canvas.ownerDocument, width, height, (ctx) => paintGradient(ctx, source, {
					left: 0,
					top: 0,
					width,
					height
				}));
			}
			if (image) {
				try {
					this.borderImageRenderer.renderBorderImage(area, image, styles.borderImageSlice, styles.borderImageRepeat, ...borderWidths, styles.borderImageWidth);
				} finally {
					if (!("naturalWidth" in image)) releaseSurface(image);
				}
				this.renderOutline(paint);
				return;
			}
		}
		if (paint.container instanceof IFrameElementContainer && !isTransparent(styles.borderTopColor) && borders.every(({ style, color, width }) => style === 1 && color === styles.borderTopColor && width > 0)) {
			this.path(calculateBorderBoxPath(paint.curves));
			this.formatPath(calculatePaddingBoxPath(paint.curves));
			this.ctx.closePath();
			this.ctx.fillStyle = asString(styles.borderTopColor);
			this.ctx.fill("evenodd");
			this.renderOutline(paint);
			return;
		}
		let side = 0;
		for (const border of borders) {
			if (border.style !== 0 && !isTransparent(border.color) && border.width > 0) {
				const renderBorderSide = async () => {
					if (border.style === 2) await this.borderRenderer.renderDashedDottedBorder(border.color, border.width, side, paint.curves, 2);
					else if (border.style === 3) await this.borderRenderer.renderDashedDottedBorder(border.color, border.width, side, paint.curves, 3);
					else if (border.style === 4) await this.borderRenderer.renderDoubleBorder(border.color, border.width, side, paint.curves);
					else if (border.style !== 1) await this.borderRenderer.render3DBorder(border.color, border.width, side, paint.curves, border.style);
					else await this.borderRenderer.renderSolidBorder(border.color, side, paint.curves);
				};
				const legend = paint.container.legendBounds;
				if (side === 0 && legend) {
					const bounds = paint.container.bounds;
					const legendLeft = legend.left - bounds.left;
					const legendRight = legend.left + legend.width - bounds.left;
					if (legendLeft > 0) {
						this.ctx.save();
						try {
							this.ctx.beginPath();
							this.ctx.rect(bounds.left, bounds.top, legendLeft, bounds.height);
							this.ctx.clip();
							await renderBorderSide();
						} finally {
							this.ctx.restore();
						}
					}
					const rightStart = bounds.left + legendRight;
					const rightWidth = bounds.width - legendRight;
					if (rightWidth > 0) {
						this.ctx.save();
						try {
							this.ctx.beginPath();
							this.ctx.rect(rightStart, bounds.top, rightWidth, bounds.height);
							this.ctx.clip();
							await renderBorderSide();
						} finally {
							this.ctx.restore();
						}
					}
				} else await renderBorderSide();
			}
			side++;
		}
		this.renderOutline(paint);
	}
	/**
	* Draw the element outline: a single closed stroke around the border box,
	* offset outwards. Outlines paint atop content and do not affect layout.
	*/
	renderOutline(paint) {
		const styles = paint.container.styles;
		if (styles.outlineStyle === 0 || styles.outlineStyle === 1) return;
		const width = Math.max(0, styles.outlineWidth);
		if (width <= 0) return;
		const color = styles.outlineColor ?? styles.color;
		if (isTransparent(color)) return;
		const spread = Math.max(0, styles.outlineOffset) + width / 2;
		const outlinePath = transformPath(calculateBorderBoxPath(paint.curves), -spread, -spread, 2 * spread, 2 * spread);
		this.ctx.save();
		try {
			this.ctx.strokeStyle = asString(color);
			this.ctx.lineWidth = width;
			if (styles.outlineStyle === 3) this.ctx.setLineDash([width * 3, width * 3]);
			else if (styles.outlineStyle === 4) this.ctx.setLineDash([width, width * 2]);
			this.path(outlinePath);
			this.ctx.stroke();
		} finally {
			this.ctx.restore();
		}
	}
	/**
	* Filter the already-painted content beneath the element's border box and
	* paint the result back, approximating CSS backdrop-filter for the chain
	* subset the filter surface backends support.
	*/
	async renderBackdropFilter(paint) {
		const filter = parseFilterChain(paint.container.styles.backdropFilter);
		if (!filter || filter.functions.length === 0) return;
		const bounds = paint.container.bounds;
		if (bounds.width <= 0 || bounds.height <= 0) return;
		const scale = this.options.scale;
		const width = Math.ceil(bounds.width * scale);
		const height = Math.ceil(bounds.height * scale);
		if (width <= 0 || height <= 0) return;
		const reserved = reserveSurface(this.surfaceBudget, width, height);
		if (!reserved) return;
		let source;
		let filtered;
		try {
			source = this.context.resourceDocument.createElement("canvas");
			source.width = width;
			source.height = height;
			const srcCtx = source.getContext("2d");
			if (!srcCtx) return;
			const sx = Math.round((bounds.left - this.options.x) * scale);
			const sy = Math.round((bounds.top - this.options.y) * scale);
			srcCtx.drawImage(this.canvas, sx, sy, width, height, 0, 0, width, height);
			try {
				filtered = await renderFilterSurface(source, filter, 1, scale, this.options.signal);
			} catch (error) {
				if (error instanceof FilterSurfaceError) {
					this.context.logger.info(`${error.message}; rendering without the backdrop effect`);
					return;
				}
				throw error;
			}
			if (this.options.signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
			this.ctx.save();
			try {
				this.ctx.filter = "none";
				this.ctx.drawImage(filtered, bounds.left, bounds.top, bounds.width, bounds.height);
			} finally {
				this.ctx.restore();
			}
		} finally {
			if (source) releaseSurface(source);
			if (filtered) releaseSurface(filtered);
			this.surfaceBudget.pixels -= reserved;
		}
	}
	async render(element) {
		const external = this.options.canvas && !this.surfaceRoot;
		if (external) this.ctx.save();
		try {
			if (external) this.initializeContext();
			if (this.options.backgroundColor) {
				this.ctx.fillStyle = asString(this.options.backgroundColor);
				this.ctx.fillRect(this.options.x, this.options.y, this.options.width, this.options.height);
			}
			const stack = parseStackingContexts(element);
			await this.renderStack(stack);
			return this.canvas;
		} catch (error) {
			if (!this.options.canvas) releaseSurface(this.canvas);
			throw error;
		} finally {
			this.effectsRenderer.applyEffects([]);
			if (external) this.ctx.restore();
		}
	}
};
/**
* Check if any background layer uses background-clip: text
*/
var hasTextBackgroundClip = (styles) => {
	return styles.backgroundClip.some((clip) => clip === 3);
};
var ForeignObjectRenderer = class {
	canvas;
	ctx;
	options;
	context;
	constructor(context, options) {
		this.context = context;
		this.options = options;
		this.canvas = options.canvas ? options.canvas : context.resourceDocument.createElement("canvas");
		const ctx = this.canvas.getContext("2d");
		if (!ctx) throw new Error("Failed to get 2D rendering context from canvas");
		this.ctx = ctx;
		if (!options.canvas) {
			this.canvas.width = Math.floor(options.width * options.scale);
			this.canvas.height = Math.floor(options.height * options.scale);
			this.canvas.style.width = `${options.width}px`;
			this.canvas.style.height = `${options.height}px`;
		}
		this.context.logger.debug(`EXPERIMENTAL ForeignObject renderer initialized (${options.width}x${options.height} at ${options.x},${options.y}) with scale ${options.scale}`);
	}
	async render(element) {
		const { x, y, width, height, scale, signal, backgroundColor } = this.options;
		try {
			throwIfAborted(signal);
			const parent = element.parentNode;
			const next = element.nextSibling;
			const inline = element.getAttribute("style");
			let image;
			try {
				element.style.setProperty("margin", "0px", "important");
				element.style.setProperty("inset", "auto", "important");
				const svg = createForeignObjectSVG(width, height, -x, -y, element);
				const foreignObject = svg.firstElementChild;
				foreignObject.setAttribute("width", String(Math.max(width, width + x)));
				foreignObject.setAttribute("height", String(Math.max(height, height + y)));
				image = loadSerializedSVG(svg);
			} finally {
				if (inline === null) element.removeAttribute("style");
				else element.setAttribute("style", inline);
				if (parent && element.parentNode !== parent) parent.insertBefore(element, next);
			}
			const img = await waitWithAbort(image, signal);
			throwIfAborted(signal);
			this.ctx.save();
			try {
				this.ctx.scale(scale, scale);
				if (backgroundColor) {
					this.ctx.fillStyle = asString(backgroundColor);
					this.ctx.fillRect(0, 0, width, height);
				}
				this.ctx.drawImage(img, 0, 0, width, height);
			} finally {
				this.ctx.restore();
			}
			return this.canvas;
		} catch (error) {
			if (!this.options.canvas) releaseSurface(this.canvas);
			throw error;
		}
	}
};
var Logger = class {
	id;
	enabled;
	start;
	constructor({ id, enabled }) {
		this.id = id;
		this.enabled = enabled;
		this.start = Date.now();
	}
	debug(...args) {
		if (this.enabled) if (typeof window !== "undefined" && window.console && typeof console.debug === "function") console.debug(this.id, `${this.getTime()}ms`, ...args);
		else this.info(...args);
	}
	getTime() {
		return Date.now() - this.start;
	}
	info(...args) {
		if (this.enabled) {
			if (typeof window !== "undefined" && window.console && typeof console.info === "function") console.info(this.id, `${this.getTime()}ms`, ...args);
		}
	}
	warn(...args) {
		if (this.enabled) if (typeof window !== "undefined" && window.console && typeof console.warn === "function") console.warn(this.id, `${this.getTime()}ms`, ...args);
		else this.info(...args);
	}
	error(...args) {
		if (this.enabled) if (typeof window !== "undefined" && window.console && typeof console.error === "function") console.error(this.id, `${this.getTime()}ms`, ...args);
		else this.info(...args);
	}
};
var Cache = class Cache {
	context;
	_options;
	store;
	get _cache() {
		return this.store.entries;
	}
	maxSize;
	observed = /* @__PURE__ */ new WeakSet();
	static registered = Promise.resolve();
	/** When true, addImage() collects URLs without starting loads. */
	_deferMode = false;
	/** Unique URLs awaiting preload. */
	_collectedUrls = /* @__PURE__ */ new Set();
	forContext(context) {
		return new Cache(context, this._options, this.store);
	}
	retainForRender() {
		this.store.renders++;
		let released = false;
		return () => {
			if (released) return;
			released = true;
			this._deferMode = false;
			this._collectedUrls.clear();
			this.store.renders--;
			this.trim();
		};
	}
	constructor(context, _options, store = {
		entries: /* @__PURE__ */ new Map(),
		renders: 0
	}) {
		this.context = context;
		this._options = _options;
		this.store = store;
		this.maxSize = _options.maxCacheSize ?? 100;
		if (!Number.isInteger(this.maxSize) || this.maxSize < 1) throw new Error("Cache maxSize must be at least 1");
		if (this.maxSize > 1e4) this.context.logger.warn(`Cache maxSize ${this.maxSize} is very large and may cause memory issues. Consider using a smaller value (recommended: 100-1000).`);
	}
	/**
	* Enter defer mode: subsequent addImage() calls only collect URLs.
	* Call preloadAll() to exit defer mode and load the queue.
	*/
	startDefer() {
		this._deferMode = true;
	}
	/**
	* Exit defer mode and load all collected URLs in parallel, respecting
	* an optional concurrency cap to avoid overwhelming the browser's network
	* stack (default: 10 concurrent loads).
	* After this call returns, all images are either loaded (cache hit) or
	* failed (logged and reported via onError). Subsequent cache.match()
	* calls return immediately.
	*
	* @param concurrency - Max concurrent image loads (1–100, default 10).
	* @param onProgress - Called before the first load, once per group of
	*   `concurrency` settled loads, and after any remaining images.
	* @param signal - Stops scheduling and waiting for further images.
	*/
	async preloadAll(concurrency = 10, onProgress, signal) {
		this._deferMode = false;
		const urls = Array.from(this._collectedUrls);
		this._collectedUrls.clear();
		throwIfAborted(signal);
		if (urls.length === 0) return;
		const limit = Math.max(1, Math.min(Math.floor(concurrency) || 1, 100));
		this.context.logger.debug(`Preloading ${urls.length} image(s) with concurrency ${limit}`);
		let next = 0;
		let settled = 0;
		let active = true;
		const pending = signal ? /* @__PURE__ */ new Map() : void 0;
		const worker = async () => {
			while (active && !signal?.aborted && next < urls.length) {
				const src = at(urls, next++);
				const entry = this.getOrLoad(src, signal);
				if (pending && entry.pending) {
					entry.pending.consumers++;
					pending.set(entry, src);
				}
				try {
					await entry.value;
				} catch {} finally {
					pending?.delete(entry);
				}
				if (!active || signal?.aborted) return;
				settled++;
				if (settled % limit === 0 || settled === urls.length) onProgress?.(settled, urls.length);
			}
		};
		this.store.renders++;
		try {
			onProgress?.(0, urls.length);
			throwIfAborted(signal);
			const workers = Array.from({ length: Math.min(limit, urls.length) }, worker);
			await waitWithAbort(Promise.all(workers), signal);
		} finally {
			active = false;
			pending?.forEach((src, entry) => {
				if (entry.pending && --entry.pending.consumers === 0) {
					if (this._cache.get(src) === entry) this._cache.delete(src);
					entry.pending.controller.abort();
				}
			});
			this.store.renders--;
			this.trim();
		}
	}
	addImage(src) {
		if (this.has(src) || isRenderable(src)) if (this._deferMode) this._collectedUrls.add(src);
		else this.getOrLoad(src);
		return Cache.registered;
	}
	getOrLoad(src, signal) {
		let entry = this._cache.get(src);
		if (!entry || entry.failed && !this.observed.has(entry)) {
			const controller = signal ? new AbortController() : void 0;
			entry = this.set(src, this.loadWithTimeout(src, controller));
			if (controller) entry.pending = {
				controller,
				consumers: 0
			};
		} else {
			if (!signal) entry.pending = void 0;
			this.touch(src, entry);
		}
		if (!this.observed.has(entry)) {
			this.observed.add(entry);
			entry.value.then(() => {
				entry.pending = void 0;
			}, (error) => {
				entry.pending = void 0;
				entry.failed = true;
				if (signal?.aborted) return;
				const reason = error instanceof Error ? error.message : String(error);
				const message = `Failed to load image ${src.substring(0, 256)}: ${reason}`;
				this.context.logger.error(message);
				this.context.onError?.(new Error(message));
			});
		}
		return entry;
	}
	loadWithTimeout(src, request) {
		const timeoutMs = this._options.imageTimeout ?? 15e3;
		const controller = request ?? (timeoutMs > 0 ? new AbortController() : void 0);
		const load = this.loadImage(src, controller?.signal);
		const result = request ? waitWithAbort(load, request.signal) : load;
		if (timeoutMs <= 0) return result;
		let timer;
		const timeout = new Promise((_, reject) => {
			timer = setTimeout(() => {
				reject(/* @__PURE__ */ new Error(`Timed out (${timeoutMs}ms) loading image`));
				controller?.abort();
			}, timeoutMs);
		});
		return Promise.race([result, timeout]).finally(() => clearTimeout(timer));
	}
	match(src) {
		const entry = this._cache.get(src);
		if (entry) {
			entry.pending = void 0;
			this.touch(src, entry);
			return entry.value;
		}
	}
	/**
	* Set a value in cache with LRU eviction (O(1) via Map insertion order).
	* Map preserves insertion order; delete+set on access moves items to the end.
	* The first key in Map.keys() is always the least recently used.
	*/
	set(key, value) {
		const entry = { value };
		this.touch(key, entry);
		this.trim();
		return entry;
	}
	touch(key, entry) {
		this._cache.delete(key);
		this._cache.set(key, entry);
	}
	trim() {
		if (this.store.renders) return;
		while (this._cache.size > this.maxSize) {
			const oldest = this._cache.keys().next();
			if (oldest.done) break;
			this._cache.delete(oldest.value);
		}
	}
	/**
	* Get cache size
	*/
	size() {
		return this._cache.size;
	}
	/**
	* Get max cache size
	*/
	getMaxSize() {
		return this.maxSize;
	}
	/**
	* Clear all cache entries
	*/
	clear() {
		this._cache.clear();
	}
	async loadImage(key, signal) {
		const inline = isInlineImage(key);
		const blob = isBlobImage(key);
		const isSameOrigin = typeof this._options.customIsSameOrigin === "function" ? await this._options.customIsSameOrigin(key, (src) => this.context.originChecker.isSameOrigin(src)) : !inline && this.context.originChecker.isSameOrigin(key);
		throwIfAborted(signal);
		const remote = !isSameOrigin && !inline && !blob;
		const hasProxy = typeof this._options.proxy === "string" && this._options.proxy.length > 0;
		const canAttemptCors = !this._options.allowTaint && !hasProxy;
		const useCORS = remote && (this._options.useCORS || canAttemptCors) && FEATURES.SUPPORT_CORS_IMAGES;
		const useProxy = remote && hasProxy && !useCORS;
		if (remote && !this._options.allowTaint && !useProxy && !useCORS) return;
		const src = useProxy ? await this.proxy(key, signal) : key;
		throwIfAborted(signal);
		this.context.logger.debug(`Added image ${key.substring(0, 256)}`);
		const img = new (this.context.config.window.Image ?? Image)();
		let fallback;
		let cancel;
		try {
			return await new Promise((resolve, reject) => {
				cancel = () => {
					img.removeAttribute?.("src");
					reject(new DOMException("The image load was aborted.", "AbortError"));
				};
				signal?.addEventListener("abort", cancel, { once: true });
				let decoding = false;
				const ready = () => {
					if (decoding) return;
					if (typeof img.decode !== "function") {
						resolve(img);
						return;
					}
					decoding = true;
					Promise.resolve().then(() => img.decode()).then(() => resolve(img), () => reject(/* @__PURE__ */ new Error(`Failed to decode image ${src.substring(0, 256)}`)));
				};
				img.onload = ready;
				img.onerror = reject;
				if (isInlineBase64Image(src) || useCORS) img.crossOrigin = "anonymous";
				img.src = src;
				if (img.complete) if (typeof img.decode === "function") ready();
				else fallback = setTimeout(ready, 500);
			});
		} finally {
			img.onload = img.onerror = null;
			if (fallback !== void 0) clearTimeout(fallback);
			if (cancel) signal?.removeEventListener("abort", cancel);
		}
	}
	has(key) {
		return this._cache.has(key);
	}
	keys() {
		return Promise.resolve(Array.from(this._cache.keys()));
	}
	proxy(src, signal) {
		const proxy = this._options.proxy?.replace(/#.*$/, "");
		if (!proxy) throw new Error("No proxy defined");
		const key = src.substring(0, 256);
		return new Promise((resolve, reject) => {
			const xhr = new XMLHttpRequest();
			const abort = () => xhr.abort();
			xhr.onloadend = () => signal?.removeEventListener("abort", abort);
			xhr.onabort = () => reject(new DOMException("The proxy request was aborted.", "AbortError"));
			xhr.onload = () => {
				if (xhr.status === 200) resolve(xhr.response);
				else reject(`Failed to proxy resource ${key} with status code ${xhr.status}`);
			};
			xhr.onerror = reject;
			const queryString = proxy.includes("?") ? "&" : "?";
			xhr.open("GET", `${proxy}${queryString}url=${encodeURIComponent(src)}&responseType=blob`);
			xhr.responseType = "blob";
			if (this._options.imageTimeout) {
				const timeout = this._options.imageTimeout;
				xhr.timeout = timeout;
				xhr.ontimeout = () => reject(`Timed out (${timeout}ms) proxying ${key}`);
			}
			xhr.send();
			signal?.addEventListener("abort", abort, { once: true });
		}).then((blob) => new Promise((resolve, reject) => {
			throwIfAborted(signal);
			const reader = new FileReader();
			const abort = () => reader.abort();
			reader.onloadend = () => signal?.removeEventListener("abort", abort);
			reader.onabort = () => reject(new DOMException("The proxy response was aborted.", "AbortError"));
			reader.onload = () => resolve(reader.result);
			reader.onerror = () => reject(reader.error);
			reader.readAsDataURL(blob);
			signal?.addEventListener("abort", abort, { once: true });
		}));
	}
};
var INLINE_SVG = /^data:image\/svg\+xml/i;
var INLINE_BASE64 = /^data:image\/[^,]*;base64,/i;
var INLINE_IMG = /^data:image\//i;
var isRenderable = (src) => isBlobImage(src) || !isSVG(src) || FEATURES.SUPPORT_SVG_DRAWING;
var isInlineImage = (src) => INLINE_IMG.test(src);
var isInlineBase64Image = (src) => INLINE_BASE64.test(src);
var isBlobImage = (src) => /^blob:/i.test(src);
var isSVG = (src) => INLINE_SVG.test(src) || !isInlineImage(src) && /^[^?#]*\.svg(?:[?#]|$)/i.test(src);
/**
* Origin Checker
*
* Provides origin checking functionality without global static state.
* Each instance maintains its own base URI and origin reference.
*
* Replaces the static methods in CacheStorage with instance-based approach.
*/
var OriginChecker = class {
	baseUri;
	origin;
	constructor(window) {
		if (!window || !window.document) throw new Error("Valid window object required for OriginChecker");
		if (!window.location || !window.location.href) throw new Error("Window object must have valid location");
		this.baseUri = window.location.href;
		this.origin = this.getOrigin(window.location.href);
	}
	/**
	* Get the origin (protocol + hostname + port) of a URL
	*
	* @param url - URL to parse; relative URLs resolve against the context
	*              window's location, as the anchor element used to
	* @returns Origin string (e.g. "https://example.com:8080"), or an empty
	*          string for unparseable URLs — which never matches and is
	*          therefore treated as cross-origin
	*/
	getOrigin(url) {
		try {
			return new URL(url, this.baseUri).origin;
		} catch (e) {
			return "";
		}
	}
	/**
	* Check if a URL is from the same origin as the context
	*
	* @param src - URL to check
	* @returns true if same origin, false otherwise
	*/
	isSameOrigin(src) {
		return this.getOrigin(src) === this.origin;
	}
	/**
	* Get the current context origin
	*
	* @returns The origin of the context window
	*/
	getContextOrigin() {
		return this.origin;
	}
};
var Context = class Context {
	static instanceCount = 1;
	instanceName = `#${Context.instanceCount++}`;
	logger;
	cache;
	originChecker;
	config;
	onError;
	_windowBounds;
	constructor(options, windowBounds, config) {
		this.config = config;
		this.logger = new Logger({
			id: this.instanceName,
			enabled: options.logging
		});
		this.originChecker = new OriginChecker(config.window);
		const shared = options.cache ?? config.cache;
		this.cache = shared?.forContext?.(this) ?? shared ?? new Cache(this, options);
		const { onError } = options;
		if (onError) {
			const logFailure = (error) => this.logger.error(`onError callback failed: ${String(error)}`);
			this.onError = (error) => {
				try {
					Promise.resolve(onError(error)).catch(logFailure);
				} catch (cause) {
					logFailure(cause);
				}
			};
		}
		this._windowBounds = windowBounds;
	}
	/** Viewport bounds in page coordinates; added to client rects during bounds parsing. */
	get windowBounds() {
		return this._windowBounds;
	}
	/**
	* Document used to allocate offscreen resources (offscreen canvases,
	* images, measurement elements). Prefers the configured window's document
	* so resources live in the captured realm; falls back to the global
	* document, which keeps mock environments without a window document
	* working.
	*/
	get resourceDocument() {
		const windowDocument = this.config.window.document;
		if (windowDocument) return windowDocument;
		return typeof document !== "undefined" ? document : void 0;
	}
	/**
	* Compensate window bounds for a page scroll that the browser performed
	* underneath us. Used by the document cloner: WebKit's scroll anchoring can
	* scroll the cloned iframe after `onclone`, and the offset must be applied
	* to subsequent bounds parsing (the only sanctioned mutation of this value).
	*/
	adjustWindowBounds(left, top) {
		this._windowBounds = this._windowBounds.add(left, top, 0, 0);
	}
};
/**
* Coerce known numeric options from string (or other) values to actual numbers.
* Mutates the opts object in place — this is intentionally a normalisation
* (not pure) step that runs once at the beginning of renderElement.
*/
var coerceNumberOptions = (opts) => {
	[
		"scale",
		"width",
		"height",
		"imageTimeout",
		"maxCacheSize",
		"x",
		"y",
		"windowWidth",
		"windowHeight",
		"scrollX",
		"scrollY"
	].forEach((key) => {
		const v = opts[key];
		if (v !== void 0 && v !== null && typeof v !== "number") {
			const n = Number(v);
			if (!Number.isNaN(n)) opts[key] = n;
		}
	});
};
/** Assemble resource loading options from user-provided Options. */
var assembleResourceOptions = (opts) => ({
	allowTaint: opts.allowTaint ?? false,
	imageTimeout: opts.imageTimeout ?? 15e3,
	proxy: opts.proxy,
	useCORS: opts.useCORS ?? false,
	customIsSameOrigin: opts.customIsSameOrigin,
	maxCacheSize: opts.maxCacheSize
});
/** Assemble context (logging + cache) options, extending resource options. */
var assembleContextOptions = (opts, config, resourceOptions) => ({
	logging: opts.logging ?? true,
	cache: opts.cache ?? config.cache,
	onError: opts.onError,
	...resourceOptions
});
var DEFAULT_WINDOW_WIDTH = 800;
var DEFAULT_WINDOW_HEIGHT = 600;
var DEFAULT_SCROLL = 0;
var assembleWindowOptions = (opts, defaultView) => {
	const win = defaultView;
	return {
		windowWidth: opts.windowWidth ?? win.innerWidth ?? DEFAULT_WINDOW_WIDTH,
		windowHeight: opts.windowHeight ?? win.innerHeight ?? DEFAULT_WINDOW_HEIGHT,
		scrollX: opts.scrollX ?? win.pageXOffset ?? DEFAULT_SCROLL,
		scrollY: opts.scrollY ?? win.pageYOffset ?? DEFAULT_SCROLL
	};
};
/** Assemble DOM cloning options. */
var assembleCloneOptions = (opts, config, foreignObjectRendering) => ({
	allowTaint: opts.allowTaint ?? false,
	onclone: opts.onclone,
	ignoreElements: opts.ignoreElements,
	iframeContainer: opts.iframeContainer,
	inlineImages: foreignObjectRendering,
	imageTimeout: opts.imageTimeout,
	copyStyles: foreignObjectRendering,
	cspNonce: opts.cspNonce ?? config.cspNonce,
	signal: opts.signal
});
/** Assemble canvas rendering options. */
var assembleRenderOptions = (opts, backgroundColor, left, top, width, height, devicePixelRatio) => ({
	canvas: opts.canvas,
	backgroundColor,
	signal: opts.signal,
	scale: opts.scale ?? devicePixelRatio ?? 1,
	x: (opts.x ?? 0) + left,
	y: (opts.y ?? 0) + top,
	width: opts.width ?? Math.ceil(width),
	height: opts.height ?? Math.ceil(height),
	imageSmoothing: opts.imageSmoothing,
	imageSmoothingQuality: opts.imageSmoothingQuality,
	textOverflow: opts.textOverflow
});
/**
* Resolve the background colour for the rendered canvas, following CSS
* background propagation rules:
*
* 1. If the target element is `<html>`, inherit the first opaque ancestor
*    (doc → body → fallback).
* 2. Otherwise use the user-supplied backgroundColor, or opaque white.
*
* @param context               - Current rendering context.
* @param element               - The root element being rendered.
* @param backgroundColorOverride - User-supplied override (string | null).
* @returns A resolved colour value suitable for filling the canvas.
*/
var parseBackgroundColor = (context, element, backgroundColorOverride) => {
	const ownerDocument = element.ownerDocument;
	const documentBackgroundColor = ownerDocument.documentElement ? parseColor(context, getComputedStyle(ownerDocument.documentElement).backgroundColor) : 0;
	const bodyBackgroundColor = ownerDocument.body ? parseColor(context, getComputedStyle(ownerDocument.body).backgroundColor) : 0;
	const defaultBackgroundColor = typeof backgroundColorOverride === "string" ? parseColor(context, backgroundColorOverride) : backgroundColorOverride === null ? 0 : 4294967295;
	return element === ownerDocument.documentElement ? isTransparent(documentBackgroundColor) ? isTransparent(bodyBackgroundColor) ? defaultBackgroundColor : bodyBackgroundColor : documentBackgroundColor : defaultBackgroundColor;
};
var emitProgress = (onProgress, context, phase, progress) => {
	if (!onProgress) return;
	const failed = (error) => context.logger.error(`onProgress callback failed: ${String(error)}`);
	try {
		Promise.resolve(onProgress(phase, progress)).catch(failed);
	} catch (error) {
		failed(error);
	}
};
var renderElement = async (element, options, config) => {
	const opts = { ...options };
	coerceNumberOptions(opts);
	if (!opts.skipValidation) {
		const validator = opts.validator || createDefaultValidator();
		const elementValidation = validator.validateElement(element);
		if (!elementValidation.valid) throw new Error(elementValidation.error);
		const optionsValidation = validator.validateOptions(opts);
		if (!optionsValidation.valid) throw new Error(`Invalid options: ${optionsValidation.error}`);
	}
	if (!element || typeof element !== "object") throw new Error("Invalid element provided as first argument");
	const ownerDocument = element.ownerDocument;
	if (!ownerDocument) throw new Error(`Element is not attached to a Document`);
	const defaultView = ownerDocument.defaultView;
	if (!defaultView) throw new Error(`Document is not attached to a Window`);
	const contextOptions = assembleContextOptions(opts, config, assembleResourceOptions(opts));
	const windowOptions = assembleWindowOptions(opts, defaultView);
	const windowBounds = new Bounds(windowOptions.scrollX, windowOptions.scrollY, windowOptions.windowWidth, windowOptions.windowHeight);
	const context = new Context(contextOptions, windowBounds, config);
	const performanceMonitoring = opts.enablePerformanceMonitoring ?? opts.logging ?? false;
	const perfMonitor = new PerformanceMonitor(context.logger, performanceMonitoring);
	perfMonitor.start("total", {
		width: windowOptions.windowWidth,
		height: windowOptions.windowHeight
	});
	const signal = opts.signal;
	throwIfAborted(signal);
	const foreignObjectRendering = opts.foreignObjectRendering ?? false;
	const cloneOptions = assembleCloneOptions(opts, config, foreignObjectRendering);
	context.logger.debug(`Starting document clone with size ${windowBounds.width}x${windowBounds.height} scrolled to ${-windowBounds.left},${-windowBounds.top}`);
	emitProgress(opts.onProgress, context, "clone", 10);
	throwIfAborted(signal);
	perfMonitor.start("clone");
	const documentCloner = new DocumentCloner(context, element, cloneOptions);
	const clonedElement = documentCloner.clonedReferenceElement;
	if (!clonedElement) throw new Error("Unable to find element in cloned iframe");
	let container;
	let canvas;
	let root;
	let releaseCache;
	try {
		container = await documentCloner.toIFrame(ownerDocument, windowBounds);
		perfMonitor.end("clone");
		emitProgress(opts.onProgress, context, "clone", 30);
		throwIfAborted(signal);
		const { width, height, left, top } = isBodyElement(clonedElement) || isHTMLElement(clonedElement) ? parseDocumentSize(clonedElement.ownerDocument) : parseBounds(context, clonedElement);
		const backgroundColor = parseBackgroundColor(context, clonedElement, opts.backgroundColor);
		const renderOptions = assembleRenderOptions(opts, backgroundColor, left, top, width, height, defaultView.devicePixelRatio ?? 1);
		if (!opts.skipValidation) {
			const error = canvasSizeError(renderOptions.width, renderOptions.height, renderOptions.scale);
			if (error) throw new Error(error);
		}
		if (foreignObjectRendering) {
			context.logger.debug(`Document cloned, using foreign object rendering`);
			perfMonitor.start("render-foreignobject");
			canvas = await new ForeignObjectRenderer(context, {
				...renderOptions,
				x: opts.x ?? 0,
				y: opts.y ?? 0
			}).render(clonedElement);
			perfMonitor.end("render-foreignobject");
		} else {
			context.logger.debug(`Document cloned, element located at ${left},${top} with size ${width}x${height} using computed rendering`);
			context.logger.debug(`Starting DOM parsing`);
			perfMonitor.start("parse");
			throwIfAborted(signal);
			releaseCache = context.cache.retainForRender?.();
			context.cache.startDefer();
			root = parseTree(context, clonedElement, { normalizeDom: opts.normalizeDom });
			perfMonitor.end("parse");
			emitProgress(opts.onProgress, context, "parse", 50);
			perfMonitor.start("preload");
			await context.cache.preloadAll(10, (loaded, total) => {
				emitProgress(opts.onProgress, context, "preload", 50 + Math.round(loaded / total * 10));
			}, signal);
			perfMonitor.end("preload");
			emitProgress(opts.onProgress, context, "layout", 60);
			if (backgroundColor === root.styles.backgroundColor) root.styles.backgroundColor = 0;
			context.logger.debug(`Starting renderer for element at ${renderOptions.x},${renderOptions.y} with size ${renderOptions.width}x${renderOptions.height}`);
			perfMonitor.start("render");
			throwIfAborted(signal);
			canvas = await new CanvasRenderer(context, renderOptions).render(root);
			perfMonitor.end("render");
		}
		emitProgress(opts.onProgress, context, "render", 90);
	} finally {
		perfMonitor.start("cleanup");
		try {
			if (root) root.restoreTree();
		} finally {
			releaseCache?.();
			if (container && (opts.removeContainer ?? true)) DocumentCloner.destroy(container);
			perfMonitor.end("cleanup");
		}
	}
	perfMonitor.end("total");
	context.logger.debug(`Finished rendering`);
	if (performanceMonitoring) perfMonitor.logSummary();
	emitProgress(opts.onProgress, context, "render", 100);
	return canvas;
};
/**
* Renders an HTML element to a `<canvas>` element.
*
* The function clones the target element and its subtree into a hidden iframe,
* resolves all computed styles, and paints the result onto a canvas —
* producing a visual snapshot of the DOM as it appears in the browser.
*
* @example
* ```ts
* import html2canvas from 'html2canvas-pro';
*
* const canvas = await html2canvas(document.body, {
*   backgroundColor: '#ffffff',
*   scale: 2,
*   useCORS: true
* });
* document.body.appendChild(canvas);
* ```
*
* @param element - The root HTMLElement to render.
* @param options - Rendering options.
* @param config  - Advanced configuration. In most cases this is auto-created;
*                  only pass it if you need to share a cache across multiple calls.
* @returns A promise that resolves to the rendered HTMLCanvasElement.
*
* @throws {Error} If the element is not attached to a document.
* @throws {DOMException} If the operation was cancelled via an `AbortSignal`.
*/
var html2canvas = async (element, options = {}, config) => {
	return renderElement(element, options, config || Html2CanvasConfig.fromElement(element, {
		cspNonce: options.cspNonce,
		cache: options.cache
	}));
};
//#endregion
export { html2canvas_pro_esm_exports as t };
