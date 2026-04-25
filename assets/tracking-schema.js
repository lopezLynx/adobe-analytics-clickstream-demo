/*
  Adobe Analytics-style tracking schema.
  This file documents governance standards for event names and variable mappings.

  In a real implementation, this mapping would align with Adobe Analytics:
  - events
  - eVars
  - props
  - pageName
  - products
  - campaign / experiment variables
*/

window.analyticsTrackingSchema = {
  requiredFields: ["eventName", "pageName", "timestamp", "visitorId"],
  mappings: {
    product_view: {
      adobeEvent: "event1",
      eVar1: "productName",
      prop1: "productName",
      description: "User viewed product details"
    },
    add_to_cart: {
      adobeEvent: "event2",
      eVar1: "productName",
      prop2: "cartAction",
      description: "User added product to cart"
    },
    start_trial: {
      adobeEvent: "event3",
      eVar1: "productName",
      prop3: "trialIntent",
      description: "User started a product trial"
    },
    experiment_cta_click: {
      adobeEvent: "event10",
      eVar10: "experimentVariant",
      prop10: "experimentName",
      description: "User clicked A/B experiment CTA"
    },
    search_submit: {
      adobeEvent: "event20",
      eVar20: "searchTerm",
      prop20: "searchCategory",
      description: "User submitted site search"
    },
    theme_toggle: {
      adobeEvent: "event30",
      eVar30: "theme",
      prop30: "uiPreference",
      description: "User toggled interface theme"
    }
  }
};
