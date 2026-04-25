# Adobe Analytics Clickstream Tracking Demo

A GitHub Pages-ready frontend portfolio project that demonstrates Adobe Analytics implementation concepts, JavaScript-based event mapping, clickstream tracking, data layer governance, beacon QA, A/B testing instrumentation, and basic SQL validation.

## Live Demo Purpose

This project was built to showcase skills for roles involving:

- Adobe Analytics implementation
- JavaScript event tracking
- Clickstream tracking
- Tagging schema design
- Data layer mapping
- Browser DevTools analytics QA
- A/B testing instrumentation
- Data governance and tracking consistency
- SQL-based data validation

## Features

- JavaScript-based analytics mapping engine
- Adobe-style variable mapping using events, eVars, and props
- Simulated `window.digitalData` data layer
- Clickstream event log
- QA validation panel
- Duplicate-event warning
- A/B test assignment and tracking
- Search tracking
- Product engagement tracking
- Responsive web design
- GitHub Pages deployment ready

## Project Structure

```text
adobe-analytics-clickstream-demo/
├── index.html
├── assets/
│   ├── styles.css
│   ├── tracking-schema.js
│   ├── analytics-engine.js
│   └── app.js
├── sql/
│   └── validation-checks.sql
└── README.md
```

## How the Analytics Engine Works

1. A user clicks a tracked button or submits a search.
2. The frontend event is captured through a `data-track` attribute.
3. The event is normalized and mapped to an Adobe-style event schema.
4. Required fields are validated.
5. A simulated analytics beacon is sent.
6. The data layer and QA console are updated.

## Example Adobe-Style Mapping

```javascript
add_to_cart: {
  adobeEvent: "event2",
  eVar1: "productName",
  prop2: "cartAction",
  description: "User added product to cart"
}
```

## Real Adobe Analytics Implementation Placeholder

In a production implementation, the simulated beacon can be replaced with Adobe Web SDK or AppMeasurement logic:

```javascript
alloy("sendEvent", {
  xdm: payload
});
```

or

```javascript
s.linkTrackVars = "events,eVar1,prop2";
s.events = "event2";
s.eVar1 = payload.productName;
s.prop2 = payload.cartAction;
s.tl(true, "o", payload.eventName);
```

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload all project files.
3. Go to **Settings** → **Pages**.
4. Under **Build and deployment**, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Click **Save**.
6. Your site will be available at:

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/
```

## Resume Bullet You Can Use

Built a GitHub Pages portfolio project demonstrating Adobe Analytics-style clickstream tracking, JavaScript event mapping, data layer governance, beacon QA validation, A/B test instrumentation, and SQL-based analytics validation.

## Interview Talking Points

- I designed a JavaScript mapping engine that converts frontend interactions into Adobe Analytics-style payloads.
- I created a governed tracking schema with standardized event names and required fields.
- I added QA logic to detect missing required fields and possible duplicate beacons.
- I simulated a clickstream log that can be validated against downstream reporting layers.
- I included SQL validation checks to demonstrate how analytics data can be reconciled after collection.
