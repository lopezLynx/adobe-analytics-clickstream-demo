/*
  AnalyticsEngine
  ----------------
  Simulates a JavaScript-based mapping engine that translates frontend events
  into Adobe Analytics-style payloads.

  Demonstrates:
  - event mapping
  - data layer population
  - duplicate event detection
  - required-field governance
  - beacon QA validation
  - clickstream logging
*/

class AnalyticsEngine {
  constructor(schema) {
    this.schema = schema;
    this.visitorId = this.getOrCreateVisitorId();
    this.clickstream = [];
    this.lastEventSignature = null;
    this.experiment = this.assignExperiment();
  }

  getOrCreateVisitorId() {
    const key = "aa_demo_visitor_id";
    let visitorId = localStorage.getItem(key);

    if (!visitorId) {
      visitorId = `visitor_${crypto.randomUUID()}`;
      localStorage.setItem(key, visitorId);
    }

    return visitorId;
  }

  assignExperiment() {
    const key = "aa_demo_experiment_variant";
    let variant = localStorage.getItem(key);

    if (!variant) {
      variant = Math.random() >= 0.5 ? "Variant A - Blue CTA" : "Variant B - Rounded CTA";
      localStorage.setItem(key, variant);
    }

    return {
      experimentName: "pricing_page_cta_test",
      experimentVariant: variant
    };
  }

  normalizeEventName(eventName) {
    return String(eventName || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "_");
  }

  buildPayload(eventName, context = {}) {
    const normalizedEvent = this.normalizeEventName(eventName);
    const mapping = this.schema.mappings[normalizedEvent];

    if (!mapping) {
      return {
        valid: false,
        errors: [`Unknown event name: ${normalizedEvent}`],
        payload: null
      };
    }

    const payload = {
      eventName: normalizedEvent,
      adobeEvent: mapping.adobeEvent,
      pageName: document.title,
      pageUrl: window.location.href,
      timestamp: new Date().toISOString(),
      visitorId: this.visitorId,
      experimentName: this.experiment.experimentName,
      experimentVariant: this.experiment.experimentVariant,
      productName: context.productName || context.product || null,
      searchTerm: context.searchTerm || null,
      cartAction: normalizedEvent === "add_to_cart" ? "add" : null,
      trialIntent: normalizedEvent === "start_trial" ? "trial_start" : null,
      theme: document.body.classList.contains("dark") ? "dark" : "light",
      source: "github_pages_demo",
      mapping
    };

    return this.validatePayload(payload);
  }

  validatePayload(payload) {
    const errors = [];
    const warnings = [];

    for (const field of this.schema.requiredFields) {
      if (!payload[field]) {
        errors.push(`Missing required field: ${field}`);
      }
    }

    if ((payload.eventName === "product_view" || payload.eventName === "add_to_cart" || payload.eventName === "start_trial") && !payload.productName) {
      errors.push("Missing productName for product event");
    }

    const signature = `${payload.eventName}:${payload.productName || payload.searchTerm || "none"}`;
    if (signature === this.lastEventSignature) {
      warnings.push("Potential duplicate event detected");
    }

    this.lastEventSignature = signature;

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      payload
    };
  }

  sendBeacon(eventName, context = {}) {
    const result = this.buildPayload(eventName, context);

    if (result.valid) {
      this.clickstream.unshift(result.payload);
      window.digitalData = result.payload;

      /*
        Real Adobe implementation placeholder:
        alloy("sendEvent", { xdm: result.payload });
        or
        s.linkTrackVars = "...";
        s.tl(true, "o", result.payload.eventName);
      */
      console.info("Adobe-style beacon sent:", result.payload);
    } else {
      console.error("Beacon validation failed:", result.errors);
    }

    window.dispatchEvent(new CustomEvent("analytics:beacon", { detail: result }));
    return result;
  }

  clearClickstream() {
    this.clickstream = [];
    window.digitalData = {};
    window.dispatchEvent(new CustomEvent("analytics:clear"));
  }
}

window.analyticsEngine = new AnalyticsEngine(window.analyticsTrackingSchema);
