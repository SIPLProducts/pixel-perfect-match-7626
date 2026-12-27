# Radiant decade bars

## Change
Apply radiant gradient colours to the decade bars in both Dashboard’s Year wise adding and CWIP Dashboard’s Year-wise additions.

- Replace the current solid fills with vivid blue–cyan–violet gradients, using slightly different blends for neighbouring decades.
- Add a gentle glossy highlight while retaining rounded bar tops and readable count labels.
- Match the decade indicators below the chart to their bars.
- Keep the pastel card backgrounds, decade grouping, values, yearly tooltips, filters and all other charts unchanged.

## Technical implementation
Update the shared decade chart with uniquely identified SVG gradients so both screens use the same treatment without gradient collisions. No migration, API or middleware changes.

## Verification
Check both screens in the browser for visible gradients, readable labels and working yearly tooltips. Confirm the build result and run the existing decade tests.

## Deployment
Quality and Production need the rebuilt complete app output and an app restart for this visual change.
