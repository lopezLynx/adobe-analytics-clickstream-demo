/*
  SQL Validation Checks for Analytics Data

  These examples demonstrate how a frontend analytics engineer may validate
  downstream clickstream data after Adobe Analytics-style events are collected.

  Assumed table: analytics_events
  Columns:
    event_name
    adobe_event
    visitor_id
    page_name
    product_name
    search_term
    experiment_name
    experiment_variant
    event_timestamp
*/

/* 1. Check total events by event type */
SELECT
  event_name,
  COUNT(*) AS event_count
FROM analytics_events
GROUP BY event_name
ORDER BY event_count DESC;

/* 2. Detect possible duplicate beacons */
SELECT
  visitor_id,
  event_name,
  product_name,
  search_term,
  event_timestamp,
  COUNT(*) AS duplicate_count
FROM analytics_events
GROUP BY
  visitor_id,
  event_name,
  product_name,
  search_term,
  event_timestamp
HAVING COUNT(*) > 1;

/* 3. Validate required fields */
SELECT *
FROM analytics_events
WHERE
  event_name IS NULL
  OR adobe_event IS NULL
  OR visitor_id IS NULL
  OR page_name IS NULL
  OR event_timestamp IS NULL;

/* 4. Validate product events with missing product name */
SELECT *
FROM analytics_events
WHERE
  event_name IN ('product_view', 'add_to_cart', 'start_trial')
  AND product_name IS NULL;

/* 5. A/B test conversion summary */
SELECT
  experiment_name,
  experiment_variant,
  COUNT(CASE WHEN event_name = 'experiment_cta_click' THEN 1 END) AS cta_clicks,
  COUNT(CASE WHEN event_name = 'start_trial' THEN 1 END) AS trial_starts
FROM analytics_events
GROUP BY
  experiment_name,
  experiment_variant;
